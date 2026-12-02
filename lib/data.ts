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
  /** Links de Cloudinary. */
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

export const tienda: Tienda = tiendaJson;

export function cumpleCategoria(p: Perfume, categoria: string) {
  if (!categoria) return true;
  if (categoria === "regalo") return p.paraRegalar;
  if (categoria === "ofertas") return enOferta(p);
  return p.genero === categoria;
}

export function urlCategoria(categoria: string) {
  return categoria ? `/catalogo?categoria=${categoria}` : "/catalogo";
}

export function perfumesDeSeccion(perfumes: Perfume[], seccion: SeccionInicio, cantidad = 3) {
  if (seccion.destacados.length > 0) {
    return seccion.destacados
      .map((slug) => perfumes.find((p) => p.slug === slug))
      .filter((p): p is Perfume => Boolean(p));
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

export function getRelacionados(perfumes: Perfume[], perfume: Perfume, cantidad = 4) {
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


export type LineaPedido = { perfume: Perfume; presentacion: Presentacion; cantidad: number };

export function totalPedido(lineas: LineaPedido[]) {
  return lineas.reduce((s, l) => s + precioFinal(l.presentacion) * l.cantidad, 0);
}

export function mensajeCarrito(lineas: LineaPedido[]) {
  const detalle = lineas
    .map(
      (l) =>
        `• ${l.cantidad} x ${l.perfume.marca} ${l.perfume.nombre} ${l.presentacion.ml} ML — ${formatoPrecio(
          precioFinal(l.presentacion) * l.cantidad,
        )}`,
    )
    .join("\n");
  return `Hola, quiero hacer este pedido:\n${detalle}\n\nTotal: ${formatoPrecio(totalPedido(lineas))}`;
}
