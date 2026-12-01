import Link from "next/link";
import {
  enOferta,
  enlaceWhatsApp,
  mensajePedido,
  presentacionPrincipal,
  type Perfume,
} from "@/lib/data";
import { ImagenPerfume } from "./ImagenPerfume";
import { Precio } from "./Precio";

export function TarjetaPerfume({
  perfume,
  as: Titulo = "h2",
  sizes,
}: {
  perfume: Perfume;
  as?: "h2" | "h3";
  sizes?: string;
}) {
  const pr = presentacionPrincipal(perfume);
  const href = `/perfume/${perfume.slug}`;

  return (
    <article className="flex flex-col h-full bg-surface group">
      <Link href={href} className="relative block aspect-[3/4] w-full bg-surface-card overflow-hidden mb-sm md:mb-md">
        {enOferta(perfume) && (
          <span className="absolute top-xs left-xs md:top-sm md:left-sm z-10 bg-primary text-on-primary px-sm py-0 md:py-xs font-label text-label-sm uppercase">
            Oferta
          </span>
        )}
        <div className="absolute inset-0 transition-opacity duration-150 ease-out group-hover:opacity-90">
          <ImagenPerfume src={perfume.imagenes[0]} alt={`${perfume.marca} ${perfume.nombre}`} sizes={sizes} />
        </div>
      </Link>

      <div className="flex flex-col flex-1 gap-xs">
        <p className="font-label text-label-sm uppercase text-on-surface-variant">{perfume.marca}</p>
        <Titulo className="font-title text-body-md leading-tight md:text-title-md text-on-surface small-caps-serif text-balance">
          <Link href={href} className="hover:opacity-70 transition-opacity duration-150">
            {perfume.nombre}
          </Link>
        </Titulo>
        <div className="flex flex-wrap gap-xs md:py-xs">
          {perfume.etiquetas.slice(0, 3).map((e, i) => (
            <span
              key={e}
              className={`px-sm py-0 md:py-xs rounded-full bg-beige-accent text-on-beige-accent font-body text-label-sm ${i === 2 ? "hidden md:inline" : ""}`}
            >
              {e}
            </span>
          ))}
        </div>
        <div className="flex flex-wrap items-baseline gap-xs md:gap-sm mt-auto pt-xs tabular-nums">
          <span className="font-body text-label-sm text-on-surface-variant uppercase">{pr.ml} ML</span>
          <Precio presentacion={pr} />
        </div>
      </div>

      <footer className="pt-sm md:pt-md">
        <a
          href={enlaceWhatsApp(mensajePedido(perfume, pr))}
          target="_blank"
          rel="noopener noreferrer"
          className="block w-full text-center py-sm px-xs md:px-md border border-primary bg-surface text-primary font-label text-label-sm md:text-label-md uppercase hover:bg-primary hover:text-on-primary transition-colors duration-150 ease-out"
        >
          Pedir por WhatsApp
        </a>
      </footer>
    </article>
  );
}
