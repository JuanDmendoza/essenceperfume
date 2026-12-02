import { cacheLife, cacheTag } from "next/cache";
import { sql } from "./db";
import type { Genero, Perfume, Presentacion } from "./data";

type FilaPerfume = {
  slug: string;
  marca: string;
  nombre: string;
  genero: Genero;
  para_regalar: boolean;
  popularidad: number;
  nuevo: boolean;
  etiquetas: string[];
  descripcion: string;
  nota_salida: string;
  nota_corazon: string;
  nota_fondo: string;
  imagenes: string[];
};

type FilaPresentacion = {
  perfume_slug: string;
  ml: number;
  precio: number;
  precio_oferta: number | null;
};

function aPerfume(f: FilaPerfume, pres: FilaPresentacion[]): Perfume {
  return {
    slug: f.slug,
    marca: f.marca,
    nombre: f.nombre,
    genero: f.genero,
    paraRegalar: f.para_regalar,
    popularidad: f.popularidad,
    nuevo: f.nuevo,
    etiquetas: f.etiquetas,
    descripcion: f.descripcion,
    notas: { salida: f.nota_salida, corazon: f.nota_corazon, fondo: f.nota_fondo },
    imagenes: f.imagenes,
    presentaciones: pres
      .filter((p) => p.perfume_slug === f.slug)
      .map((p): Presentacion => ({
        ml: p.ml,
        precio: p.precio,
        ...(p.precio_oferta != null ? { precioOferta: p.precio_oferta } : {}),
      })),
  };
}

export async function obtenerPerfumes(): Promise<Perfume[]> {
  "use cache";
  cacheLife("minutes");
  cacheTag("perfumes");
  const [filas, pres] = (await Promise.all([
    sql`SELECT * FROM perfumes ORDER BY popularidad`,
    sql`SELECT * FROM presentaciones ORDER BY ml`,
  ])) as [FilaPerfume[], FilaPresentacion[]];
  return filas.map((f) => aPerfume(f, pres));
}

export async function obtenerPerfume(slug: string): Promise<Perfume | undefined> {
  return (await obtenerPerfumes()).find((p) => p.slug === slug);
}

/** Crea o actualiza un perfume junto con sus presentaciones. */
export async function guardarPerfume(p: Perfume): Promise<void> {
  await sql`
    INSERT INTO perfumes (slug, marca, nombre, genero, para_regalar, popularidad, nuevo,
                          etiquetas, descripcion, nota_salida, nota_corazon, nota_fondo, imagenes)
    VALUES (${p.slug}, ${p.marca}, ${p.nombre}, ${p.genero}, ${p.paraRegalar}, ${p.popularidad},
            ${p.nuevo}, ${p.etiquetas}, ${p.descripcion}, ${p.notas.salida}, ${p.notas.corazon},
            ${p.notas.fondo}, ${p.imagenes})
    ON CONFLICT (slug) DO UPDATE SET
      marca = EXCLUDED.marca, nombre = EXCLUDED.nombre, genero = EXCLUDED.genero,
      para_regalar = EXCLUDED.para_regalar, popularidad = EXCLUDED.popularidad,
      nuevo = EXCLUDED.nuevo, etiquetas = EXCLUDED.etiquetas, descripcion = EXCLUDED.descripcion,
      nota_salida = EXCLUDED.nota_salida, nota_corazon = EXCLUDED.nota_corazon,
      nota_fondo = EXCLUDED.nota_fondo, imagenes = EXCLUDED.imagenes`;
  await sql`DELETE FROM presentaciones WHERE perfume_slug = ${p.slug}`;
  for (const pr of p.presentaciones) {
    await sql`
      INSERT INTO presentaciones (perfume_slug, ml, precio, precio_oferta)
      VALUES (${p.slug}, ${pr.ml}, ${pr.precio}, ${pr.precioOferta ?? null})`;
  }
}

export async function eliminarPerfume(slug: string): Promise<void> {
  await sql`DELETE FROM perfumes WHERE slug = ${slug}`;
}
