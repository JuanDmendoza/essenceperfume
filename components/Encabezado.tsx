"use client";

import Form from "next/form";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";
import { useFavoritos } from "@/lib/favoritos";
import logo from "@/public/logo.png";
import { Icono } from "./iconos";

const ENLACES = [
  { href: "/", texto: "Inicio" },
  { href: "/catalogo?categoria=masculino", texto: "Masculino", categoria: "masculino" },
  { href: "/catalogo?categoria=femenino", texto: "Femenino", categoria: "femenino" },
  { href: "/catalogo?categoria=unisex", texto: "Unisex", categoria: "unisex" },
  { href: "/catalogo?categoria=regalo", texto: "Para regalar", categoria: "regalo", oferta: true },
  { href: "/nosotros", texto: "Nosotros" },
  { href: "/contacto", texto: "Contacto" },
];

/** Devuelve el href del enlace activo según la URL actual. */
function useEnlaceActivo() {
  const pathname = usePathname();
  const categoria = useSearchParams().get("categoria");
  if (pathname === "/") return "/";
  if (pathname === "/nosotros" || pathname === "/contacto") return pathname;
  if (pathname === "/catalogo" && categoria) return ENLACES.find((e) => e.categoria === categoria)?.href ?? null;
  return null;
}

function EnlacesEscritorio({ activo }: { activo: string | null }) {
  return (
    <>
      {ENLACES.map((e) => {
        const esActivo = e.href === activo;
        return (
          <Link
            key={e.href}
            href={e.href}
            aria-current={esActivo ? "page" : undefined}
            className={`relative font-label text-label-md uppercase tracking-widest transition-colors duration-150 ${
              esActivo ? "text-on-surface underline underline-offset-4" : "text-on-surface-variant hover:text-on-surface"
            }`}
          >
            {e.oferta && (
              <span className="absolute -top-4 left-1/2 -translate-x-1/2 bg-sale text-on-sale px-xs font-label text-label-sm uppercase leading-none no-underline">
                Oferta
              </span>
            )}
            {e.texto}
          </Link>
        );
      })}
    </>
  );
}

function EnlacesEscritorioActivos() {
  return <EnlacesEscritorio activo={useEnlaceActivo()} />;
}

function BotonFavoritos() {
  const { favoritos } = useFavoritos();
  return (
    <Link
      href="/favoritos"
      aria-label={`Favoritos (${favoritos.length})`}
      className="relative inline-flex items-center justify-center text-on-surface hover:opacity-60 transition-opacity duration-150"
    >
      <Icono nombre="favorite" tamano={20} relleno={favoritos.length > 0} />
      {favoritos.length > 0 && (
        <span className="absolute -top-1 -right-2 min-w-4 h-4 px-[3px] rounded-full bg-primary text-on-primary font-label text-[9px] leading-4 text-center tabular-nums">
          {favoritos.length}
        </span>
      )}
    </Link>
  );
}

export function Encabezado({ nombreTienda }: { nombreTienda: string }) {
  const [menuAbierto, setMenuAbierto] = useState(false);
  const cerrar = () => setMenuAbierto(false);

  return (
    <header className="w-full border-b border-outline-variant bg-surface">
      <div className="max-w-[1320px] mx-auto px-md py-md md:px-xl md:pt-lg md:pb-md">
        <div className="grid grid-cols-3 items-center">
          <div>
            <button
              type="button"
              aria-label="Abrir menú"
              aria-expanded={menuAbierto}
              onClick={() => setMenuAbierto(true)}
              className="md:hidden inline-flex items-center justify-center text-on-surface"
            >
              <Icono nombre="menu" tamano={22} />
            </button>
          </div>

          <Link href="/" aria-label={`${nombreTienda} — Inicio`} className="justify-self-center">
            <Image src={logo} alt={nombreTienda} priority className="h-14 md:h-20 w-auto" />
          </Link>

          <div className="flex items-center justify-end gap-md md:gap-lg">
            <Form
              action="/catalogo"
              role="search"
              className="hidden md:flex items-center border-b border-outline-variant pb-xs focus-within:border-primary transition-colors duration-150"
            >
              <input
                type="search"
                name="q"
                aria-label="Buscar"
                placeholder="Buscar"
                className="w-32 bg-transparent outline-none text-body-sm text-on-surface placeholder:text-on-surface-variant"
              />
              <button type="submit" aria-label="Buscar" className="text-on-surface-variant hover:text-on-surface">
                <Icono nombre="search" />
              </button>
            </Form>
            <Link href="/catalogo" aria-label="Buscar" className="md:hidden inline-flex items-center justify-center text-on-surface">
              <Icono nombre="search" tamano={20} />
            </Link>
            <BotonFavoritos />
          </div>
        </div>

        <nav aria-label="Navegación principal" className="hidden md:flex mt-lg pt-sm items-center justify-center gap-xl">
          <Suspense fallback={<EnlacesEscritorio activo={null} />}>
            <EnlacesEscritorioActivos />
          </Suspense>
        </nav>
      </div>

      {/* Menú móvil */}
      {menuAbierto && (
        <div className="md:hidden fixed inset-0 z-50">
          <button type="button" aria-label="Cerrar menú" onClick={cerrar} className="absolute inset-0 bg-primary/30" />
          <div className="absolute inset-y-0 left-0 w-4/5 max-w-80 bg-surface px-lg py-lg flex flex-col gap-xl">
            <div className="flex items-center justify-between">
              <Image src={logo} alt={nombreTienda} className="h-12 w-auto" />
              <button type="button" aria-label="Cerrar menú" onClick={cerrar}>
                <Icono nombre="close" tamano={22} />
              </button>
            </div>
            <Form
              action="/catalogo"
              role="search"
              onSubmit={cerrar}
              className="flex items-center border-b border-outline-variant pb-xs focus-within:border-primary"
            >
              <input
                type="search"
                name="q"
                aria-label="Buscar"
                placeholder="Buscar perfume o marca..."
                className="w-full bg-transparent outline-none text-body-sm placeholder:text-on-surface-variant"
              />
              <button type="submit" aria-label="Buscar" className="text-on-surface-variant">
                <Icono nombre="search" />
              </button>
            </Form>
            <nav aria-label="Navegación móvil" className="flex flex-col gap-lg">
              {ENLACES.map((e) => (
                <Link
                  key={e.href}
                  href={e.href}
                  onClick={cerrar}
                  className="flex items-center gap-sm font-label text-label-lg uppercase tracking-widest text-on-surface"
                >
                  {e.texto}
                  {e.oferta && (
                    <span className="bg-sale text-on-sale px-xs py-[2px] font-label text-label-sm uppercase leading-none">Oferta</span>
                  )}
                </Link>
              ))}
              <Link href="/favoritos" onClick={cerrar} className="font-label text-label-lg uppercase tracking-widest text-on-surface">
                Favoritos
              </Link>
            </nav>
          </div>
        </div>
      )}
    </header>
  );
}
