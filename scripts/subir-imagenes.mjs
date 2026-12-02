// Uso: npm run imagenes:subir
// Sube a Cloudinary las fotos de la carpeta imagenes/ y guarda el link en la base de datos.
//
// Nombre del archivo = slug del perfume:
//   imagenes/asad.webp      -> 1ª foto de "asad"
//   imagenes/asad-2.webp    -> 2ª foto de "asad" (y así: -3, -4...)
// Después de subirla, el archivo se mueve a imagenes/subidas/ para no volver a subirlo.
import { readFileSync, readdirSync, mkdirSync, renameSync } from "node:fs";
import { createHash } from "node:crypto";
import { extname, basename, join } from "node:path";
import { neon } from "@neondatabase/serverless";

const { CLOUDINARY_CLOUD_NAME: nube, CLOUDINARY_API_KEY: clave, CLOUDINARY_API_SECRET: secreto, DATABASE_URL } = process.env;
if (!nube || !clave || !secreto) throw new Error("Faltan CLOUDINARY_CLOUD_NAME / CLOUDINARY_API_KEY / CLOUDINARY_API_SECRET en .env");
if (!DATABASE_URL) throw new Error("Falta DATABASE_URL en .env");

const sql = neon(DATABASE_URL);
const CARPETA = "imagenes";
const SUBIDAS = join(CARPETA, "subidas");
const EXTENSIONES = new Set([".jpg", ".jpeg", ".png", ".webp", ".avif"]);
const TIPOS = { ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".png": "image/png", ".webp": "image/webp", ".avif": "image/avif" };

async function subir(ruta, publicId, carpeta = "perfumes") {
  const timestamp = Math.floor(Date.now() / 1000);
  const params = { folder: carpeta, overwrite: "true", public_id: publicId, timestamp };
  const firmar = Object.keys(params).sort().map((k) => `${k}=${params[k]}`).join("&");
  const signature = createHash("sha1").update(firmar + secreto).digest("hex");

  const form = new FormData();
  form.append("file", new Blob([readFileSync(ruta)], { type: TIPOS[extname(ruta).toLowerCase()] }), basename(ruta));
  for (const [k, v] of Object.entries(params)) form.append(k, String(v));
  form.append("api_key", clave);
  form.append("signature", signature);

  const res = await fetch(`https://api.cloudinary.com/v1_1/${nube}/image/upload`, { method: "POST", body: form });
  const json = await res.json();
  if (!res.ok) throw new Error(json.error?.message ?? `HTTP ${res.status}`);
  return json.secure_url;
}

const archivos = readdirSync(CARPETA, { withFileTypes: true })
  .filter((d) => d.isFile() && EXTENSIONES.has(extname(d.name).toLowerCase()))
  .map((d) => d.name)
  .sort();

if (!archivos.length) {
  console.log("No hay imágenes nuevas en imagenes/.");
  process.exit(0);
}

mkdirSync(SUBIDAS, { recursive: true });
let ok = 0;

for (const nombre of archivos) {
  const base = basename(nombre, extname(nombre)).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  const m = base.match(/^(.*?)(?:-(\d+))?$/);
  let slug = m[1];
  let posicion = m[2] ? Number(m[2]) : 1;

  // Si "slug-2" no existe como perfume pero el nombre completo sí (p. ej. "tag-him"), usar el nombre completo.
  let [fila] = await sql`SELECT slug, imagenes FROM perfumes WHERE slug = ${slug}`;
  if (m[2]) {
    const [completo] = await sql`SELECT slug, imagenes FROM perfumes WHERE slug = ${base}`;
    if (completo) { fila = completo; slug = base; posicion = 1; }
  }
  if (!fila) {
    console.warn(`✗ ${nombre}: no existe un perfume con slug "${slug}" — se omite`);
    continue;
  }

  try {
    const url = await subir(join(CARPETA, nombre), posicion === 1 ? slug : `${slug}-${posicion}`);
    const imagenes = [...fila.imagenes];
    imagenes[posicion - 1] = url;
    const limpias = imagenes.filter(Boolean);
    await sql`UPDATE perfumes SET imagenes = ${limpias} WHERE slug = ${slug}`;

    renameSync(join(CARPETA, nombre), join(SUBIDAS, nombre));
    console.log(`✓ ${nombre} -> ${url}`);
    ok++;
  } catch (e) {
    console.error(`✗ ${nombre}: ${e.message}`);
  }
}

console.log(`Listo: ${ok}/${archivos.length} imágenes subidas.`);
