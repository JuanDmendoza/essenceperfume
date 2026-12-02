"use client";

import { useState } from "react";
import { presentacionPrincipal, type Perfume } from "@/lib/data";
import { BotonAgregarCarrito } from "./BotonAgregarCarrito";
import { Precio } from "./Precio";

export function PanelCompra({ perfume }: { perfume: Perfume }) {
  const [ml, setMl] = useState(presentacionPrincipal(perfume).ml);
  const pr = perfume.presentaciones.find((p) => p.ml === ml) ?? perfume.presentaciones[0];

  return (
    <>
      <div className="flex flex-col gap-sm pt-xs">
        <p className="font-label text-label-md uppercase text-on-surface">Presentación</p>
        <div className="flex flex-wrap items-center gap-sm">
          {perfume.presentaciones.map((p) => {
            const activo = p.ml === ml;
            return (
              <button
                key={p.ml}
                type="button"
                aria-pressed={activo}
                onClick={() => setMl(p.ml)}
                className={`px-lg py-sm rounded-full border font-body text-body-sm transition-colors duration-150 ${
                  activo
                    ? "bg-primary text-on-primary border-primary"
                    : "bg-surface text-on-surface border-outline-variant hover:border-primary"
                }`}
              >
                {p.ml} ML
              </button>
            );
          })}
        </div>
      </div>

      <div className="flex items-baseline gap-md pt-md tabular-nums border-t border-outline-variant">
        <Precio presentacion={pr} tamano="detalle" />
      </div>

      <div className="flex flex-col gap-sm pt-sm">
        <BotonAgregarCarrito
          slug={perfume.slug}
          ml={pr.ml}
          conEnlace
          className="w-full inline-flex items-center justify-center bg-primary text-on-primary px-xl py-md border border-primary uppercase font-label text-label-lg hover:bg-on-surface transition-colors duration-150"
        />
      </div>
    </>
  );
}
