import { neon } from "@neondatabase/serverless";

if (!process.env.DATABASE_URL) {
  throw new Error("Falta DATABASE_URL en .env (o en las variables de entorno de Vercel)");
}

/** Cliente SQL de Neon. Úsalo como: await sql`SELECT * FROM perfumes WHERE slug = ${slug}` */
export const sql = neon(process.env.DATABASE_URL);
