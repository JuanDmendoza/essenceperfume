import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { GaleriaPerfume } from "@/components/GaleriaPerfume";
import { PanelCompra } from "@/components/PanelCompra";
import { TarjetaPerfume } from "@/components/TarjetaPerfume";
import { enOferta, getRelacionados } from "@/lib/data";
import { obtenerPerfume, obtenerPerfumes } from "@/lib/perfumes-db";

export async function generateStaticParams() {
  return (await obtenerPerfumes()).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/perfume/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const perfume = await obtenerPerfume(slug);
  if (!perfume) return {};
  return { title: perfume.nombre, description: perfume.descripcion };
}

export default async function PaginaPerfume({ params }: PageProps<"/perfume/[slug]">) {
  const { slug } = await params;
  const perfume = await obtenerPerfume(slug);
  if (!perfume) notFound();

  const relacionados = getRelacionados(await obtenerPerfumes(), perfume);
  const notas = [
    { etapa: "Salida", texto: perfume.notas.salida },
    { etapa: "Corazón", texto: perfume.notas.corazon },
    { etapa: "Fondo", texto: perfume.notas.fondo },
  ];

  return (
    <main className="flex-1 w-full max-w-[1320px] mx-auto px-md py-lg md:px-xl md:py-2xl">
      <nav aria-label="Ruta de navegación" className="mb-lg md:mb-xl">
        <p className="font-body text-label-sm md:text-label-md text-on-surface-variant">
          <Link href="/" className="hover:text-on-surface transition-colors duration-150">Inicio</Link> &gt;{" "}
          <Link href="/catalogo" className="hover:text-on-surface transition-colors duration-150">Catálogo</Link> &gt; {perfume.nombre}
        </p>
      </nav>

      <section className="grid grid-cols-1 md:grid-cols-12 gap-xl md:gap-2xl items-start mb-2xl md:mb-3xl">
        <div className="md:col-span-7">
          <GaleriaPerfume imagenes={perfume.imagenes} alt={`${perfume.marca} ${perfume.nombre}`} oferta={enOferta(perfume)} />
        </div>

        <div className="md:col-span-5 flex flex-col gap-lg md:pt-sm">
          <div className="flex flex-col gap-xs">
            <p className="font-label text-label-lg uppercase text-on-surface-variant">{perfume.marca}</p>
            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface small-caps-serif text-balance">
              {perfume.nombre}
            </h1>
          </div>
          <div className="flex flex-wrap gap-xs">
            {perfume.etiquetas.map((e) => (
              <span key={e} className="px-md py-xs rounded-full bg-beige-accent text-on-beige-accent font-body text-label-md">
                {e}
              </span>
            ))}
          </div>
          <p className="font-body text-body-md text-on-surface-variant text-pretty max-w-prose">{perfume.descripcion}</p>
          <PanelCompra perfume={perfume} />
        </div>
      </section>

      <section className="border-t border-b border-outline-variant py-xl md:py-2xl mb-2xl md:mb-3xl">
        <h2 className="font-headline text-headline-md md:text-headline-lg uppercase text-on-surface mb-lg md:mb-xl">Notas olfativas</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-lg md:gap-2xl">
          {notas.map((n, i) => (
            <div
              key={n.etapa}
              className={`flex flex-col gap-xs ${i > 0 ? "border-t pt-lg md:border-t-0 md:pt-0 md:border-l md:pl-2xl border-outline-variant" : ""}`}
            >
              <p className="font-label text-label-md uppercase text-on-surface-variant">{n.etapa}</p>
              <p className="font-body text-body-md text-on-surface">{n.texto}</p>
            </div>
          ))}
        </div>
      </section>

      {relacionados.length > 0 && (
        <section>
          <h2 className="font-headline text-headline-md md:text-headline-lg uppercase text-on-surface mb-lg md:mb-xl">
            También te puede gustar
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-x-md gap-y-xl md:gap-lg items-stretch">
            {relacionados.map((p) => (
              <TarjetaPerfume key={p.slug} perfume={p} as="h3" />
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
