import type { Metadata } from "next";
import Link from "next/link";
import { botonPrimario, botonSecundario } from "@/components/estilos";
import { Icono, IconoWhatsApp } from "@/components/iconos";
import { embedMapa, enlaceMapa, enlaceWhatsApp, tienda } from "@/lib/data";

export const metadata: Metadata = {
  title: "Contacto",
  description: "Escríbenos por WhatsApp, Instagram o correo, o visítanos en nuestro local.",
};

export default function PaginaContacto() {
  const canales = [
    {
      etiqueta: "WhatsApp",
      valor: tienda.telefono,
      href: enlaceWhatsApp("Hola, quiero información sobre sus perfumes."),
      icono: <IconoWhatsApp className="w-6 h-6" />,
    },
    {
      etiqueta: "Instagram",
      valor: tienda.instagramUsuario,
      href: tienda.instagram,
      icono: (
        <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
        </svg>
      ),
    },
    {
      etiqueta: "Correo electrónico",
      valor: tienda.correo,
      href: `mailto:${tienda.correo}`,
      icono: <Icono nombre="mail" tamano={26} />,
    },
    {
      etiqueta: "Ubicación",
      valor: tienda.direccion,
      href: enlaceMapa(tienda.busquedaMapa),
      icono: <Icono nombre="location_on" tamano={26} />,
    },
  ];

  return (
    <main className="flex-1 w-full max-w-[1320px] mx-auto px-md py-lg md:px-xl md:py-2xl">
      <nav aria-label="Ruta de navegación" className="mb-lg md:mb-xl">
        <p className="font-body text-label-sm md:text-label-md text-on-surface-variant">
          <Link href="/" className="hover:text-on-surface transition-colors duration-150">Inicio</Link> &gt; Contacto
        </p>
      </nav>

      <div className="flex flex-col gap-sm md:gap-md mb-xl md:mb-2xl max-w-prose">
        <h1 className="font-display text-display-lg-mobile md:text-display-lg uppercase text-on-surface text-balance">Contacto</h1>
        <p className="font-headline text-headline-md uppercase text-on-surface tracking-widest">¡Queremos conocerte!</p>
        <p className="font-body text-body-sm md:text-body-md text-on-surface-variant text-pretty">
          Si deseas obtener información sobre nuestros perfumes, conocer nuestros productos o realizar alguna consulta, puedes
          comunicarte con nosotros.
        </p>
      </div>

      <div className="flex flex-col gap-xl md:grid md:grid-cols-12 md:gap-2xl md:items-start">
        <div className="md:col-span-5 flex flex-col">
          {canales.map((c, i) => (
            <a
              key={c.etiqueta}
              href={c.href}
              target={c.href.startsWith("mailto:") ? undefined : "_blank"}
              rel="noopener noreferrer"
              className={`group flex items-center gap-md py-md border-t border-outline-variant ${i === canales.length - 1 ? "border-b" : ""}`}
            >
              <span className="text-on-surface shrink-0 w-6 flex justify-center">{c.icono}</span>
              <span className="flex flex-col gap-xs min-w-0">
                <span className="font-label text-label-sm uppercase text-on-surface-variant">{c.etiqueta}</span>
                <span className="font-body text-body-md text-on-surface break-words group-hover:underline underline-offset-4">{c.valor}</span>
              </span>
            </a>
          ))}

          <div className="flex flex-col gap-sm pt-lg md:pt-xl">
            <a
              href={enlaceWhatsApp("Hola, quiero información sobre sus perfumes.")}
              target="_blank"
              rel="noopener noreferrer"
              className={`${botonPrimario} w-full`}
            >
              Escribir al WhatsApp
            </a>
            <a href={enlaceMapa(tienda.busquedaMapa)} target="_blank" rel="noopener noreferrer" className={`${botonSecundario} w-full`}>
              Cómo llegar en Google Maps
            </a>
          </div>
        </div>

        <div className="md:col-span-7">
          <div className="relative aspect-[4/3] w-full bg-surface-card border border-outline-variant overflow-hidden">
            <iframe
              title={`Mapa de ${tienda.nombre}`}
              src={embedMapa(tienda.busquedaMapa)}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0 w-full h-full grayscale contrast-[1.05]"
            />
          </div>
        </div>
      </div>
    </main>
  );
}
