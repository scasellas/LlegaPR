# HighLevel para el panel (investigación, 2026-12-11)

El panel es la puerta de entrada (`entrar.js`) a la sub-cuenta de HighLevel de cada suscriptor. Estas son las piezas de HighLevel que ese plan necesita, con lo que dicen las páginas de HighLevel.

## Plan y marca

| Qué | Dato | Fuente |
|---|---|---|
| Starter, $97/mes | 3 sub-cuentas. Sirve para probar, no para vender el panel. | gohighlevel.com/pricing |
| Unlimited, $297/mes | Sub-cuentas sin límite. Permite poner nuestra marca en la app web (logo y dominio propio, p. ej. `app.reviewspr.com`). | gohighlevel.com/pricing |
| Founder/Pro, $497/mes | Añade SaaS Mode: cobrar a cada cliente desde HighLevel y revender el uso con margen. | gohighlevel.com/pricing |
| App móvil con nuestra marca | Cuesta aparte (~$497/mes). Sin ella, los dueños usan la app gratis **LeadConnector** con el mismo usuario y contraseña. | gohighlevel.com/pricing |
| Reputación (reseñas) | Viene incluida desde el plan de $97. | gohighlevel.com/pricing |

**Decisión que falta:** Unlimited ($297) es el mínimo para `app.reviewspr.com`. SaaS Mode ($497) solo hace falta si queremos que HighLevel cobre los $29 y revenda la IA; si los $29 se cobran con nuestro propio formulario, basta Unlimited.

## Reviews AI (respuestas sugeridas)

- Tres modos: **Off**, **Suggestive** y **Auto Responses**. Se cambia por sub-cuenta (Reputation → Settings → Reviews AI) o en grupo desde la agencia (AI Suite → AI Setup).
- **Suggestive**: hasta 4 sugerencias gratis por reseña. Se cobra solo cuando se *envía* una respuesta hecha con la sugerencia (cuentas de pago por uso). Si el dueño la reescribe bastante, cuenta como respuesta manual y no se cobra.
- **Auto Responses**: se cobra cada respuesta enviada. Se puede ajustar por estrellas, por fuente (Google, Facebook), con tiempo de espera y firma.
- Se puede apagar del todo por sub-cuenta: Sub-Accounts → Features & Limits → Reviews AI.
- Reventa: solo con SaaS Mode (toggle "Reviews AI Re-Sell Settings" y margen).

**Recomendación:** Suggestive por defecto. Si algún día se usa Auto, solo para 4–5 estrellas; las de 1–3 las contesta el dueño. Que la máquina responda sola a una queja sale caro en confianza.

Fuente: help.gohighlevel.com, artículo 155000001074.

## Qué ve el dueño (permisos)

- Cada usuario de la sub-cuenta es **Admin** o **User**. Con **User** se prende o apaga cada módulo: Reputation, Conversations, Contacts, Payments, Automation, etc.
- Para el panel: rol **User** con **Reputation** (y Dashboard si hace falta). Lo demás apagado. Los flujos que construimos siguen corriendo aunque el dueño no los vea.
- No hay permisos en lote. Se arma un usuario modelo y se usa **Copy Permissions** para cada nuevo.

Fuente: help.gohighlevel.com, artículo 155000002544.

## Reglas nuestras dentro de HighLevel

- **Sin filtrar reseñas.** Circulan snapshots que mandan las de 4–5 estrellas a Google y desvían las malas. No importarlos ni armar ese flujo. HighLevel mismo rechazó en su tablero de ideas "interceptar malas reseñas" porque Google lo prohíbe.
- Las solicitudes de reseña van a todos los clientes, por email por defecto, con un recordatorio como máximo. Por SMS solo si hubo consentimiento (y necesita registro A2P).
- El panel no se menciona en la portada hasta que funcione con datos reales.

## Sin confirmar todavía

- Qué sitios de reseñas cubre la Reputación además de Google y Facebook.
- Si la interfaz se puede poner en español para el dueño.
- Usar un snapshot propio (sub-cuenta plantilla) para crear cada cuenta nueva ya configurada.
- Costo exacto por respuesta de Reviews AI en nuestra cuenta (terceros dicen $0.01; verlo en la facturación de la agencia).
