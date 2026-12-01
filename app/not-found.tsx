import Link from "next/link";

export default function NoEncontrado() {
  return (
    <main className="flex-1 w-full max-w-[1320px] mx-auto px-md py-3xl md:px-xl text-center flex flex-col items-center gap-md">
      <h1 className="font-display text-display-lg-mobile md:text-display-lg uppercase text-on-surface">No encontrado</h1>
      <p className="font-body text-body-md text-on-surface-variant">La fragancia que buscas no está en nuestro catálogo.</p>
      <Link
        href="/catalogo"
        className="mt-sm inline-flex items-center justify-center bg-primary text-on-primary px-xl py-md uppercase font-label text-label-lg hover:bg-on-surface transition-colors duration-150"
      >
        Ver catálogo
      </Link>
    </main>
  );
}
