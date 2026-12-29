"use client";

import { useState, type FormEvent } from "react";
import { BeamInput } from "./BeamField";
import { ArrowIcon, AvisoPrivacidad, btnPrimary } from "./ui";
import { consentimiento, getAttribution, nuevoEventId, track } from "@/lib/tracking";

/* /calculadora · "Recibe tu resultado por correo": el gancho de la auditoría.
   Manda el correo y los valores de la calculadora a /api/leads. */
export default function CalcEmailForm({ valores }: { valores: { preset: string; personas: number; horas: number; costo: number } }) {
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    setState("sending");
    const eventId = nuevoEventId();
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          kind: "waitlist",
          list: "calculadora",
          event_id: eventId,
          consent: consentimiento(),
          calculadora: valores,
          contacto: { correo: fd.get("correo") },
          attribution: getAttribution(),
          page: window.location.pathname,
        }),
      });
      if (!res.ok) throw new Error(String(res.status));
      track("resultado_compartido", { via: "correo", page: window.location.pathname, event_id: eventId });
      setState("done");
    } catch {
      setState("error");
    }
  };

  if (state === "done") {
    return (
      <div className="mt-8 rounded-2xl border border-accent/30 bg-accent/[0.07] px-5 py-4">
        <p className="font-medium">Listo. Te llega tu resultado por correo.</p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="mt-8 rounded-[24px] border border-white/[0.08] bg-[#121211] p-5 sm:p-6">
      <p className="font-medium">Recibe tu resultado por correo</p>
      <p className="mt-1 text-sm text-white/50">Para que lo tengas a la mano y lo compartas con tu equipo.</p>
      <div className="mt-4 flex flex-col gap-3 sm:flex-row">
        <BeamInput name="correo" type="email" placeholder="tu@correo.com" autoComplete="email" required className="sm:flex-1" />
        <button type="submit" disabled={state === "sending"} className={`${btnPrimary} shrink-0 disabled:opacity-70`}>
          {state === "sending" ? "…" : "Enviar"}
          <ArrowIcon className="size-4 transition-transform group-hover:translate-x-0.5" />
        </button>
      </div>
      {state === "error" && <p role="alert" className="mt-2 text-sm text-red-200">No se pudo enviar. Intenta de nuevo.</p>}
      <AvisoPrivacidad className="mt-3" />
    </form>
  );
}
