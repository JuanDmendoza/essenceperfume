import type { Metadata } from "next";
import { Playfair, Poppins } from "next/font/google";
import { BarraAnuncio } from "@/components/BarraAnuncio";
import { Encabezado } from "@/components/Encabezado";
import { PiePagina } from "@/components/PiePagina";
import { IconoWhatsApp } from "@/components/iconos";
import { enlaceWhatsApp, tienda } from "@/lib/data";
import "./globals.css";

const playfair = Playfair({ variable: "--font-playfair", subsets: ["latin"] });
const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
});

export const metadata: Metadata = {
  title: { default: `Catálogo — ${tienda.nombre}`, template: `%s — ${tienda.nombre}` },
  description: tienda.descripcion,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es-CO" className={`${playfair.variable} ${poppins.variable}`}>
      <head>
        {/* eslint-disable-next-line @next/next/no-page-custom-font, @next/next/google-font-display -- fuente de iconos */}
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200&display=block"
        />
      </head>
      <body className="min-h-screen flex flex-col">
        <BarraAnuncio texto={tienda.anuncio} />
        <Encabezado nombreTienda={tienda.nombre} />
        {children}
        <PiePagina tienda={tienda} />
        <a
          href={enlaceWhatsApp("Hola, quiero asesoría sobre un perfume.")}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Pedir por WhatsApp"
          className="fixed bottom-md right-md md:bottom-lg md:right-lg z-40 w-12 h-12 md:w-14 md:h-14 rounded-full bg-whatsapp text-on-whatsapp flex items-center justify-center shadow-md hover:opacity-90 transition-opacity duration-150"
        >
          <IconoWhatsApp className="w-6 h-6 md:w-7 md:h-7" />
        </a>
      </body>
    </html>
  );
}
