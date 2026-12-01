"use client";

import { useState } from "react";
import { enlaceWhatsApp, mensajePedido, presentacionPrincipal, type Perfume } from "@/lib/data";
import { useFavoritos } from "@/lib/favoritos";
import { Icono } from "./iconos";
import { Precio } from "./Precio";

export function PanelCompra({ perfume }: { perfume: Perfume }) {
  const [ml, setMl] = useState(presentacionPrincipal(perfume).ml);
  const pr = perfume.presentaciones.find((p) => p.ml === ml) ?? perfume.presentaciones[0];
  const { esFavorito, alternar } = useFavoritos();
  const favorito = esFavorito(perfume.slug);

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
        <a
          href={enlaceWhatsApp(mensajePedido(perfume, pr))}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full inline-flex items-center justify-center bg-primary text-on-primary px-xl py-md border border-primary uppercase font-label text-label-lg hover:bg-on-surface transition-colors duration-150"
        >
          Pedir por WhatsApp
        </a>
        <button
          type="button"
          aria-pressed={favorito}
          onClick={() => alternar(perfume.slug)}
          className="w-full inline-flex items-center justify-center gap-sm bg-surface text-primary px-xl py-md border border-outline-variant uppercase font-label text-label-lg hover:border-primary transition-colors duration-150"
        >
          <Icono nombre="favorite" relleno={favorito} />
          {favorito ? "En tus favoritos" : "Agregar a favoritos"}
        </button>
      </div>
    </>
  );
}
