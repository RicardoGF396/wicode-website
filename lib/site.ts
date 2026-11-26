/* Configuración central del sitio.
   Los valores marcados como PENDIENTE se confirman con Marketing/Operaciones
   (ver "Preguntas abiertas" del brief). */

export const site = {
  name: "wicode",
  tagline: "Del caos al sistema",
  signature: "Let's do it better",

  /* PENDIENTE: número de WhatsApp Business central (solo dígitos, con lada país). */
  whatsapp: "",

  /* PENDIENTE: herramienta de agenda para la cita 1. Mientras, ancla al bloque de contacto. */
  agendaUrl: "#agenda",

  /* PENDIENTE: enlaces oficiales de redes. */
  social: {
    instagram: "#",
    facebook: "#",
    linkedin: "#",
  },

  /* PENDIENTE: dirección de oficina (sin mapa). */
  address: "Oficina · dirección por confirmar",
} as const;

export const whatsappHref = site.whatsapp
  ? `https://wa.me/${site.whatsapp}`
  : site.agendaUrl;
