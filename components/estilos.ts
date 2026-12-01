export const CATEGORIAS = [
  { valor: "", texto: "Todos" },
  { valor: "masculino", texto: "Masculino" },
  { valor: "femenino", texto: "Femenino" },
  { valor: "unisex", texto: "Unisex" },
  { valor: "regalo", texto: "Para regalar" },
  { valor: "ofertas", texto: "Ofertas" },
];

const chipBase =
  "shrink-0 inline-flex items-center justify-center gap-xs px-md py-sm rounded-full border font-body text-body-sm whitespace-nowrap transition-colors duration-150 ease-out";
export const chipInactivo = `${chipBase} bg-surface text-on-surface border-outline-variant hover:border-primary`;
export const chipActivo = `${chipBase} bg-primary text-on-primary border-primary`;

export const botonPrimario =
  "inline-flex items-center justify-center bg-primary text-on-primary px-xl py-md border border-primary uppercase font-label text-label-lg hover:bg-on-surface transition-colors duration-150";
export const botonSecundario =
  "inline-flex items-center justify-center bg-surface text-primary px-xl py-md border border-primary uppercase font-label text-label-lg hover:bg-primary hover:text-on-primary transition-colors duration-150";
