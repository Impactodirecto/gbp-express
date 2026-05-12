-- Tabla de ubicaciones (locations)
CREATE TABLE IF NOT EXISTS locations (
  id TEXT PRIMARY KEY,                 -- UUID único para cada ubicación
  slug TEXT NOT NULL UNIQUE,           -- Identificador amigable para URLs
  name TEXT NOT NULL,                  -- Nombre de la ubicación
  address TEXT,                        -- Dirección física
  phone TEXT,                          -- Número de teléfono
  website TEXT,                        -- Sitio web
  place_id TEXT,                       -- Google Place ID
  gbp_location_id TEXT,                -- GBP Location resource name
  created_at TEXT NOT NULL,            -- Fecha de creación (ISO 8601 UTC)
  updated_at TEXT NOT NULL             -- Fecha de última actualización (ISO 8601 UTC)
);

-- Tabla de capturas (captures)
CREATE TABLE IF NOT EXISTS captures (
  id TEXT PRIMARY KEY,                 -- UUID único para cada captura
  location_id TEXT NOT NULL,           -- Referencia a la ubicación
  source TEXT NOT NULL,                -- Fuente de datos: "GBP_API" o "PLACES"
  collected_at TEXT NOT NULL,          -- Fecha de captura (ISO 8601 UTC)
  reviews_sampled INTEGER NOT NULL DEFAULT 0, -- 1 si es una muestra, 0 si es completo
  rating_avg REAL,                     -- Puntuación promedio
  user_ratings_total INTEGER,          -- Total de reseñas
  FOREIGN KEY(location_id) REFERENCES locations(id)
);

-- Tabla de reseñas (reviews)
CREATE TABLE IF NOT EXISTS reviews (
  id TEXT PRIMARY KEY,                 -- ID único de la reseña
  capture_id TEXT NOT NULL,            -- Referencia a la captura
  rating INTEGER NOT NULL,             -- Puntuación (1-5)
  text TEXT,                           -- Texto de la reseña
  language TEXT,                       -- Idioma de la reseña
  create_time TEXT,                    -- Fecha de creación (ISO 8601 UTC)
  author_masked TEXT,                  -- Autor con máscara de privacidad
  owner_reply_text TEXT,               -- Respuesta del propietario
  owner_reply_time TEXT,               -- Fecha de respuesta (ISO 8601 UTC)
  FOREIGN KEY(capture_id) REFERENCES captures(id)
);

-- Tabla de manifiestos (manifests)
CREATE TABLE IF NOT EXISTS manifests (
  id TEXT PRIMARY KEY,                 -- UUID único para el manifiesto
  location_id TEXT NOT NULL,           -- Referencia a la ubicación
  snapshot_date TEXT NOT NULL,         -- Fecha del snapshot (YYYY-MM-DD)
  path TEXT NOT NULL,                  -- Ruta relativa al archivo cifrado
  sha256 TEXT NOT NULL,                -- Hash SHA256 del archivo original
  count INTEGER NOT NULL,              -- Número de reseñas en el snapshot
  schema_version INTEGER NOT NULL DEFAULT 1, -- Versión del esquema
  source TEXT NOT NULL,               -- Fuente: "GBP_API" o "PLACES"
  created_at TEXT NOT NULL,            -- Fecha de creación (ISO 8601 UTC)
  FOREIGN KEY(location_id) REFERENCES locations(id)
);

-- Tabla de auditorías (audits)
CREATE TABLE IF NOT EXISTS audits (
  id TEXT PRIMARY KEY,                 -- UUID único para la auditoría
  location_id TEXT NOT NULL,           -- Referencia a la ubicación
  auditor TEXT NOT NULL,               -- Nombre del auditor
  audited_at TEXT NOT NULL,            -- Fecha de auditoría (ISO 8601 UTC)
  payload_json TEXT NOT NULL,          -- Datos de auditoría en formato JSON
  FOREIGN KEY(location_id) REFERENCES locations(id)
);

-- Índices para mejorar rendimiento
CREATE INDEX IF NOT EXISTS idx_locations_slug ON locations(slug);
CREATE INDEX IF NOT EXISTS idx_captures_location ON captures(location_id, collected_at DESC);
CREATE INDEX IF NOT EXISTS idx_reviews_capture ON reviews(capture_id);
CREATE INDEX IF NOT EXISTS idx_manifests_location ON manifests(location_id, snapshot_date DESC);
CREATE INDEX IF NOT EXISTS idx_audits_location ON audits(location_id, audited_at DESC);

-- Trigger para actualizar updated_at automáticamente
CREATE TRIGGER IF NOT EXISTS update_locations_updated_at 
AFTER UPDATE ON locations
FOR EACH ROW
BEGIN
  UPDATE locations SET updated_at = datetime('now') WHERE id = NEW.id;
END;