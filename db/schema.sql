CREATE TABLE IF NOT EXISTS perfumes (
  slug          TEXT PRIMARY KEY,
  marca         TEXT NOT NULL,
  nombre        TEXT NOT NULL,
  genero        TEXT NOT NULL CHECK (genero IN ('masculino','femenino','unisex')),
  para_regalar  BOOLEAN NOT NULL DEFAULT FALSE,
  popularidad   INTEGER NOT NULL,
  nuevo         BOOLEAN NOT NULL DEFAULT FALSE,
  etiquetas     TEXT[] NOT NULL DEFAULT '{}',
  descripcion   TEXT NOT NULL DEFAULT '',
  nota_salida   TEXT NOT NULL DEFAULT '',
  nota_corazon  TEXT NOT NULL DEFAULT '',
  nota_fondo    TEXT NOT NULL DEFAULT '',
  imagenes      TEXT[] NOT NULL DEFAULT '{}'
);

CREATE TABLE IF NOT EXISTS presentaciones (
  id             SERIAL PRIMARY KEY,
  perfume_slug   TEXT NOT NULL REFERENCES perfumes(slug) ON DELETE CASCADE ON UPDATE CASCADE,
  ml             INTEGER NOT NULL,
  precio         INTEGER NOT NULL,
  precio_oferta  INTEGER,
  UNIQUE (perfume_slug, ml)
);

CREATE INDEX IF NOT EXISTS idx_perfumes_popularidad ON perfumes (popularidad);
