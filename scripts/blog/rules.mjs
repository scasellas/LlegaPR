// Reglas de la casa para el blog y las redes. Las lee la revisión de posts (posts.mjs) y la de
// redes (social.mjs); el pipeline de contenido (content-pipeline/) las cita.

export const SITE = 'https://reviewspr.com';
export const BLOG = '/blog';
export const postPath = (slug) => `${BLOG}/${slug}`;

/** Secciones de la página principal a las que un post puede enlazar (/#seccion). */
export const HOME_SECTIONS = ['#recibes', '#garantia', '#reglas', '#preguntas', '#razon'];

/** Fuentes de afuera que un post puede citar. */
export const CITATION_DOMAINS = [
  'support.google.com',
  'business.google.com',
  'www.ftc.gov',
  'faq.whatsapp.com',
  'business.whatsapp.com',
  'www.facebook.com',
  'help.instagram.com',
  'estable.studio',
];

/** Google corta los títulos después de ~60 caracteres y las descripciones después de ~160. */
export const LIMITS = { title: 90, seoTitle: 60, description: 160, excerpt: 240, summary: 420, minWords: 250 };

export const SLUG = /^[a-z0-9]+(-[a-z0-9]+)*$/;
export const DATE = /^\d{4}-\d{2}-\d{2}$/;

/** Lo que el estilo de la casa nunca usa: rayas largas y palabras de folleto. */
export const BANNED = [
  /—/,
  /–/,
  /\b(potenciar|potencia tu|sin complicaciones|soluciones integrales|en la era digital|impulsa tu negocio|al siguiente nivel|de manera fácil y rápida)\b/i,
  /\b(sitio web|ordenador|vosotros)\b/i,
];

/** ReviewsPR enseña el precio solo en el checkout: ningún post ni versión de redes lleva uno. */
export const PRICE = /\$\s?\d/;

export const PREGUNTAS = 'Preguntas';
