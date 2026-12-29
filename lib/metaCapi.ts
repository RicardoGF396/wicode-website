import { createHash } from "node:crypto";

/* API de conversiones de Meta (servidor). Complementa al Pixel para no
   perder citas y leads por bloqueadores o por iOS. Se activa con:
     META_PIXEL_ID       ID del Pixel / dataset (lo da Marketing)
     META_CAPI_TOKEN     token de acceso de la API de conversiones
     META_TEST_EVENT_CODE  opcional: código de prueba del Administrador de eventos
     META_GRAPH_VERSION    opcional: versión de la Graph API (por defecto v23.0)
   Sin PIXEL_ID o TOKEN no hace nada. Solo manda eventos de visitantes que
   aceptaron la medición en el banner de cookies (consent === "all").
   Correo, teléfono y nombre se mandan cifrados (SHA-256), como pide Meta. */

export type EventoMeta = "Lead" | "Schedule" | "CompleteRegistration" | "Contact";

type Datos = {
  evento: EventoMeta;
  eventId?: string;
  consent?: unknown;
  url?: string;
  correo?: string;
  telefono?: string;
  nombre?: string;
  /** fbclid de la primera visita, por si no hay cookie _fbc */
  fbclid?: string;
  primeraVisita?: string;
  custom?: Record<string, unknown>;
};

const sha = (v: string) => createHash("sha256").update(v.trim().toLowerCase()).digest("hex");

function cookie(req: Request, name: string) {
  const raw = req.headers.get("cookie") ?? "";
  const m = raw.match(new RegExp(`(?:^|;\\s*)${name}=([^;]+)`));
  return m ? decodeURIComponent(m[1]) : undefined;
}

/* Teléfono a formato internacional sin signos (México: 52 + 10 dígitos). */
function telefonoE164(t: string) {
  const d = t.replace(/\D/g, "");
  if (d.length === 10) return `52${d}`;
  return d;
}

export async function enviarMeta(req: Request, d: Datos): Promise<string> {
  const pixel = process.env.META_PIXEL_ID;
  const token = process.env.META_CAPI_TOKEN;
  if (!pixel || !token) return "meta:sin-config";
  if (d.consent !== "all") return "meta:sin-consentimiento";

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || req.headers.get("x-real-ip") || undefined;
  const fbp = cookie(req, "_fbp");
  let fbc = cookie(req, "_fbc");
  if (!fbc && d.fbclid) {
    const t = d.primeraVisita ? Date.parse(d.primeraVisita) : Date.now();
    fbc = `fb.1.${Number.isFinite(t) ? t : Date.now()}.${d.fbclid}`;
  }

  const user_data: Record<string, unknown> = {
    client_user_agent: req.headers.get("user-agent") ?? undefined,
    client_ip_address: ip,
    fbp,
    fbc,
  };
  if (d.correo) user_data.em = [sha(d.correo)];
  if (d.telefono) user_data.ph = [sha(telefonoE164(d.telefono))];
  if (d.nombre) user_data.fn = [sha(d.nombre.split(/\s+/)[0] ?? d.nombre)];

  const body: Record<string, unknown> = {
    data: [
      {
        event_name: d.evento,
        event_time: Math.floor(Date.now() / 1000),
        event_id: d.eventId,
        action_source: "website",
        event_source_url: d.url,
        user_data,
        custom_data: d.custom,
      },
    ],
  };
  if (process.env.META_TEST_EVENT_CODE) body.test_event_code = process.env.META_TEST_EVENT_CODE;

  const version = process.env.META_GRAPH_VERSION ?? "v23.0";
  try {
    const res = await fetch(`https://graph.facebook.com/${version}/${pixel}/events?access_token=${encodeURIComponent(token)}`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(body),
    });
    if (!res.ok) {
      console.error("[meta] error", res.status, (await res.text()).slice(0, 300));
      return `meta:error-${res.status}`;
    }
    return "meta:ok";
  } catch (e) {
    console.error("[meta] error", e);
    return "meta:error";
  }
}
