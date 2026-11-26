"use client";

import { useState, type FormEvent } from "react";
import { ArrowIcon, btnPrimary, field } from "./ui";

/* Formularios de la Fase 1. Por ahora NO envían a ningún lado: muestran un
   estado de "recibido (demo)" hasta conectar el destino real (CRM / correo /
   Jira), que define Desarrollo. */

function useDemoSubmit() {
  const [state, setState] = useState<"idle" | "sending" | "done">("idle");
  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setState("sending");
    window.setTimeout(() => setState("done"), 600);
  };
  return { state, onSubmit };
}

function DemoNote() {
  return (
    <p className="mt-3 text-xs text-white/35">
      demo · el envío real se conecta en la siguiente fase
    </p>
  );
}

/* Contacto corto (brief: nombre, empresa, qué te quita el sueño, teléfono) */
export function ContactForm() {
  const { state, onSubmit } = useDemoSubmit();

  if (state === "done") {
    return (
      <div className="rounded-[24px] border border-accent/30 bg-accent/[0.07] p-6 sm:p-8">
        <p className="text-sm font-medium text-accent">
          recibido
        </p>
        <p className="font-display mt-3 text-2xl font-medium tracking-tight">
          Gracias. Te buscamos para agendar tu cita 1.
        </p>
        <p className="mt-2 text-sm text-white/55">
          Si prefieres, escríbenos por WhatsApp y lo vemos hoy mismo.
        </p>
        <DemoNote />
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-3 sm:grid-cols-2">
      <input
        className={field}
        name="nombre"
        placeholder="Tu nombre"
        autoComplete="name"
        required
      />
      <input
        className={field}
        name="empresa"
        placeholder="Tu empresa"
        autoComplete="organization"
        required
      />
      <textarea
        className={`${field} min-h-[120px] resize-y sm:col-span-2`}
        name="caos"
        placeholder="¿Qué te quita el sueño? (inventario, cotizaciones, pedidos, reportes…)"
        required
      />
      <input
        className={field}
        name="telefono"
        type="tel"
        placeholder="Teléfono"
        autoComplete="tel"
        required
      />
      <button
        type="submit"
        disabled={state === "sending"}
        className={`${btnPrimary} disabled:opacity-70`}
      >
        {state === "sending" ? "Enviando…" : "Agendar mi cita 1"}
        <ArrowIcon className="size-4 transition-transform group-hover:translate-x-0.5" />
      </button>
      <div className="sm:col-span-2">
        <DemoNote />
      </div>
    </form>
  );
}

/* Lista de espera / suscripción (membresía y comunidad wicoders) */
export function WaitlistForm({
  cta = "Apuntarme",
  withName = true,
  doneTitle = "Listo, ya estás en la lista.",
}: {
  cta?: string;
  withName?: boolean;
  doneTitle?: string;
}) {
  const { state, onSubmit } = useDemoSubmit();

  if (state === "done") {
    return (
      <div className="rounded-2xl border border-accent/30 bg-accent/[0.07] px-5 py-4">
        <p className="font-medium">{doneTitle}</p>
        <DemoNote />
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-3 sm:flex-row">
      {withName && (
        <input
          className={field}
          name="nombre"
          placeholder="Tu nombre"
          autoComplete="name"
          required
        />
      )}
      <input
        className={field}
        name="correo"
        type="email"
        placeholder="tu@correo.com"
        autoComplete="email"
        required
      />
      <button
        type="submit"
        disabled={state === "sending"}
        className={`${btnPrimary} shrink-0 disabled:opacity-70`}
      >
        {state === "sending" ? "…" : cta}
      </button>
    </form>
  );
}
