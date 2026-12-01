"use client";

import { useState } from "react";
import { ImagenPerfume } from "./ImagenPerfume";

export function GaleriaPerfume({ imagenes, alt, oferta }: { imagenes: string[]; alt: string; oferta: boolean }) {
  const [activa, setActiva] = useState(0);

  return (
    <div className="flex flex-col gap-md">
      <div className="relative aspect-[4/5] w-full bg-surface-card overflow-hidden">
        {oferta && (
          <span className="absolute top-md left-md z-10 bg-primary text-on-primary px-sm py-xs font-label text-label-sm uppercase">
            Oferta
          </span>
        )}
        <ImagenPerfume src={imagenes[activa]} alt={alt} sizes="(min-width: 768px) 58vw, 100vw" prioridad />
      </div>

      {imagenes.length > 1 && (
        <div className="grid grid-cols-3 gap-md md:w-2/3">
          {imagenes.map((src, i) => (
            <button
              key={src}
              type="button"
              aria-label={`Ver imagen ${i + 1}`}
              aria-pressed={i === activa}
              onClick={() => setActiva(i)}
              className={`relative aspect-[3/4] bg-surface-card border overflow-hidden transition-colors duration-150 ${
                i === activa ? "border-primary" : "border-outline-variant hover:border-primary"
              }`}
            >
              <ImagenPerfume src={src} alt="" sizes="15vw" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
