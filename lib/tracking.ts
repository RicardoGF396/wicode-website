/* Origen del lead: UTM, gclid, fbclid… se capturan en la primera página que
   abre el visitante y viajan con cada formulario (auditoría, punto 4).
   Se guardan en sessionStorage: duran la visita, no persiguen a nadie. */

export const ATTR_KEYS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_term",
  "utm_content",
  "gclid",
  "gbraid",
  "wbraid",
  "fbclid",
  "li_fat_id",
  "msclkid",
] as const;

export type Attribution = Partial<Record<(typeof ATTR_KEYS)[number], string>> & {
  landing?: string;
  referrer?: string;
  first_seen?: string;
};

const KEY = "wicode_attr";

export function captureAttribution(): Attribution {
  if (typeof window === "undefined") return {};
  let stored: Attribution = {};
  try {
    stored = JSON.parse(window.sessionStorage.getItem(KEY) ?? "{}") as Attribution;
  } catch {
    stored = {};
  }
  const params = new URLSearchParams(window.location.search);
  const next: Attribution = { ...stored };
  for (const k of ATTR_KEYS) {
    const v = params.get(k);
    if (v && !next[k]) next[k] = v.slice(0, 200);
  }
  if (!next.landing) next.landing = window.location.pathname + window.location.search;
  if (!next.referrer && document.referrer) next.referrer = document.referrer.slice(0, 300);
  if (!next.first_seen) next.first_seen = new Date().toISOString();
  try {
    window.sessionStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    /* modo privado sin storage: seguimos sin guardar */
  }
  return next;
}

export function getAttribution(): Attribution {
  if (typeof window === "undefined") return {};
  try {
    return JSON.parse(window.sessionStorage.getItem(KEY) ?? "{}") as Attribution;
  } catch {
    return {};
  }
}

/* GTM / GA4: empuja un evento al dataLayer si existe. */
export function track(event: string, data: Record<string, unknown> = {}) {
  if (typeof window === "undefined") return;
  const w = window as unknown as { dataLayer?: Record<string, unknown>[] };
  w.dataLayer = w.dataLayer ?? [];
  w.dataLayer.push({ event, ...data });
}

/* Cal.com: el origen del visitante viaja con la cita. Los utm_* los guarda
   Cal.com en el seguimiento de la reserva; gclid/fbclid van como metadata.
   Así la hoja de leads (vía webhook de Cal.com) sabe qué anuncio trajo cada cita. */
export function calConfig(): string {
  const a = getAttribution();
  const cfg: Record<string, string> = { theme: "dark" };
  for (const k of ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content"] as const) {
    if (a[k]) cfg[k] = a[k]!;
  }
  for (const k of ["gclid", "fbclid"] as const) {
    if (a[k]) cfg[`metadata[${k}]`] = a[k]!;
  }
  return JSON.stringify(cfg);
}

/* ---- API de conversiones de Meta: deduplicación con el Pixel ----
   El mismo event_id viaja al dataLayer (GTM lo pasa al Pixel como eventID)
   y al servidor (/api/leads, /api/conversion), que lo manda a Meta. Así Meta
   cuenta una sola conversión aunque llegue por los dos lados. */
export function nuevoEventId(): string {
  try {
    return crypto.randomUUID();
  } catch {
    return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
  }
}

/* "all" si el visitante aceptó cookies de medición en el banner. */
export function consentimiento(): string | null {
  if (typeof window === "undefined") return null;
  try {
    return window.localStorage.getItem("wicode_consent");
  } catch {
    return null;
  }
}

/* Contacto del diagnóstico, para que la cita (Schedule) llegue a Meta con
   correo y teléfono (se cifran en el servidor). Dura la visita. */
type ContactoBasico = { correo?: string; whatsapp?: string; nombre?: string };
const CONTACTO_KEY = "wicode_contacto";

export function guardarContacto(c: ContactoBasico) {
  try {
    window.sessionStorage.setItem(CONTACTO_KEY, JSON.stringify(c));
  } catch {
    /* sin storage */
  }
}

export function leerContacto(): ContactoBasico {
  if (typeof window === "undefined") return {};
  try {
    return JSON.parse(window.sessionStorage.getItem(CONTACTO_KEY) ?? "{}") as ContactoBasico;
  } catch {
    return {};
  }
}
