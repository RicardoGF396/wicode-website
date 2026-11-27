/* Configuración central del sitio.
   Los valores marcados como PENDIENTE se confirman con Marketing/Operaciones. */

export const site = {
  name: "wicode",
  tagline: "Del caos al sistema",
  signature: "Let's do it better",

  /* WhatsApp directo (solo dígitos, con lada país 52). */
  whatsapp: "524771298863",
  /* Cómo se muestra el WhatsApp. */
  whatsappDisplay: "+52 477 129 8863",

  /* Teléfono de oficina (si lo hay). Vacío = no se muestra teléfono aparte. */
  phone: "",

  /* Dirección de oficina: completa (para Maps) y corta (para mostrar). */
  address: "Blvd. Campestre #225, Bosques del Refugio, 37156 León de los Aldama, Gto",
  addressShort: "Blvd. Campestre #225, León, Gto.",

  /* Cal.com para agendar: "usuario/evento" (lo que va después de cal.com/).
     Ej: "wicode/llamada". PENDIENTE. */
  calLink: "",

  /* Enlace de respaldo si aún no hay Cal.com. */
  agendaUrl: "#agenda",

  /* PENDIENTE: enlaces oficiales de redes. */
  social: {
    instagram: "#",
    facebook: "#",
    linkedin: "#",
  },
} as const;

const whatsapp: string = site.whatsapp;
const phone: string = site.phone;

export const whatsappHref = whatsapp
  ? `https://wa.me/${whatsapp}`
  : site.agendaUrl;

export const phoneHref = phone
  ? `tel:${phone.replace(/[^\d+]/g, "")}`
  : undefined;

export const mapsHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  site.address,
)}`;
