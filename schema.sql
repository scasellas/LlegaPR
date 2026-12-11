-- ReviewsPR: tablas de Cloudflare D1.
-- Un enlace es reviewspr.com/<business>[/<use>]. El uso vacío ('') es reviewspr.com/<business>.

CREATE TABLE IF NOT EXISTS links (
  business     TEXT NOT NULL,              -- nombre corto del negocio: 'cafe'
  use          TEXT NOT NULL DEFAULT '',   -- 'resena', 'mapa', 'wa', 'bb1', ...
  destination  TEXT NOT NULL,              -- adónde va el visitante
  utm_source   TEXT,                       -- etiquetas de campaña (opcionales)
  utm_medium   TEXT,
  utm_campaign TEXT,
  expires_at   TEXT,                       -- fecha ISO en UTC; NULL = no vence
  fallback     TEXT,                       -- adónde va un enlace vencido; NULL = página principal
  created_at   TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%SZ', 'now')),
  PRIMARY KEY (business, use)
);

-- Privacidad: una visita guarda solo enlace, hora, ciudad, dispositivo y
-- si fue escaneada o escrita. Sin direcciones IP, sin nombres.
CREATE TABLE IF NOT EXISTS visits (
  id       INTEGER PRIMARY KEY AUTOINCREMENT,
  business TEXT NOT NULL,
  use      TEXT NOT NULL DEFAULT '',
  ts       TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%SZ', 'now')),  -- UTC
  city     TEXT,
  device   TEXT NOT NULL,                  -- 'iphone', 'android', 'computadora', 'otro'
  via      TEXT NOT NULL CHECK (via IN ('qr', 'nfc', 'escrito'))  -- escaneado, tocado (chip NFC) o escrito
);

CREATE INDEX IF NOT EXISTS visits_link_ts ON visits (business, use, ts);

-- Conteo de reseñas: el total que Google muestra de cada negocio, anotado por el
-- trabajo programado (ver resenasGoogle.js). Google no dice de qué toque vino cada
-- reseña: medimos el total de nuevas desde que llegó el stand, no las "del stand".
CREATE TABLE IF NOT EXISTS places (
  business TEXT PRIMARY KEY,               -- el mismo nombre corto de links: 'cafe'
  place_id TEXT NOT NULL,                  -- Place ID de Google: 'ChIJ...'
  desde    TEXT                            -- fecha (UTC) en que llegó el stand; NULL = aún no llega
);

CREATE TABLE IF NOT EXISTS review_counts (
  business TEXT NOT NULL,
  ts       TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%SZ', 'now')),  -- UTC
  total    INTEGER NOT NULL,               -- userRatingCount
  rating   REAL                            -- promedio de estrellas
);

CREATE INDEX IF NOT EXISTS review_counts_business_ts ON review_counts (business, ts);
