"use client";

import Link from "next/link";
import {
  enlaceWhatsApp,
  formatoPrecio,
  mensajeCarrito,
  precioFinal,
  totalPedido,
  type LineaPedido,
  type Perfume,
} from "@/lib/data";
import { useCarrito } from "@/lib/carrito";
import { botonPrimario } from "./estilos";
import { Icono, IconoWhatsApp } from "./iconos";
import { ImagenPerfume } from "./ImagenPerfume";

export function ListaCarrito({ perfumes }: { perfumes: Perfume[] }) {
  const { items, cambiarCantidad, quitar, vaciar, maxCantidad } = useCarrito();

  // Ignora productos o presentaciones que ya no existen en el catálogo.
  const lineas: LineaPedido[] = items.flatMap((i) => {
    const perfume = perfumes.find((p) => p.slug === i.slug);
    const presentacion = perfume?.presentaciones.find((p) => p.ml === i.ml);
    return perfume && presentacion ? [{ perfume, presentacion, cantidad: i.cantidad }] : [];
  });

  if (lineas.length === 0) {
    return (
      <div className="py-3xl text-center flex flex-col items-center gap-md">
        <p className="font-title text-headline-md text-on-surface small-caps-serif">Tu carrito está vacío</p>
        <p className="font-body text-body-sm text-on-surface-variant">Agrega fragancias y envía tu pedido completo por WhatsApp.</p>
        <Link href="/catalogo" className={`${botonPrimario} mt-sm`}>
          Ver catálogo
        </Link>
      </div>
    );
  }

  const total = totalPedido(lineas);
  const unidades = lineas.reduce((s, l) => s + l.cantidad, 0);

  return (
    <div className="flex flex-col gap-xl md:grid md:grid-cols-12 md:gap-2xl md:items-start">
      <ul aria-label="Productos en el carrito" className="md:col-span-8 flex flex-col border-t border-outline-variant">
        {lineas.map(({ perfume, presentacion, cantidad }) => (
          <li key={`${perfume.slug}-${presentacion.ml}`} className="flex gap-md py-md border-b border-outline-variant">
            <Link href={`/perfume/${perfume.slug}`} className="relative shrink-0 w-24 md:w-28 aspect-[3/4] bg-surface-card">
              <ImagenPerfume src={perfume.imagenes[0]} alt={`${perfume.marca} ${perfume.nombre}`} sizes="112px" />
            </Link>
            <div className="flex-1 flex flex-col gap-xs min-w-0">
              <p className="font-label text-label-sm uppercase text-on-surface-variant">{perfume.marca}</p>
              <Link href={`/perfume/${perfume.slug}`} className="font-title text-body-md text-on-surface hover:underline">
                {perfume.nombre}
              </Link>
              <p className="font-body text-label-md text-on-surface-variant">{presentacion.ml} ML</p>
              <div className="mt-auto flex items-center justify-between gap-md pt-sm">
                <div className="inline-flex items-center border border-outline-variant">
                  <button
                    type="button"
                    aria-label="Disminuir cantidad"
                    onClick={() => cambiarCantidad(perfume.slug, presentacion.ml, cantidad - 1)}
                    className="w-9 h-9 inline-flex items-center justify-center hover:bg-surface-card"
                  >
                    <Icono nombre="remove" />
                  </button>
                  <span aria-live="polite" className="w-8 text-center font-body text-body-sm tabular-nums">
                    {cantidad}
                  </span>
                  <button
                    type="button"
                    aria-label="Aumentar cantidad"
                    disabled={cantidad >= maxCantidad}
                    onClick={() => cambiarCantidad(perfume.slug, presentacion.ml, cantidad + 1)}
                    className="w-9 h-9 inline-flex items-center justify-center hover:bg-surface-card disabled:opacity-40"
                  >
                    <Icono nombre="add" />
                  </button>
                </div>
                <p className="font-body text-body-md font-medium tabular-nums text-on-surface">
                  {formatoPrecio(precioFinal(presentacion) * cantidad)}
                </p>
              </div>
              <button
                type="button"
                onClick={() => quitar(perfume.slug, presentacion.ml)}
                className="self-start font-label text-label-sm uppercase text-on-surface-variant hover:text-on-surface transition-colors duration-150"
              >
                Quitar
              </button>
            </div>
          </li>
        ))}
      </ul>

      <aside aria-label="Resumen del pedido" className="md:col-span-4 flex flex-col gap-md border border-outline-variant p-lg md:sticky md:top-lg">
        <h2 className="font-label text-label-lg uppercase text-on-surface">Resumen</h2>
        <div className="flex items-baseline justify-between font-body text-body-sm text-on-surface-variant tabular-nums">
          <span>
            {unidades} {unidades === 1 ? "producto" : "productos"}
          </span>
        </div>
        <div className="flex items-baseline justify-between border-t border-outline-variant pt-md tabular-nums">
          <span className="font-label text-label-md uppercase text-on-surface">Total</span>
          <span className="font-body text-headline-md font-medium text-on-surface">{formatoPrecio(total)}</span>
        </div>
        <p className="font-body text-label-md text-on-surface-variant">
          El envío y el pago se coordinan por WhatsApp.
        </p>
        <a
          href={enlaceWhatsApp(mensajeCarrito(lineas))}
          target="_blank"
          rel="noopener noreferrer"
          className={`${botonPrimario} gap-sm w-full`}
        >
          <IconoWhatsApp className="w-5 h-5" />
          Enviar pedido por WhatsApp
        </a>
        <button
          type="button"
          onClick={vaciar}
          className="font-label text-label-sm uppercase text-on-surface-variant hover:text-on-surface transition-colors duration-150"
        >
          Vaciar carrito
        </button>
      </aside>
    </div>
  );
}
