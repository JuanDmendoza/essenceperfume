import Image from "next/image";
import Link from "next/link";
import logo from "@/public/logo.png";
import { enlaceWhatsApp, type Tienda } from "@/lib/data";

export function PiePagina({ tienda }: { tienda: Tienda }) {
  const texto = "font-body text-body-sm text-on-surface-variant";
  const icono = "inline-flex items-center justify-center w-10 h-10 rounded-full border border-outline-variant text-on-surface hover:border-primary transition-colors duration-150";
  return (
    <footer id="contacto" className="w-full border-t border-outline-variant bg-surface mt-xl md:mt-2xl">
      <div className="max-w-[1320px] mx-auto px-md py-xl md:px-xl md:py-2xl grid grid-cols-1 md:grid-cols-2 gap-xl md:gap-2xl">
        <div className="flex flex-col items-start gap-sm">
          <Image src={logo} alt={tienda.nombre} className="h-16 w-auto" />
          <p className={`${texto} max-w-prose text-pretty`}>{tienda.descripcion}</p>
        </div>

        <div className="flex flex-col items-start gap-sm md:items-end md:text-right">
          <Link href="/contacto" className="font-label text-label-md uppercase text-on-surface hover:opacity-60 transition-opacity duration-150">
            Contacto
          </Link>
          <p className={texto}>{tienda.direccion}</p>
          {tienda.horario && <p className={texto}>{tienda.horario}</p>}
          <a href={`mailto:${tienda.correo}`} className={`${texto} hover:text-on-surface transition-colors duration-150 break-all`}>
            {tienda.correo}
          </a>
          <div className="flex items-center gap-sm pt-xs">
            <a href={tienda.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className={icono}>
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                <rect x="2" y="2" width="20" height="20" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
              </svg>
            </a>
            <a href={enlaceWhatsApp("Hola, quiero asesoría sobre un perfume.")} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className={icono}>
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
              </svg>
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-outline-variant">
        <p className="max-w-[1320px] mx-auto px-md py-md md:px-xl font-body text-label-sm text-on-surface-variant text-center md:text-left">
          © 2026 {tienda.nombre} · Michell Nuñez. Todos los derechos reservados.
        </p>
      </div>
    </footer>
  );
}
