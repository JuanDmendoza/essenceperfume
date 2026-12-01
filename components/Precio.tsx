import { formatoPrecio, type Presentacion } from "@/lib/data";

export function Precio({ presentacion, tamano = "card" }: { presentacion: Presentacion; tamano?: "card" | "detalle" }) {
  const { precio, precioOferta } = presentacion;
  const detalle = tamano === "detalle";

  if (precioOferta == null) {
    return (
      <span className={detalle ? "font-body text-headline-lg font-medium text-on-surface" : "font-body text-body-sm md:text-body-md font-medium text-on-surface"}>
        {formatoPrecio(precio)}
      </span>
    );
  }
  return (
    <>
      <span className={detalle ? "font-body text-headline-md text-on-surface line-through" : "font-body text-label-sm md:text-body-sm text-on-surface line-through"}>
        <span className="sr-only">Antes </span>
        {formatoPrecio(precio)}
      </span>
      <span className={detalle ? "font-body text-headline-lg font-medium text-sale" : "font-body text-body-sm md:text-body-md font-medium text-sale"}>
        <span className="sr-only">Ahora </span>
        {formatoPrecio(precioOferta)}
      </span>
    </>
  );
}
