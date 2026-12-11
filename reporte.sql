-- ReviewsPR: reporte mensual. Cubre el mes calendario anterior, en hora de Puerto Rico (UTC-4).
--   npm run reporte
-- Para un solo negocio, añade  AND business = 'cafe'  a cada consulta.

-- 1. Visitas por enlace
SELECT business, use, COUNT(*) AS visitas,
       SUM(via = 'qr') AS escaneadas, SUM(via = 'nfc') AS tocadas, SUM(via = 'escrito') AS escritas
FROM visits
WHERE datetime(ts, '-4 hours') >= date('now', '-4 hours', 'start of month', '-1 month')
  AND datetime(ts, '-4 hours') <  date('now', '-4 hours', 'start of month')
GROUP BY business, use
ORDER BY business, visitas DESC;

-- 2. Visitas por semana (la semana empieza el lunes)
SELECT business, date(ts, '-4 hours', '-6 days', 'weekday 1') AS semana, COUNT(*) AS visitas
FROM visits
WHERE datetime(ts, '-4 hours') >= date('now', '-4 hours', 'start of month', '-1 month')
  AND datetime(ts, '-4 hours') <  date('now', '-4 hours', 'start of month')
GROUP BY business, semana
ORDER BY business, semana;

-- 3. Ciudades principales
SELECT business, COALESCE(city, '(desconocida)') AS ciudad, COUNT(*) AS visitas
FROM visits
WHERE datetime(ts, '-4 hours') >= date('now', '-4 hours', 'start of month', '-1 month')
  AND datetime(ts, '-4 hours') <  date('now', '-4 hours', 'start of month')
GROUP BY business, ciudad
ORDER BY business, visitas DESC;

-- 4. Dispositivo
SELECT business, device AS dispositivo, COUNT(*) AS visitas
FROM visits
WHERE datetime(ts, '-4 hours') >= date('now', '-4 hours', 'start of month', '-1 month')
  AND datetime(ts, '-4 hours') <  date('now', '-4 hours', 'start of month')
GROUP BY business, dispositivo
ORDER BY business, visitas DESC;
