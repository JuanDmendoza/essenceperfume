import Link from "next/link";
import { Suspense } from "react";
import { Catalogo } from "@/components/Catalogo";
import { obtenerPerfumes } from "@/lib/perfumes-db";

export default async function PaginaCatalogo() {
  const perfumes = await obtenerPerfumes();
  return (
    <main className="flex-1 w-full max-w-[1320px] mx-auto px-md py-lg md:px-xl md:py-2xl">
      <div className="mb-md md:mb-xl">
        <nav aria-label="Ruta de navegación" className="mb-xs md:mb-sm">
          <p className="font-body text-label-sm md:text-label-md text-on-surface-variant"><Link href="/" className="hover:text-on-surface transition-colors duration-150">Inicio</Link> &gt; Catálogo</p>
        </nav>
        <h1 className="font-display text-display-lg-mobile md:text-display-lg uppercase text-on-surface">Catálogo</h1>
      </div>

      <Suspense fallback={<EsqueletoCatalogo />}>
        <Catalogo perfumes={perfumes} />
      </Suspense>
    </main>
  );
}

function EsqueletoCatalogo() {
  return (
    <div aria-hidden="true">
      <div className="h-10 mb-md md:mb-lg" />
      <div className="h-10 mb-md md:mb-lg border border-outline-variant" />
      <div className="h-12 border-b border-outline-variant mb-lg md:mb-xl" />
      <div className="grid grid-cols-2 md:grid-cols-4 gap-x-md gap-y-xl md:gap-x-lg md:gap-y-2xl">
        {Array.from({ length: 8 }, (_, i) => (
          <div key={i} className="aspect-[3/4] bg-surface-card" />
        ))}
      </div>
    </div>
  );
}
