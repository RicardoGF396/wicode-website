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

  /* Cal.com para agendar la Cita 1 · Diagnóstico sin costo: "usuario/evento"
     (lo que va después de cal.com/). Las citas 2 y 3 son eventos ocultos que
     el equipo manda por enlace; no van en el sitio. */
  calLink: "wicode/diagnostico",

  /* A dónde llevan todos los CTAs de agenda ("Agenda tu cita", "Haz tu
     diagnóstico", "Cuéntanos tu caso"…): el Diagnóstico por pasos. */
  agendaUrl: "/diagnostico",

  /* PENDIENTE: enlaces oficiales de redes. */
  social: {
    instagram: "#",
    facebook: "#",
    linkedin: "#",
  },
} as const;

/* Horario y tiempos de respuesta del Centro de atención.
   PENDIENTE de Marketing (30 dic). Mientras sea null, el bloque no se
   muestra. Borrador interno para cuando confirmen:
     horario: "lunes a viernes · 9:00 a 18:00"
     tiempos: error que detiene la operación · respuesta en 2 h /
              error sin paro · 1 día hábil / cambio · cotización en
              3 días hábiles / duda · mismo día */
export const atencion: { horario: string; tiempos: string[] } | null = null;

/* URL pública (canonical, sitemap, Open Graph). */
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://wicode.com.mx").replace(/\/$/, "");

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
