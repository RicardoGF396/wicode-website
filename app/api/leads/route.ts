import { NextResponse } from "next/server";
import { appendFile, mkdir } from "node:fs/promises";
import { enviarMeta, type EventoMeta } from "@/lib/metaCapi";
import { avisoEquipo, correoCalculadora, enviarCorreo, equipo, type ValoresCalculadora } from "@/lib/correo";

/* Leads del sitio (Diagnóstico, Centro de atención, listas de espera).
   Valida, agrega marca de tiempo y origen, y manda al destino provisional:
   - LEADS_WEBHOOK_URL (hoja de cálculo vía Apps Script, Make, CRM…) si existe.
   - En desarrollo, además escribe .leads/leads.jsonl (ignorado por git).
   Siempre deja un registro en la consola del servidor.
   Cuando Marketing defina CRM/correo, solo cambia `entregar`. */

type Lead = {
  kind: "diagnostico" | "soporte" | "waitlist" | "contacto";
  contacto?: { nombre?: string; empresa?: string; correo?: string; whatsapp?: string };
  [k: string]: unknown;
};

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function id() {
  const d = new Date();
  const ymd = d.toISOString().slice(2, 10).replace(/-/g, "");
  const rnd = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `WC-${ymd}-${rnd}`;
}

async function entregar(record: Record<string, unknown>) {
  const url = process.env.LEADS_WEBHOOK_URL;
  if (url) {
    const res = await fetch(url, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(record),
    });
    if (!res.ok) throw new Error(`webhook ${res.status}`);
    /* Apps Script responde 200 aunque rechace (llave mala, JSON roto):
       el resultado real viene en el cuerpo, { ok: false, error }. */
    const out = (await res.json().catch(() => null)) as { ok?: boolean; error?: string } | null;
    if (out?.ok === false) throw new Error(`webhook rechazó: ${out.error ?? "?"}`);
    return "webhook";
  }
  if (process.env.NODE_ENV !== "production") {
    await mkdir(".leads", { recursive: true });
    await appendFile(".leads/leads.jsonl", JSON.stringify(record) + "\n");
    return "archivo";
  }
  return "consola";
}

/* Qué conversión de Meta (API de conversiones) corresponde a cada lead.
   El event_id es el mismo que mandó el navegador al Pixel: Meta deduplica. */
function eventoMeta(body: Lead): EventoMeta | null {
  if (body.kind === "diagnostico" || body.kind === "contacto") return "Lead";
  if (body.kind === "waitlist") return body.list === "calculadora" ? "Lead" : "CompleteRegistration";
  return null;
}

async function conversionMeta(req: Request, body: Lead) {
  const evento = eventoMeta(body);
  if (!evento) return "meta:no-aplica";
  const attr = (body.attribution ?? {}) as { fbclid?: string; first_seen?: string };
  const origen = req.headers.get("origin") ?? "";
  return enviarMeta(req, {
    evento,
    eventId: typeof body.event_id === "string" ? body.event_id.slice(0, 80) : undefined,
    consent: body.consent,
    url: typeof body.page === "string" ? `${origen}${body.page}` : undefined,
    correo: body.contacto?.correo,
    telefono: body.contacto?.whatsapp,
    nombre: body.contacto?.nombre,
    fbclid: attr.fbclid,
    primeraVisita: attr.first_seen,
    custom: body.kind === "waitlist" ? { list: body.list } : { kind: body.kind },
  });
}

/* Correo automático según el lead. Hoy: el resultado de la calculadora
   ("Recibe tu resultado por correo"). Si falla, el formulario muestra error
   para que la persona lo intente de nuevo. */
async function correoAutomatico(body: Lead, correo: string) {
  if (body.kind === "waitlist" && body.list === "calculadora") {
    const c = correoCalculadora((body.calculadora ?? {}) as ValoresCalculadora);
    return enviarCorreo({ para: correo, ...c, categoria: "calculadora" });
  }
  return "correo:no-aplica";
}

/* Cada cliente que pregunta (diagnóstico, contacto, Centro de atención) llega
   por correo al equipo (CORREO_EQUIPO); al responder, contestan al cliente.
   Si este aviso falla, el lead ya quedó guardado: no se marca error. */
async function avisarEquipo(record: { id: string; kind: string } & Lead, correo: string) {
  if (!["diagnostico", "contacto", "soporte"].includes(record.kind)) return "aviso:no-aplica";
  try {
    const a = avisoEquipo(record);
    return (await enviarCorreo({ para: equipo(), ...a, categoria: `aviso-${record.kind}`, responderA: [correo] })).replace("correo", "aviso");
  } catch (e) {
    console.error("[lead] aviso al equipo falló", e);
    return "aviso:error";
  }
}

export async function POST(req: Request) {
  let body: Lead;
  try {
    body = (await req.json()) as Lead;
  } catch {
    return NextResponse.json({ ok: false, error: "json" }, { status: 400 });
  }
  if (!body || !["diagnostico", "soporte", "waitlist", "contacto"].includes(body.kind)) {
    return NextResponse.json({ ok: false, error: "kind" }, { status: 400 });
  }
  const correo = body.contacto?.correo?.trim();
  if (!correo || !EMAIL.test(correo)) {
    return NextResponse.json({ ok: false, error: "correo" }, { status: 400 });
  }
  /* honeypot: los bots llenan "sitio_web" */
  if (typeof body.sitio_web === "string" && body.sitio_web) {
    return NextResponse.json({ ok: true, id: id() });
  }

  const record = {
    id: id(),
    ts: new Date().toISOString(),
    ua: req.headers.get("user-agent")?.slice(0, 200) ?? "",
    ...body,
  };

  try {
    const via = await entregar(record);
    const meta = await conversionMeta(req, body);
    const mail = await correoAutomatico(body, correo);
    const aviso = await avisarEquipo(record, correo);
    console.log(`[lead] ${record.id} ${record.kind} ${correo} → ${via} · ${meta} · ${mail} · ${aviso}`);
    return NextResponse.json({ ok: true, id: record.id });
  } catch (e) {
    console.error("[lead] error", e);
    return NextResponse.json({ ok: false, error: "entrega" }, { status: 502 });
  }
}
