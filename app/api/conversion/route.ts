import { NextResponse } from "next/server";
import { enviarMeta } from "@/lib/metaCapi";

/* Conversiones que no pasan por /api/leads. Hoy: la cita confirmada en
   Cal.com (Schedule), que se dispara desde /gracias?cita=1. */

type Body = {
  evento?: string;
  event_id?: string;
  consent?: unknown;
  url?: string;
  contacto?: { correo?: string; whatsapp?: string; nombre?: string };
};

export async function POST(req: Request) {
  let body: Body;
  try {
    body = (await req.json()) as Body;
  } catch {
    return NextResponse.json({ ok: false, error: "json" }, { status: 400 });
  }
  if (body.evento !== "Schedule") {
    return NextResponse.json({ ok: false, error: "evento" }, { status: 400 });
  }
  const via = await enviarMeta(req, {
    evento: "Schedule",
    eventId: typeof body.event_id === "string" ? body.event_id.slice(0, 80) : undefined,
    consent: body.consent,
    url: typeof body.url === "string" ? body.url.slice(0, 500) : undefined,
    correo: body.contacto?.correo,
    telefono: body.contacto?.whatsapp,
    nombre: body.contacto?.nombre,
  });
  console.log(`[conversion] Schedule → ${via}`);
  return NextResponse.json({ ok: true });
}
