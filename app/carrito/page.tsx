import Link from "next/link";
import type { Metadata } from "next";
import { ListaCarrito } from "@/components/ListaCarrito";
import { obtenerPerfumes } from "@/lib/perfumes-db";

export const metadata: Metadata = { title: "Carrito" };

export default async function PaginaCarrito() {
  const perfumes = await obtenerPerfumes();
  return (
    <main className="flex-1 w-full max-w-[1320px] mx-auto px-md py-lg md:px-xl md:py-2xl">
      <div className="mb-md md:mb-xl">
        <nav aria-label="Ruta de navegación" className="mb-xs md:mb-sm">
          <p className="font-body text-label-sm md:text-label-md text-on-surface-variant"><Link href="/" className="hover:text-on-surface transition-colors duration-150">Inicio</Link> &gt; Carrito</p>
        </nav>
        <h1 className="font-display text-display-lg-mobile md:text-display-lg uppercase text-on-surface">Carrito</h1>
      </div>
      <ListaCarrito perfumes={perfumes} />
    </main>
  );
}
