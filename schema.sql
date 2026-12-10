-- LlegaPR: tablas de Cloudflare D1.
-- Un enlace es llegapr.com/<business>[/<use>]. El uso vacío ('') es llegapr.com/<business>.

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
