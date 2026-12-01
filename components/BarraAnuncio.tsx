"use client";

import { useState } from "react";
import { Icono } from "./iconos";

export function BarraAnuncio({ texto }: { texto: string }) {
  const [visible, setVisible] = useState(true);
  if (!visible) return null;
  return (
    <div className="relative w-full bg-primary text-on-primary py-sm px-xl md:px-lg flex items-center justify-center">
      <p className="font-label text-label-sm uppercase text-center">{texto}</p>
      <button
        type="button"
        aria-label="Cerrar anuncio"
        onClick={() => setVisible(false)}
        className="absolute right-sm md:right-lg text-on-primary hover:opacity-70 transition-opacity duration-150"
      >
        <Icono nombre="close" tamano={16} />
      </button>
    </div>
  );
}
