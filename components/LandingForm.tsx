"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { BeamInput, BeamTextarea } from "./BeamField";
import { ArrowIcon, btnPrimary } from "./ui";
import { getAttribution } from "@/lib/tracking";

/* Formulario corto de las landings de pauta: un solo CTA, termina en
   /gracias (ahí se dispara la conversión). */
export default function LandingForm({ landing, cta = "Quiero mi diagnóstico" }: { landing: string; cta?: string }) {
  const router = useRouter();
  const [state, setState] = useState<"idle" | "sending" | "error">("idle");

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    setState("sending");
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          kind: "contacto",
          landing,
          contacto: {
            nombre: fd.get("nombre"),
            empresa: fd.get("empresa"),
            correo: fd.get("correo"),
            whatsapp: fd.get("whatsapp"),
          },
          caos: fd.get("caos"),
          sitio_web: fd.get("sitio_web"),
          attribution: getAttribution(),
          page: window.location.pathname,
        }),
      });
      if (!res.ok) throw new Error(String(res.status));
      router.push("/gracias?c=1");
    } catch {
      setState("error");
    }
  };

  return (
    <form onSubmit={onSubmit} className="grid gap-3">
      <div className="grid gap-3 sm:grid-cols-2">
        <BeamInput name="nombre" placeholder="Tu nombre" autoComplete="name" required />
        <BeamInput name="empresa" placeholder="Tu negocio" autoComplete="organization" required />
        <BeamInput name="correo" type="email" placeholder="tu@correo.com" autoComplete="email" required />
        <BeamInput name="whatsapp" type="tel" placeholder="WhatsApp" autoComplete="tel" required />
      </div>
      <BeamTextarea name="caos" placeholder="¿Qué se te está escapando hoy? Una línea basta." required />
      <input type="text" name="sitio_web" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
      <button type="submit" disabled={state === "sending"} className={`${btnPrimary} w-full disabled:opacity-70`}>
        {state === "sending" ? "Enviando…" : cta}
        <ArrowIcon className="size-4 transition-transform group-hover:translate-x-0.5" />
      </button>
      {state === "error" && (
        <p role="alert" className="text-sm text-red-200">
          No se pudo enviar. Intenta de nuevo o escríbenos por WhatsApp.
        </p>
      )}
      <p className="text-xs text-white/40">
        Sin costo y sin compromiso.{" "}
        <a href="/aviso-de-privacidad" className="underline decoration-white/25 hover:text-white/70">
          Aviso de privacidad
        </a>
      </p>
    </form>
  );
}
