"use client";

import { useSyncExternalStore } from "react";

// Favoritos guardados en el navegador (localStorage). Sin base de datos.
const CLAVE = "favoritos";
const VACIO: string[] = [];
const oyentes = new Set<() => void>();
let cache: string[] | null = null;

function leer(): string[] {
  if (cache) return cache;
  try {
    cache = JSON.parse(localStorage.getItem(CLAVE) ?? "[]");
  } catch {
    cache = [];
  }
  return cache!;
}

function guardar(lista: string[]) {
  cache = lista;
  localStorage.setItem(CLAVE, JSON.stringify(lista));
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

export function useFavoritos() {
  const favoritos = useSyncExternalStore(suscribir, leer, () => VACIO);
  const alternar = (slug: string) =>
    guardar(
      favoritos.includes(slug)
        ? favoritos.filter((s) => s !== slug)
        : [...favoritos, slug],
    );
  return { favoritos, alternar, esFavorito: (slug: string) => favoritos.includes(slug) };
}
