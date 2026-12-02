"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useCarrito } from "@/lib/carrito";

/** Botón "Añadir al carrito" con confirmación breve. */
export function BotonAgregarCarrito({
  slug,
  ml,
  className,
  conEnlace = false,
}: {
  slug: string;
  ml: number;
  className: string;
  /** Muestra "Ver carrito" debajo tras añadir. */
  conEnlace?: boolean;
}) {
  const { agregar } = useCarrito();
  const [agregado, setAgregado] = useState(false);

  useEffect(() => {
    if (!agregado) return;
    const t = setTimeout(() => setAgregado(false), 2500);
    return () => clearTimeout(t);
  }, [agregado]);

  return (
    <>
      <button
        type="button"
        onClick={() => {
          agregar(slug, ml);
          setAgregado(true);
        }}
        className={className}
      >
        {agregado ? "Añadido ✓" : "Añadir al carrito"}
      </button>
      {conEnlace ? (
        <p role="status" className="font-body text-label-md text-on-surface-variant min-h-5">
          {agregado && (
            <>
              Se añadió al carrito.{" "}
              <Link href="/carrito" className="underline text-on-surface">
                Ver carrito
              </Link>
            </>
          )}
        </p>
      ) : (
        <span role="status" className="sr-only">
          {agregado ? "Se añadió al carrito" : ""}
        </span>
      )}
    </>
  );
}
