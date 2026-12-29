"use client";

import { useState, type FormEvent } from "react";
import { ArrowIcon, AvisoPrivacidad, btnPrimary, field } from "./ui";
import { consentimiento, getAttribution, nuevoEventId, track } from "@/lib/tracking";

/* Formularios cortos del sitio. Envían a /api/leads (destino provisional:
   webhook o archivo local; ver app/api/leads/route.ts) con el origen del
   visitante (UTM, gclid, fbclid). */

type State = "idle" | "sending" | "done" | "error";

async function enviarLead(payload: Record<string, unknown>) {
  const res = await fetch("/api/leads", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({
      ...payload,
      attribution: getAttribution(),
      consent: consentimiento(),
      page: window.location.pathname,
    }),
  });
  if (!res.ok) throw new Error(String(res.status));
  return (await res.json()) as { id?: string };
}

/* Contacto corto (nombre, empresa, qué te quita el sueño, teléfono) */
export function ContactForm() {
  const [state, setState] = useState<State>("idle");

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    setState("sending");
    try {
      await enviarLead({
        kind: "contacto",
        contacto: { nombre: fd.get("nombre"), empresa: fd.get("empresa"), whatsapp: fd.get("telefono"), correo: fd.get("correo") },
        caos: fd.get("caos"),
      });
      setState("done");
    } catch {
      setState("error");
    }
  };

  if (state === "done") {
    return (
      <div className="rounded-[24px] border border-accent/30 bg-accent/[0.07] p-6 sm:p-8">
        <p className="text-sm font-medium text-accent">recibido</p>
        <p className="font-display mt-3 text-2xl font-medium tracking-tight">
          Gracias. Te buscamos para agendar tu cita 1.
        </p>
        <p className="mt-2 text-sm text-white/55">Si prefieres, escríbenos por WhatsApp y lo vemos hoy mismo.</p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-3 sm:grid-cols-2">
      <input className={field} name="nombre" placeholder="Tu nombre" autoComplete="name" required />
      <input className={field} name="empresa" placeholder="Tu empresa" autoComplete="organization" required />
      <textarea
        className={`${field} min-h-[120px] resize-y sm:col-span-2`}
        name="caos"
        placeholder="¿Qué te quita el sueño? (inventario, cotizaciones, pedidos, reportes…)"
        required
      />
      <input className={field} name="correo" type="email" placeholder="tu@correo.com" autoComplete="email" required />
      <input className={field} name="telefono" type="tel" placeholder="Teléfono" autoComplete="tel" required />
      <button type="submit" disabled={state === "sending"} className={`${btnPrimary} disabled:opacity-70`}>
        {state === "sending" ? "Enviando…" : "Agendar mi cita 1"}
        <ArrowIcon className="size-4 transition-transform group-hover:translate-x-0.5" />
      </button>
      {state === "error" && (
        <p role="alert" className="text-sm text-red-200 sm:col-span-2">
          No se pudo enviar. Intenta de nuevo o escríbenos por WhatsApp.
        </p>
      )}
      <AvisoPrivacidad className="sm:col-span-2" />
    </form>
  );
}

/* Lista de espera / suscripción (membresía y comunidad wicoders) */
export function WaitlistForm({
  cta = "Apuntarme",
  withName = true,
  doneTitle = "Listo, ya estás en la lista.",
  list = "wicoders",
}: {
  cta?: string;
  withName?: boolean;
  doneTitle?: string;
  /** qué lista: "wicoders" (Lab) o "membresia" */
  list?: "wicoders" | "membresia";
}) {
  const [state, setState] = useState<State>("idle");

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    setState("sending");
    const eventId = nuevoEventId();
    try {
      await enviarLead({
        kind: "waitlist",
        list,
        event_id: eventId,
        contacto: { nombre: fd.get("nombre") ?? "", correo: fd.get("correo") },
      });
      track("sign_up", { list, page: window.location.pathname, event_id: eventId });
      setState("done");
    } catch {
      setState("error");
    }
  };

  if (state === "done") {
    return (
      <div className="rounded-2xl border border-accent/30 bg-accent/[0.07] px-5 py-4">
        <p className="font-medium">{doneTitle}</p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
      {withName && (
        <input className={field} name="nombre" placeholder="Tu nombre" autoComplete="name" required />
      )}
      <input
        className={`${field} sm:flex-1`}
        name="correo"
        type="email"
        placeholder="tu@correo.com"
        autoComplete="email"
        required
      />
      <button type="submit" disabled={state === "sending"} className={`${btnPrimary} shrink-0 disabled:opacity-70`}>
        {state === "sending" ? "…" : cta}
      </button>
      {state === "error" && (
        <p role="alert" className="w-full text-sm text-red-200">
          No se pudo guardar tu correo. Intenta de nuevo.
        </p>
      )}
      <AvisoPrivacidad className="w-full" />
    </form>
  );
}
