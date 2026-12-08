"use client";

import { useState, type FormEvent } from "react";
import { BeamInput, BeamTextarea } from "./BeamField";
import { ArrowIcon, AvisoPrivacidad, CheckIcon, btnPrimary } from "./ui";
import { getAttribution } from "@/lib/tracking";

/* Formulario del Centro de atención: clasifica la petición (error · cambio ·
   duda) y la manda a /api/leads como kind "soporte". */

const TIPOS = [
  { value: "error", label: "Error", desc: "Algo no funciona como debería. Se corrige." },
  { value: "cambio", label: "Cambio", desc: "Quiero algo nuevo o distinto. Se cotiza." },
  { value: "duda", label: "Duda", desc: "No sé cómo hacer algo. Me guían." },
];

export default function SoporteForm() {
  const [tipo, setTipo] = useState("error");
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [folio, setFolio] = useState<string | null>(null);

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    setState("sending");
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          kind: "soporte",
          tipo,
          contacto: {
            nombre: fd.get("nombre"),
            empresa: fd.get("empresa"),
            correo: fd.get("correo"),
            whatsapp: fd.get("whatsapp"),
          },
          sistema: fd.get("sistema"),
          detalle: fd.get("detalle"),
          sitio_web: fd.get("sitio_web"),
          attribution: getAttribution(),
          page: window.location.pathname,
        }),
      });
      if (!res.ok) throw new Error(String(res.status));
      const data = (await res.json()) as { id?: string };
      setFolio(data.id ?? null);
      setState("done");
    } catch {
      setState("error");
    }
  };

  if (state === "done") {
    return (
      <div className="rounded-[24px] border border-accent/30 bg-accent/[0.07] p-6 sm:p-8">
        <p className="font-mono text-xs tracking-[0.18em] text-accent uppercase">✓ recibido{folio ? ` · ${folio}` : ""}</p>
        <p className="font-display mt-3 text-2xl font-medium tracking-tight">Ya está con el equipo.</p>
        <p className="mt-2 text-sm leading-relaxed text-white/55">
          Te respondemos por el canal que indicaste dentro del horario de atención. Si es urgente, escríbenos por
          WhatsApp con tu folio.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-3">
      <div role="radiogroup" aria-label="Tipo de solicitud" className="grid gap-2 sm:grid-cols-3">
        {TIPOS.map((t) => {
          const on = tipo === t.value;
          return (
            <button
              key={t.value}
              type="button"
              role="radio"
              aria-checked={on}
              onClick={() => setTipo(t.value)}
              className={`rounded-2xl border p-4 text-left transition-colors ${
                on ? "border-accent/70 bg-accent/[0.1]" : "border-white/[0.09] bg-[#121211] hover:border-white/20"
              }`}
            >
              <span className="flex items-center justify-between">
                <span className="font-mono text-xs text-accent">{t.label}</span>
                {on && <CheckIcon className="size-4 text-accent" />}
              </span>
              <span className="mt-1.5 block text-sm text-white/60">{t.desc}</span>
            </button>
          );
        })}
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        <BeamInput name="nombre" placeholder="Tu nombre" autoComplete="name" required />
        <BeamInput name="empresa" placeholder="Tu negocio" autoComplete="organization" required />
        <BeamInput name="correo" type="email" placeholder="tu@correo.com" autoComplete="email" required />
        <BeamInput name="whatsapp" type="tel" placeholder="WhatsApp" autoComplete="tel" />
      </div>
      <BeamInput name="sistema" placeholder="¿Qué sistema o módulo? (p. ej. pedidos, app de choferes)" />
      <BeamTextarea
        name="detalle"
        placeholder={
          tipo === "error"
            ? "¿Qué pasó, en qué pantalla y desde cuándo? Si puedes, qué esperabas que pasara."
            : tipo === "cambio"
              ? "¿Qué quieres que haga distinto el sistema y para quién?"
              : "¿Qué estás intentando hacer?"
        }
        required
      />
      {/* honeypot */}
      <input type="text" name="sitio_web" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
      <div className="flex flex-wrap items-center gap-4">
        <button type="submit" disabled={state === "sending"} className={`${btnPrimary} disabled:opacity-70`}>
          {state === "sending" ? "Enviando…" : "Enviar solicitud"}
          <ArrowIcon className="size-4 transition-transform group-hover:translate-x-0.5" />
        </button>
        {state === "error" && (
          <p role="alert" className="text-sm text-red-200">
            No se pudo enviar. Intenta de nuevo o escríbenos por WhatsApp.
          </p>
        )}
      </div>
      <AvisoPrivacidad />
    </form>
  );
}
