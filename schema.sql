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

-- Pedidos del embudo enviados a Tap Tag (ver pedidos.js). Uno por compra: el stand,
-- el segundo stand y los stickers van en un solo pedido, con un solo envío.
CREATE TABLE IF NOT EXISTS pedidos (
  order_id        TEXT PRIMARY KEY,          -- número de pedido de HighLevel; Tap Tag lo usa para no duplicar
  email           TEXT,                      -- para los correos de envío y entrega
  negocio         TEXT,
  place_id        TEXT NOT NULL,             -- el enlace de reseña sale de aquí
  etapa           TEXT NOT NULL,             -- etapa de Tap Tag: received, on_hold, in_production, shipped, ... o 'error'
  hub_order_id    TEXT,
  costo           REAL,                      -- lo que salió del depósito (productos + envío)
  prueba          INTEGER NOT NULL DEFAULT 0,
  rastreo_empresa TEXT,
  rastreo_numero  TEXT,
  rastreo_url     TEXT,
  enviado         TEXT,                      -- fecha ISO en que salió
  detalle         TEXT,                      -- el error de Tap Tag, si lo rechazó
  tracker_id      TEXT,                      -- rastreador de EasyPost (ver entregas.js)
  estado_envio    TEXT,                      -- último estado de USPS según EasyPost: in_transit, delivered, return_to_sender, ...
  entregado       TEXT,                      -- fecha ISO en que USPS lo marcó entregado; aquí empieza la garantía
  slug            TEXT,                      -- su enlace: reviewspr.com/<slug>/resena (ver cuenta.js)
  telefono        TEXT,                      -- para que HighLevel encuentre el contacto si cambió de email
  creado          TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%SZ', 'now')),
  actualizado     TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%SZ', 'now'))
);

-- Entregas de webhook ya procesadas (X-TapTag-Delivery), para ignorar repeticiones.
-- Base que ya existía antes de las cuentas: npx wrangler d1 execute reviewspr --remote --command "ALTER TABLE pedidos ADD COLUMN slug TEXT"
-- Y antes del teléfono: npx wrangler d1 execute reviewspr --remote --command "ALTER TABLE pedidos ADD COLUMN telefono TEXT"
CREATE INDEX IF NOT EXISTS pedidos_slug ON pedidos (slug);

CREATE TABLE IF NOT EXISTS avisos_taptag (
  entrega  TEXT PRIMARY KEY,
  tipo     TEXT NOT NULL,
  order_id TEXT NOT NULL,
  recibido TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%SZ', 'now'))
);
