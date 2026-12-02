import Form from "next/form";
import Link from "next/link";
import { CATEGORIAS, botonPrimario, botonSecundario, chipActivo, chipInactivo } from "@/components/estilos";
import { Icono } from "@/components/iconos";
import { ImagenPerfume } from "@/components/ImagenPerfume";
import { TarjetaPerfume } from "@/components/TarjetaPerfume";
import inicio from "@/data/inicio.json";
import nosotros from "@/data/nosotros.json";
import {
  embedMapa,
  enlaceMapa,
  enlaceWhatsApp,
  perfumesDeSeccion,
  tienda,
  urlCategoria,
  type SeccionInicio,
} from "@/lib/data";
import { obtenerPerfumes } from "@/lib/perfumes-db";
import type { Perfume } from "@/lib/data";

export default async function PaginaInicio() {
  const perfumes = await obtenerPerfumes();
  const { hero, secciones, beneficios } = inicio;

  return (
    <main className="flex-1 w-full">
      {/* Móvil: búsqueda + categorías */}
      <section className="md:hidden px-md pt-md pb-sm flex flex-col gap-sm">
        <Form
          action="/catalogo"
          role="search"
          className="flex items-center w-full rounded-full border border-outline-variant bg-surface px-md py-sm focus-within:border-primary"
        >
          <Icono nombre="search" className="text-on-surface-variant mr-sm" />
          <input
            type="search"
            name="q"
            aria-label="Busca tu perfume, marca o aroma"
            placeholder="Busca tu perfume, marca o aroma..."
            className="w-full bg-transparent outline-none text-body-sm text-on-surface placeholder:text-on-surface-variant"
          />
        </Form>
        <div className="flex items-center gap-sm overflow-x-auto no-scrollbar py-xs -mx-md px-md">
          {CATEGORIAS.map((c) => (
            <Link key={c.texto} href={urlCategoria(c.valor)} className={c.valor === "" ? chipActivo : chipInactivo}>
              {c.texto}
            </Link>
          ))}
        </div>
      </section>

      {/* Hero */}
      <section className="w-full bg-surface-card border-y md:border-t-0 border-outline-variant">
        <div className="max-w-[1320px] mx-auto px-md py-xl md:px-xl md:py-2xl flex flex-col md:grid md:grid-cols-12 gap-md md:gap-2xl md:items-center">
          <div className="md:col-span-7 md:order-1 order-2 flex flex-col items-start gap-sm md:gap-lg">
            <p className="font-label text-label-sm md:text-label-lg uppercase text-on-surface-variant tracking-widest">{hero.etiqueta}</p>
            <h1 className="font-display text-display-lg-mobile md:text-display-lg uppercase text-on-surface text-balance">{hero.titulo}</h1>
            <p className="font-body text-body-sm md:text-body-md text-on-surface-variant max-w-prose text-pretty">{hero.descripcion}</p>
            <div className="w-full md:w-auto pt-xs md:pt-sm">
              <Link href="/catalogo" className={`${botonPrimario} w-full md:w-auto`}>
                {hero.boton}
              </Link>
            </div>
          </div>
          <div className="md:col-span-5 md:order-2 order-1">
            <div className="relative aspect-[4/3] w-full bg-beige-accent overflow-hidden border border-outline-variant">
              <ImagenPerfume src={hero.imagen || undefined} alt={`Fragancias de ${tienda.nombre}`} sizes="(min-width: 768px) 40vw, 100vw" prioridad />
            </div>
          </div>
        </div>
      </section>

      {/* Vitrinas por categoría */}
      {secciones.map((s, i) => (
        <Vitrina key={s.titulo} perfumes={perfumes} seccion={s} primera={i === 0} />
      ))}

      {/* ¿Quiénes somos? */}
      <section className="max-w-[1320px] mx-auto px-md pb-xl md:px-xl md:pb-3xl">
        <div className="border border-outline-variant md:grid md:grid-cols-2 items-stretch">
          <div className="relative aspect-[4/3] md:aspect-auto md:min-h-80 bg-beige-accent overflow-hidden">
            <ImagenPerfume
              src={nosotros.quienesSomos.imagen || undefined}
              alt={`Equipo de ${tienda.nombre}`}
              sizes="(min-width: 768px) 50vw, 100vw"
            />
          </div>
          <div className="flex flex-col items-start justify-center gap-sm md:gap-md p-lg md:p-2xl">
            <p className="font-label text-label-sm md:text-label-lg uppercase text-on-surface-variant tracking-widest">
              {nosotros.quienesSomos.etiqueta}
            </p>
            <h2 className="font-headline text-headline-md md:text-headline-lg uppercase text-on-surface tracking-widest">
              {nosotros.quienesSomos.titulo}
            </h2>
            <p className="font-body text-body-sm md:text-body-md text-on-surface-variant text-pretty">
              {nosotros.quienesSomos.resumen}
            </p>
            <Link href="/nosotros" className={`${botonSecundario} w-full md:w-auto mt-xs`}>
              {nosotros.quienesSomos.boton} →
            </Link>
          </div>
        </div>
      </section>

      {/* ¿Por qué elegirnos? */}
      <section className="w-full bg-surface-card border-y border-outline-variant py-xl md:py-3xl">
        <div className="max-w-[1320px] mx-auto px-md md:px-xl">
          <h2 className="font-headline text-headline-md md:text-headline-lg uppercase text-center text-on-surface tracking-widest mb-lg md:mb-2xl">
            ¿Por qué elegirnos?
          </h2>
          <div className="flex flex-col gap-lg md:grid md:grid-cols-4 md:gap-xl">
            {beneficios.map((b, i) => (
              <div
                key={b.titulo}
                className={`flex items-start gap-md md:flex-col md:items-center md:text-center md:gap-sm md:px-sm ${
                  i < beneficios.length - 1 ? "border-b border-outline-variant pb-md md:border-0 md:pb-0" : ""
                }`}
              >
                <Icono nombre={b.icono} tamano={28} className="text-on-surface shrink-0 md:mb-xs" />
                <div className="flex flex-col gap-xs md:gap-sm">
                  <h3 className="font-title text-title-md text-on-surface small-caps-serif">{b.titulo}</h3>
                  <p className="font-body text-body-sm text-on-surface-variant text-pretty">{b.texto}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Ubicación y contacto */}
      <section id="ubicacion" className="max-w-[1320px] mx-auto px-md py-xl md:px-xl md:py-3xl scroll-mt-md">
        <h2 className="font-headline text-headline-md md:text-headline-lg uppercase text-center text-on-surface tracking-widest mb-lg md:mb-2xl">
          Visítanos
        </h2>
        <div className="flex flex-col gap-lg md:grid md:grid-cols-12 md:gap-2xl md:items-center border border-outline-variant p-md md:border-0 md:p-0">
          <div className="md:col-span-5 md:order-1 order-2 flex flex-col">
            {[
              { etiqueta: "Dirección", valor: tienda.direccion },
              { etiqueta: "Horario", valor: tienda.horario },
              { etiqueta: "Teléfono / WhatsApp", valor: tienda.telefono },
              { etiqueta: "Correo", valor: tienda.correo },
            ]
              .filter((d) => d.valor)
              .map((d, i, todos) => (
              <div key={d.etiqueta} className={`py-md border-t border-outline-variant ${i === todos.length - 1 ? "border-b mb-lg md:mb-xl" : ""}`}>
                <p className="font-label text-label-sm uppercase text-on-surface-variant mb-xs">{d.etiqueta}</p>
                <p className="font-body text-body-sm md:text-body-md text-on-surface tabular-nums break-words">{d.valor}</p>
              </div>
            ))}
            <div className="flex flex-col gap-sm">
              <a href={enlaceMapa(tienda.busquedaMapa)} target="_blank" rel="noopener noreferrer" className={`${botonPrimario} w-full`}>
                Cómo llegar en Google Maps
              </a>
              <a
                href={enlaceWhatsApp("Hola, quiero más información sobre la tienda.")}
                target="_blank"
                rel="noopener noreferrer"
                className={`${botonSecundario} w-full`}
              >
                Escribir al WhatsApp
              </a>
            </div>
          </div>
          <div className="md:col-span-7 md:order-2 order-1">
            <div className="relative aspect-[4/3] w-full bg-surface-card border border-outline-variant overflow-hidden">
              <iframe
                title={`Mapa de ${tienda.nombre}`}
                src={embedMapa(tienda.busquedaMapa)}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0 w-full h-full grayscale contrast-[1.05]"
              />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

function Vitrina({ perfumes, seccion, primera }: { perfumes: Perfume[]; seccion: SeccionInicio; primera: boolean }) {
  const lista = perfumesDeSeccion(perfumes, seccion);
  if (lista.length === 0) return null;

  return (
    <section className={`max-w-[1320px] mx-auto px-md md:px-xl ${primera ? "py-xl md:py-3xl" : "pb-xl md:pb-3xl"}`}>
      <div className="flex flex-col items-center gap-xs mb-lg md:mb-2xl">
        <div className="w-full flex items-center gap-md md:gap-lg">
          <span className="h-px flex-1 bg-outline-variant" />
          <h2 className="font-headline text-headline-md md:text-headline-lg uppercase text-on-surface tracking-widest text-center">
            {seccion.titulo}
          </h2>
          <span className="h-px flex-1 bg-outline-variant" />
        </div>
        {seccion.subtitulo && (
          <p className="font-body text-label-md md:text-body-sm text-on-surface-variant text-center">{seccion.subtitulo}</p>
        )}
      </div>

      {/* Móvil: carrusel horizontal. Escritorio: 3 columnas */}
      <div className="flex gap-md overflow-x-auto no-scrollbar pb-sm mb-md -mx-md px-md md:mx-0 md:px-0 md:grid md:grid-cols-3 md:gap-lg md:overflow-visible md:pb-0 md:mb-2xl">
        {lista.map((p) => (
          <div key={p.slug} className="w-[220px] shrink-0 md:w-auto">
            <TarjetaPerfume perfume={p} as="h3" sizes="(min-width: 768px) 33vw, 220px" />
          </div>
        ))}
      </div>

      <div className="flex justify-center">
        <Link
          href={urlCategoria(seccion.categoria)}
          className="w-full md:w-auto inline-flex items-center justify-center py-sm md:px-xl border border-primary bg-surface text-primary font-label text-label-md uppercase md:tracking-widest hover:bg-primary hover:text-on-primary transition-colors duration-150"
        >
          {seccion.boton} →
        </Link>
      </div>
    </section>
  );
}
