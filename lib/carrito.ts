"use client";

import { useSyncExternalStore } from "react";

// Carrito guardado en el navegador (localStorage). El pedido se envía por WhatsApp.
export type ItemCarrito = { slug: string; ml: number; cantidad: number };

const CLAVE = "carrito";
const MAX_CANTIDAD = 20;
const VACIO: ItemCarrito[] = [];
const oyentes = new Set<() => void>();
let cache: ItemCarrito[] | null = null;

function leer(): ItemCarrito[] {
  if (cache) return cache;
  try {
    const datos = JSON.parse(localStorage.getItem(CLAVE) ?? "[]");
    cache = Array.isArray(datos)
      ? datos.filter(
          (i): i is ItemCarrito =>
            typeof i?.slug === "string" && Number.isInteger(i.ml) && Number.isInteger(i.cantidad) && i.cantidad > 0,
        )
      : [];
  } catch {
    cache = [];
  }
  return cache!;
}

/** Aplica un cambio sobre la lista más reciente (no la de la última renderización). */
function actualizar(cambio: (lista: ItemCarrito[]) => ItemCarrito[]) {
  cache = cambio(leer());
  try {
    localStorage.setItem(CLAVE, JSON.stringify(cache));
  } catch {
    // Sin almacenamiento (modo privado o lleno): el carrito sigue en memoria.
  }
  oyentes.forEach((o) => o());
}

function suscribir(oyente: () => void) {
  oyentes.add(oyente);
  const alCambiarStorage = (e: StorageEvent) => {
    if (e.key === CLAVE) {
      cache = null;
      oyente();
    }
  };
  window.addEventListener("storage", alCambiarStorage);
  return () => {
    oyentes.delete(oyente);
    window.removeEventListener("storage", alCambiarStorage);
  };
}

const mismo = (a: ItemCarrito, slug: string, ml: number) => a.slug === slug && a.ml === ml;

export function useCarrito() {
  const items = useSyncExternalStore(suscribir, leer, () => VACIO);

  const agregar = (slug: string, ml: number, cantidad = 1) =>
    actualizar((lista) =>
      lista.some((i) => mismo(i, slug, ml))
        ? lista.map((i) => (mismo(i, slug, ml) ? { ...i, cantidad: Math.min(i.cantidad + cantidad, MAX_CANTIDAD) } : i))
        : [...lista, { slug, ml, cantidad: Math.min(cantidad, MAX_CANTIDAD) }],
    );
  const cambiarCantidad = (slug: string, ml: number, cantidad: number) =>
    actualizar((lista) =>
      cantidad < 1
        ? lista.filter((i) => !mismo(i, slug, ml))
        : lista.map((i) => (mismo(i, slug, ml) ? { ...i, cantidad: Math.min(cantidad, MAX_CANTIDAD) } : i)),
    );
  const quitar = (slug: string, ml: number) => actualizar((lista) => lista.filter((i) => !mismo(i, slug, ml)));
  const vaciar = () => actualizar(() => []);
  const total = items.reduce((s, i) => s + i.cantidad, 0);

  return { items, total, agregar, cambiarCantidad, quitar, vaciar, maxCantidad: MAX_CANTIDAD };
}
