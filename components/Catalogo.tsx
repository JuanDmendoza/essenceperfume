"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";
import { cumpleCategoria, precioFinal, presentacionPrincipal, type Perfume } from "@/lib/data";
import { CATEGORIAS, chipActivo, chipInactivo } from "./estilos";
import { Icono } from "./iconos";
import { TarjetaPerfume } from "./TarjetaPerfume";

const ORDENES = {
  vendidos: "Más vendidos",
  menor: "Menor precio",
  mayor: "Mayor precio",
  nuevos: "Novedades",
} as const;
type Orden = keyof typeof ORDENES;

const COLUMNAS = [
  { n: 2, icono: "view_column_2", clase: "md:grid-cols-2" },
  { n: 3, icono: "view_column", clase: "md:grid-cols-3" },
  { n: 4, icono: "grid_view", clase: "md:grid-cols-4" },
];

const normalizar = (t: string) => t.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();


export function Catalogo({ perfumes }: { perfumes: Perfume[] }) {
  const pathname = usePathname();
  const params = useSearchParams();
  const categoria = params.get("categoria") ?? "";
  const marca = params.get("marca") ?? "";
  const q = params.get("q") ?? "";

  const [orden, setOrden] = useState<Orden>("vendidos");
  const [columnas, setColumnas] = useState(4);
  const [filtrosAbiertos, setFiltrosAbiertos] = useState(Boolean(marca));

  // El texto se filtra localmente al escribir; si la búsqueda llega por URL
  // (p. ej. desde el buscador del encabezado) se sincroniza aquí.
  const [texto, setTexto] = useState(q);
  const [qPrevio, setQPrevio] = useState(q);
  if (q !== qPrevio) {
    setQPrevio(q);
    setTexto(q);
  }

  const marcas = useMemo(() => [...new Set(perfumes.map((p) => p.marca))].sort(), [perfumes]);

  const urlCon = (cambios: Record<string, string>) => {
    const sp = new URLSearchParams(params.toString());
    sp.set("q", texto.trim());
    for (const [k, v] of Object.entries(cambios)) {
      if (v) sp.set(k, v);
      else sp.delete(k);
    }
    const s = sp.toString();
    return s ? `${pathname}?${s}` : pathname;
  };

  const lista = useMemo(() => {
    const termino = normalizar(texto.trim());
    const filtrados = perfumes.filter(
      (p) =>
        cumpleCategoria(p, categoria) &&
        (!marca || p.marca === marca) &&
        (!termino ||
          normalizar([p.nombre, p.marca, ...p.etiquetas, p.notas.salida, p.notas.corazon, p.notas.fondo].join(" ")).includes(termino)),
    );
    const precio = (p: Perfume) => precioFinal(presentacionPrincipal(p));
    return filtrados.sort((a, b) => {
      switch (orden) {
        case "menor":
          return precio(a) - precio(b);
        case "mayor":
          return precio(b) - precio(a);
        case "nuevos":
          return Number(b.nuevo) - Number(a.nuevo) || a.popularidad - b.popularidad;
        default:
          return a.popularidad - b.popularidad;
      }
    });
  }, [perfumes, categoria, marca, texto, orden]);

  const claseColumnas = COLUMNAS.find((c) => c.n === columnas)?.clase ?? "md:grid-cols-4";

  return (
    <>
      {/* Filtros */}
      <div className="flex md:flex-wrap items-center gap-sm overflow-x-auto no-scrollbar pb-sm md:pb-0 mb-md md:mb-lg -mx-md px-md md:mx-0 md:px-0">
        <button
          type="button"
          aria-expanded={filtrosAbiertos}
          onClick={() => setFiltrosAbiertos((v) => !v)}
          className={filtrosAbiertos || marca ? chipActivo : chipInactivo}
        >
          <Icono nombre="filter_alt" tamano={16} />
          <span>Filtros</span>
        </button>
        {CATEGORIAS.map((c) => {
          const activo = categoria === c.valor;
          return (
            <Link
              key={c.texto}
              href={urlCon({ categoria: c.valor })}
              scroll={false}
              replace
              aria-current={activo ? "true" : undefined}
              className={activo ? chipActivo : chipInactivo}
            >
              {c.texto}
            </Link>
          );
        })}
      </div>

      {filtrosAbiertos && (
        <div className="mb-md md:mb-lg border border-outline-variant p-md">
          <p className="font-label text-label-md uppercase text-on-surface mb-sm">Marca</p>
          <div className="flex flex-wrap gap-sm">
            <Link href={urlCon({ marca: "" })} scroll={false} replace className={!marca ? chipActivo : chipInactivo}>
              Todas
            </Link>
            {marcas.map((m) => (
              <Link key={m} href={urlCon({ marca: m })} scroll={false} replace className={marca === m ? chipActivo : chipInactivo}>
                {m}
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* Búsqueda */}
      <form
        role="search"
        onSubmit={(e) => e.preventDefault()}
        className="flex items-center w-full border border-outline-variant bg-surface px-md py-sm mb-md md:mb-lg focus-within:border-primary transition-colors duration-150"
      >
        <Icono nombre="search" className="text-on-surface-variant mr-sm" />
        <input
          type="search"
          aria-label="Buscar fragancias en el catálogo"
          placeholder="Buscar por nombre, marca o nota olfativa..."
          value={texto}
          onChange={(e) => setTexto(e.target.value)}
          className="w-full bg-transparent outline-none text-body-sm text-on-surface placeholder:text-on-surface-variant"
        />
      </form>

      {/* Barra de herramientas */}
      <div className="flex justify-between md:grid md:grid-cols-3 items-center py-sm md:py-md border-b border-outline-variant mb-lg md:mb-xl">
        <div className="hidden md:flex items-center gap-sm text-on-surface-variant">
          {COLUMNAS.map((c) => (
            <button
              key={c.n}
              type="button"
              aria-label={`${c.n} columnas`}
              aria-pressed={columnas === c.n}
              onClick={() => setColumnas(c.n)}
              className={`p-xs transition-colors duration-150 ${columnas === c.n ? "text-on-surface" : "hover:text-on-surface"}`}
            >
              <Icono nombre={c.icono} />
            </button>
          ))}
        </div>
        <p className="md:justify-self-center font-body text-label-md md:text-body-sm text-on-surface-variant tabular-nums" aria-live="polite">
          {lista.length} {lista.length === 1 ? "producto" : "productos"}
        </p>
        <div className="justify-self-end">
          <label htmlFor="orden" className="sr-only">
            Ordenar por
          </label>
          <select
            id="orden"
            value={orden}
            onChange={(e) => setOrden(e.target.value as Orden)}
            className="bg-transparent py-xs pl-xs font-body text-label-md md:text-body-sm text-on-surface cursor-pointer outline-none"
          >
            {Object.entries(ORDENES).map(([valor, texto]) => (
              <option key={valor} value={valor}>
                {texto}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Productos */}
      {lista.length > 0 ? (
        <section
          aria-label="Lista de perfumes"
          className={`grid grid-cols-2 ${claseColumnas} gap-x-md gap-y-xl md:gap-x-lg md:gap-y-2xl items-stretch`}
        >
          {lista.map((p) => (
            <TarjetaPerfume key={p.slug} perfume={p} sizes={`(min-width: 768px) ${Math.round(100 / columnas)}vw, 50vw`} />
          ))}
        </section>
      ) : (
        <div className="py-3xl text-center flex flex-col items-center gap-md">
          <p className="font-title text-headline-md text-on-surface small-caps-serif">No encontramos fragancias</p>
          <p className="font-body text-body-sm text-on-surface-variant">Prueba con otra búsqueda o categoría.</p>
          <Link href={pathname} replace scroll={false} onClick={() => setTexto("")} className={chipInactivo}>
            Ver todo el catálogo
          </Link>
        </div>
      )}
    </>
  );
}
