"use client";

import Link from "next/link";
import type { Perfume } from "@/lib/data";
import { useFavoritos } from "@/lib/favoritos";
import { TarjetaPerfume } from "./TarjetaPerfume";

export function ListaFavoritos({ perfumes }: { perfumes: Perfume[] }) {
  const { favoritos, alternar } = useFavoritos();
  const lista = perfumes.filter((p) => favoritos.includes(p.slug));

  if (lista.length === 0) {
    return (
      <div className="py-3xl text-center flex flex-col items-center gap-md">
        <p className="font-title text-headline-md text-on-surface small-caps-serif">Aún no tienes favoritos</p>
        <p className="font-body text-body-sm text-on-surface-variant">Guarda las fragancias que te gusten para pedirlas después.</p>
        <Link
          href="/catalogo"
          className="mt-sm inline-flex items-center justify-center bg-primary text-on-primary px-xl py-md uppercase font-label text-label-lg hover:bg-on-surface transition-colors duration-150"
        >
          Ver catálogo
        </Link>
      </div>
    );
  }

  return (
    <>
      <p className="font-body text-label-md md:text-body-sm text-on-surface-variant tabular-nums py-sm md:py-md border-b border-outline-variant mb-lg md:mb-xl">
        {lista.length} {lista.length === 1 ? "producto" : "productos"}
      </p>
      <section aria-label="Perfumes favoritos" className="grid grid-cols-2 md:grid-cols-4 gap-x-md gap-y-xl md:gap-x-lg md:gap-y-2xl items-stretch">
        {lista.map((p) => (
          <div key={p.slug} className="flex flex-col">
            <TarjetaPerfume perfume={p} />
            <button
              type="button"
              onClick={() => alternar(p.slug)}
              className="mt-sm font-label text-label-sm uppercase text-on-surface-variant hover:text-on-surface transition-colors duration-150"
            >
              Quitar de favoritos
            </button>
          </div>
        ))}
      </section>
    </>
  );
}
