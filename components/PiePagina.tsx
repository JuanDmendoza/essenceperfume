import Image from "next/image";
import Link from "next/link";
import logo from "@/public/logo.png";
import { enlaceWhatsApp, type Tienda } from "@/lib/data";

const ENLACES = [
  { href: "/", texto: "Inicio" },
  { href: "/catalogo?categoria=masculino", texto: "Masculino" },
  { href: "/catalogo?categoria=femenino", texto: "Mujer" },
  { href: "/catalogo?categoria=unisex", texto: "Unisex" },
  { href: "/catalogo?categoria=regalo", texto: "Para regalar" },
  { href: "/nosotros", texto: "Nosotros" },
  { href: "/contacto", texto: "Contacto" },
];

export function PiePagina({ tienda }: { tienda: Tienda }) {
  const enlace = "hover:text-on-surface transition-colors duration-150";
  return (
    <footer id="contacto" className="w-full border-t border-outline-variant bg-surface mt-xl md:mt-2xl">
      <div className="max-w-[1320px] mx-auto px-md py-xl md:px-xl md:py-2xl flex flex-col gap-lg md:grid md:grid-cols-3 md:gap-2xl items-start">
        <div className="w-full flex flex-col gap-xs md:gap-sm">
          <Image src={logo} alt={tienda.nombre} className="self-start h-16 w-auto mb-xs" />
          <p className="font-body text-body-sm text-on-surface-variant max-w-80 text-pretty">{tienda.descripcion}</p>
        </div>

        <div className="flex flex-col gap-sm">
          <p className="hidden md:block font-label text-label-md uppercase text-on-surface">Enlaces</p>
          <ul className="flex flex-wrap gap-md md:flex-col md:gap-xs font-body text-body-sm text-on-surface-variant">
            {ENLACES.map((c) => (
              <li key={c.href}>
                <Link href={c.href} className={enlace}>
                  {c.texto}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col gap-xs md:gap-sm">
          <p className="hidden md:block font-label text-label-md uppercase text-on-surface">Boutique &amp; Redes</p>
          <p className="font-body text-label-md md:text-body-sm text-on-surface-variant">{tienda.direccion}</p>
          {tienda.horario && (
            <p className="font-body text-label-md md:text-body-sm text-on-surface-variant">{tienda.horario}</p>
          )}
          <a href={`mailto:${tienda.correo}`} className="font-body text-label-md md:text-body-sm text-on-surface-variant hover:text-on-surface transition-colors duration-150 break-all">
            {tienda.correo}
          </a>
          <div className="flex items-center gap-md pt-xs">
            <a href={tienda.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="text-on-surface hover:opacity-60 transition-opacity duration-150">
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                <rect x="2" y="2" width="20" height="20" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
              </svg>
            </a>
            <a href={enlaceWhatsApp("Hola, quiero asesoría sobre un perfume.")} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="text-on-surface hover:opacity-60 transition-opacity duration-150">
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
              </svg>
            </a>
          </div>
          <p className="font-body text-label-sm text-on-surface-variant pt-sm">
            © 2026 {tienda.nombre}. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
