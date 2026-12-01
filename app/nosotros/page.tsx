import type { Metadata } from "next";
import Link from "next/link";
import { botonPrimario, botonSecundario } from "@/components/estilos";
import { Icono } from "@/components/iconos";
import { ImagenPerfume } from "@/components/ImagenPerfume";
import nosotros from "@/data/nosotros.json";
import { enlaceWhatsApp, tienda } from "@/lib/data";

export const metadata: Metadata = {
  title: "Nosotros",
  description: "Conoce quiénes somos, nuestra misión y nuestra visión.",
};

export default function PaginaNosotros() {
  const { quienesSomos, mision, vision, valores } = nosotros;

  return (
    <main className="flex-1 w-full">
      {/* Quiénes somos */}
      <section className="max-w-[1320px] mx-auto px-md py-lg md:px-xl md:py-2xl">
        <nav aria-label="Ruta de navegación" className="mb-lg md:mb-xl">
          <p className="font-body text-label-sm md:text-label-md text-on-surface-variant">
            <Link href="/" className="hover:text-on-surface transition-colors duration-150">Inicio</Link> &gt; Nosotros
          </p>
        </nav>

        <div className="flex flex-col gap-lg md:grid md:grid-cols-12 md:gap-2xl md:items-center">
          <div className="md:col-span-7 flex flex-col items-start gap-sm md:gap-lg">
            <p className="font-label text-label-sm md:text-label-lg uppercase text-on-surface-variant tracking-widest">
              {quienesSomos.etiqueta}
            </p>
            <h1 className="font-display text-display-lg-mobile md:text-display-lg uppercase text-on-surface text-balance">
              {quienesSomos.titulo}
            </h1>
            <div className="flex flex-col gap-md font-body text-body-sm md:text-body-md text-on-surface-variant max-w-prose text-pretty">
              {quienesSomos.parrafos.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>
          <div className="md:col-span-5">
            <div className="relative aspect-[4/5] w-full bg-beige-accent overflow-hidden border border-outline-variant">
              <ImagenPerfume
                src={quienesSomos.imagen || undefined}
                alt={`Equipo de ${tienda.nombre}`}
                sizes="(min-width: 768px) 40vw, 100vw"
                prioridad
              />
            </div>
          </div>
        </div>
      </section>

      {/* Misión y visión */}
      <section className="w-full bg-surface-card border-y border-outline-variant py-xl md:py-3xl">
        <div className="max-w-[1320px] mx-auto px-md md:px-xl grid grid-cols-1 md:grid-cols-2 gap-lg md:gap-2xl">
          {[mision, vision].map((b, i) => (
            <article key={b.titulo} className="bg-surface border border-outline-variant p-lg md:p-2xl flex flex-col gap-md">
              <span className="font-label text-label-md text-on-surface-variant tracking-widest tabular-nums">0{i + 1}</span>
              <h2 className="font-headline text-headline-lg uppercase text-on-surface tracking-widest">{b.titulo}</h2>
              <span className="h-px w-12 bg-primary" />
              <p className="font-body text-body-md text-on-surface-variant text-pretty">{b.texto}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Valores */}
      <section className="max-w-[1320px] mx-auto px-md py-xl md:px-xl md:py-3xl">
        <h2 className="font-headline text-headline-md md:text-headline-lg uppercase text-center text-on-surface tracking-widest mb-lg md:mb-2xl">
          Nuestros valores
        </h2>
        <div className="flex flex-col gap-lg md:grid md:grid-cols-4 md:gap-xl">
          {valores.map((v, i) => (
            <div
              key={v.titulo}
              className={`flex items-start gap-md md:flex-col md:items-center md:text-center md:gap-sm md:px-sm ${
                i < valores.length - 1 ? "border-b border-outline-variant pb-md md:border-0 md:pb-0" : ""
              }`}
            >
              <Icono nombre={v.icono} tamano={28} className="text-on-surface shrink-0 md:mb-xs" />
              <div className="flex flex-col gap-xs md:gap-sm">
                <h3 className="font-title text-title-md text-on-surface small-caps-serif">{v.titulo}</h3>
                <p className="font-body text-body-sm text-on-surface-variant text-pretty">{v.texto}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Llamado a la acción */}
      <section className="max-w-[1320px] mx-auto px-md pb-xl md:px-xl md:pb-3xl">
        <div className="border-t border-outline-variant pt-xl md:pt-2xl flex flex-col items-center text-center gap-md">
          <h2 className="font-headline text-headline-md md:text-headline-lg uppercase text-on-surface tracking-widest">
            Encuentra tu aroma ideal
          </h2>
          <p className="font-body text-body-sm md:text-body-md text-on-surface-variant max-w-prose text-pretty">
            Explora el catálogo o escríbenos y te ayudamos a elegir.
          </p>
          <div className="flex flex-col md:flex-row gap-sm w-full md:w-auto pt-xs">
            <Link href="/catalogo" className={botonPrimario}>
              Explorar catálogo
            </Link>
            <a
              href={enlaceWhatsApp("Hola, quiero asesoría para elegir un perfume.")}
              target="_blank"
              rel="noopener noreferrer"
              className={botonSecundario}
            >
              Escribir al WhatsApp
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
