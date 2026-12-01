import perfumesJson from "@/data/perfumes.json";
import tiendaJson from "@/data/tienda.json";

export type Genero = "masculino" | "femenino" | "unisex";

export type Presentacion = {
  ml: number;
  precio: number;
  /** Si existe, el perfume se muestra como "Oferta" con este precio. */
  precioOferta?: number;
};

export type Perfume = {
  slug: string;
  marca: string;
  nombre: string;
  genero: Genero;
  paraRegalar: boolean;
  /** 1 = más vendido. Se usa para ordenar "Más vendidos". */
  popularidad: number;
  nuevo: boolean;
  etiquetas: string[];
  descripcion: string;
  presentaciones: Presentacion[];
  notas: { salida: string; corazon: string; fondo: string };
  /** Rutas dentro de /public, p. ej. "/imagenes/club-de-nuit-1.jpg" */
  imagenes: string[];
};

export type Tienda = typeof tiendaJson;

export type SeccionInicio = {
  titulo: string;
  subtitulo?: string;
  /** masculino | femenino | unisex | regalo | ofertas */
  categoria: string;
  boton: string;
  /** Slugs a mostrar. Si está vacío se muestran los 3 más vendidos de la categoría. */
  destacados: string[];
};

export const perfumes = perfumesJson as Perfume[];
export const tienda: Tienda = tiendaJson;

export function getPerfume(slug: string) {
  return perfumes.find((p) => p.slug === slug);
}

export function cumpleCategoria(p: Perfume, categoria: string) {
  if (!categoria) return true;
  if (categoria === "regalo") return p.paraRegalar;
  if (categoria === "ofertas") return enOferta(p);
  return p.genero === categoria;
}

export function urlCategoria(categoria: string) {
  return categoria ? `/catalogo?categoria=${categoria}` : "/catalogo";
}

export function perfumesDeSeccion(seccion: SeccionInicio, cantidad = 3) {
  if (seccion.destacados.length > 0) {
    return seccion.destacados.map(getPerfume).filter((p): p is Perfume => Boolean(p));
  }
  return perfumes
    .filter((p) => cumpleCategoria(p, seccion.categoria))
    .sort((a, b) => a.popularidad - b.popularidad)
    .slice(0, cantidad);
}

export function enlaceMapa(busqueda: string) {
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(busqueda)}`;
}

export function embedMapa(busqueda: string) {
  return `https://maps.google.com/maps?q=${encodeURIComponent(busqueda)}&z=16&output=embed`;
}

export function getRelacionados(perfume: Perfume, cantidad = 4) {
  const puntaje = (p: Perfume) =>
    (p.genero === perfume.genero ? 2 : 0) +
    p.etiquetas.filter((e) => perfume.etiquetas.includes(e)).length;
  return perfumes
    .filter((p) => p.slug !== perfume.slug)
    .sort((a, b) => puntaje(b) - puntaje(a) || a.popularidad - b.popularidad)
    .slice(0, cantidad);
}

export function enOferta(p: Perfume) {
  return p.presentaciones.some((pr) => pr.precioOferta != null);
}

/** Presentación que se muestra en tarjetas: la más grande. */
export function presentacionPrincipal(p: Perfume) {
  return p.presentaciones.reduce((a, b) => (b.ml > a.ml ? b : a));
}

export function precioFinal(pr: Presentacion) {
  return pr.precioOferta ?? pr.precio;
}

const formato = new Intl.NumberFormat("es-CO", { maximumFractionDigits: 0 });
export function formatoPrecio(valor: number) {
  return `$${formato.format(valor)}`;
}

export function enlaceWhatsApp(mensaje: string) {
  return `https://wa.me/${tienda.whatsapp}?text=${encodeURIComponent(mensaje)}`;
}

export function mensajePedido(p: Perfume, pr: Presentacion) {
  return `Hola, quiero pedir ${p.marca} ${p.nombre} de ${pr.ml} ML (${formatoPrecio(precioFinal(pr))}).`;
}
