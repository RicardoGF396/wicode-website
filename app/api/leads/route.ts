import { NextResponse } from "next/server";
import { appendFile, mkdir } from "node:fs/promises";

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
    return "webhook";
  }
  if (process.env.NODE_ENV !== "production") {
    await mkdir(".leads", { recursive: true });
    await appendFile(".leads/leads.jsonl", JSON.stringify(record) + "\n");
    return "archivo";
  }
  return "consola";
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
    console.log(`[lead] ${record.id} ${record.kind} ${correo} → ${via}`);
    return NextResponse.json({ ok: true, id: record.id });
  } catch (e) {
    console.error("[lead] error", e);
    return NextResponse.json({ ok: false, error: "entrega" }, { status: 502 });
  }
}
