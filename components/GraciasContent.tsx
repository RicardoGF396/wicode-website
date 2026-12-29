"use client";

import { useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { ArrowIcon, CheckIcon, btnGhost, btnPrimary } from "./ui";
import { site, whatsappHref } from "@/lib/site";
import { consentimiento, leerContacto, nuevoEventId, track } from "@/lib/tracking";

/* Contenido de /gracias. Variantes por query:
   c=1 califica (cita 1) · c=0 recibe el mapa · cita=1 ya reservó en Cal.com.
   Dispara la conversión "lead" una sola vez; GTM la reparte a GA4, Google Ads,
   Meta y LinkedIn. */
export default function GraciasContent() {
  const sp = useSearchParams();
  const califica = sp.get("c") !== "0";
  const cita = sp.get("cita") === "1";

  useEffect(() => {
    const key = "wicode_lead_fired";
    try {
      if (sessionStorage.getItem(key)) return;
      sessionStorage.setItem(key, "1");
    } catch {
      /* sin storage: dispara igual */
    }
    track("lead", { califica, cita, page: "/gracias" });
    /* Conversión principal de la pauta: la cita confirmada en Cal.com.
       Va al Pixel (vía GTM) y a la API de conversiones con el mismo event_id. */
    if (cita) {
      const eventId = nuevoEventId();
      track("cita_agendada", { page: "/gracias", event_id: eventId });
      fetch("/api/conversion", {
        method: "POST",
        headers: { "content-type": "application/json" },
        keepalive: true,
        body: JSON.stringify({
          evento: "Schedule",
          event_id: eventId,
          consent: consentimiento(),
          contacto: leerContacto(),
          url: window.location.href,
        }),
      }).catch(() => {
        /* la conversión del navegador ya salió */
      });
    }
  }, [califica, cita]);

  const pasos = cita
    ? [
        "Te llega la confirmación de la cita 1 a tu correo.",
        "Antes de la llamada te mandamos tu Mapa de orden en PDF.",
        "En la llamada te decimos por dónde empezar y qué no hace falta construir.",
      ]
    : califica
      ? [
          "Una persona del equipo te escribe por WhatsApp en 1 día hábil para agendar la cita 1.",
          "Te mandamos tu Mapa de orden en PDF a tu correo.",
          "En la llamada (30 min, sin costo) revisamos el mapa juntos.",
        ]
      : [
          "Te mandamos tu Mapa de orden en PDF a tu correo.",
          "Ahí ves qué conviene ordenar primero y qué puede esperar.",
          "Cuando quieras dar el paso, escríbenos: seguimos aquí.",
        ];

  return (
    <div className="mx-auto max-w-[640px]">
      <p className="font-mono text-xs tracking-[0.18em] text-accent uppercase">✓ recibido</p>
      <h1 className="font-display mt-4 text-[clamp(2.2rem,5vw,3.6rem)] leading-[1.03] font-medium tracking-[-0.035em] text-balance">
        {cita ? "Cita agendada. Nos vemos pronto." : "Listo. Tu Mapa de orden va en camino."}
      </h1>
      <ol className="mt-8 flex flex-col gap-4">
        {pasos.map((p, i) => (
          <li key={p} className="flex items-start gap-3">
            <span className="mt-0.5 grid size-7 shrink-0 place-items-center rounded-full bg-accent/12 font-mono text-xs text-accent ring-1 ring-accent/25">
              {i + 1}
            </span>
            <span className="text-[15px] leading-relaxed text-white/75">{p}</span>
          </li>
        ))}
      </ol>
      <div className="mt-10 flex flex-wrap gap-3">
        <a
          href={whatsappHref}
          target={site.whatsapp ? "_blank" : undefined}
          rel={site.whatsapp ? "noreferrer noopener" : undefined}
          className={btnPrimary}
        >
          Escribir por WhatsApp
          <ArrowIcon className="size-4 transition-transform group-hover:translate-x-0.5" />
        </a>
        <a href="/" className={btnGhost}>
          Volver al inicio
        </a>
      </div>
      <p className="mt-10 flex items-start gap-2 text-sm text-white/40">
        <CheckIcon className="mt-0.5 size-4 shrink-0 text-accent" />
        Si no ves el correo, revisa la carpeta de promociones o escríbenos y lo reenviamos.
      </p>
    </div>
  );
}
