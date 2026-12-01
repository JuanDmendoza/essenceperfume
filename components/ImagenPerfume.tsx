import Image from "next/image";
import { LogoFrasco } from "./iconos";

/** Muestra la foto del perfume o, si aún no hay foto, un marcador neutro. */
export function ImagenPerfume({
  src,
  alt,
  sizes = "(min-width: 768px) 25vw, 50vw",
  prioridad = false,
}: {
  src?: string;
  alt: string;
  sizes?: string;
  prioridad?: boolean;
}) {
  if (src) {
    return <Image src={src} alt={alt} fill sizes={sizes} priority={prioridad} className="object-cover" />;
  }
  return (
    <div role="img" aria-label={alt} className="absolute inset-0 flex items-center justify-center text-outline-variant">
      <LogoFrasco className="w-1/4 h-1/4 max-w-24" />
    </div>
  );
}
