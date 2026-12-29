"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { getCalApi } from "@calcom/embed-react";
import Strands from "./Strands";
import HeavyEffect from "./HeavyEffect";
import { ArrowIcon, CheckIcon, Container, Tag, btnPrimary } from "./ui";
import { site, whatsappHref, mapsHref } from "@/lib/site";
import { calConfig } from "@/lib/tracking";

/* Sección final (CTA): agenda la cita 1 (diagnóstico sin costo).
   - Fondo: Strands (reactbits) como hilos de acento del lado derecho.
   - Izquierda: propuesta de valor. Derecha: tarjeta de reserva con Cal.com
     (popup) + WhatsApp directo + teléfono de oficina.
   Configura el enlace de Cal.com y los teléfonos en lib/site.ts. */

const BENEFITS = [
  {
    t: "Diagnóstico claro",
    d: "Te decimos por dónde empezar, no un presupuesto genérico.",
  },
  {
    t: "Sin construir de más",
    d: "Solo lo que tu operación necesita hoy.",
  },
  {
    t: "Hablas con quien construye",
    d: "Nada de intermediarios ni vendedores.",
  },
  {
    t: "Respuesta en 1 día hábil",
    d: "Con seguimiento por escrito.",
  },
];

function WhatsAppGlyph({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} fill="currentColor" aria-hidden>
      <path d="M16 .4C7.4.4.4 7.4.4 16c0 2.8.7 5.4 2 7.8L.3 31.6l8-2.1c2.3 1.2 4.9 1.9 7.7 1.9 8.6 0 15.6-7 15.6-15.6S24.6.4 16 .4zm0 28.5c-2.5 0-4.8-.7-6.9-1.8l-.5-.3-4.7 1.2 1.3-4.6-.3-.5a12.8 12.8 0 0 1-2-6.9C3.1 9 8.9 3.2 16 3.2S28.9 9 28.9 16 23.1 28.9 16 28.9zm7.1-9.6c-.4-.2-2.3-1.1-2.6-1.3-.3-.1-.6-.2-.9.2-.2.4-.9 1.3-1.1 1.5-.2.2-.4.3-.8.1-.4-.2-1.6-.6-3.1-1.9-1.1-1-1.9-2.3-2.1-2.7-.2-.4 0-.6.2-.8.2-.2.4-.4.5-.7.2-.2.2-.4.4-.7.1-.3 0-.5 0-.7-.1-.2-.8-2-1.1-2.7-.3-.7-.6-.6-.8-.6h-.7c-.2 0-.6.1-.9.4-.3.4-1.2 1.2-1.2 2.9s1.2 3.4 1.4 3.6c.2.2 2.5 3.8 6 5.3.8.4 1.5.6 2 .8.8.3 1.6.2 2.2.1.7-.1 2.3-.9 2.6-1.9.3-.9.3-1.6.2-1.8-.1-.1-.3-.2-.7-.4z" />
    </svg>
  );
}

function LocationGlyph({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11z" />
      <circle cx="12" cy="10" r="2.5" />
    </svg>
  );
}

export default function AgendaCTA() {
  const router = useRouter();
  const hasCal = Boolean(site.calLink);
  const [calCfg, setCalCfg] = useState('{"theme":"dark"}');
  /* sessionStorage solo existe en cliente: se lee una vez al montar */
  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => setCalCfg(calConfig()), []);
  const waDisplay =
    site.whatsappDisplay || (site.whatsapp ? `+${site.whatsapp}` : "Por confirmar");

  useEffect(() => {
    if (!hasCal) return;
    let cancelled = false;
    (async () => {
      try {
        const cal = await getCalApi();
        if (cancelled) return;
        cal("ui", {
          theme: "dark",
          hideEventTypeDetails: false,
          styles: { branding: { brandColor: "#5c9dff" } },
        });
        /* Al confirmar horario, a /gracias: ahí se dispara "cita_agendada". */
        cal("on", {
          action: "bookingSuccessful",
          callback: () => router.push("/gracias?c=1&cita=1"),
        });
      } catch {
        /* el embed se carga en cliente; si falla, el botón no abre el popup */
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [hasCal, router]);

  return (
    <section
      id="agenda"
      className="relative isolate scroll-mt-24 overflow-hidden py-20 sm:py-24 lg:py-32"
    >
      {/* hilos de acento del lado derecho */}
      <HeavyEffect className="pointer-events-none absolute top-0 right-0 h-full w-[72%] [mask-image:linear-gradient(to_left,black_35%,transparent)]">
        <Strands
          className="h-full w-full"
          colors={["#5c9dff", "#8bc4ff", "#52e5ab", "#3d8bff"]}
          count={9}
          speed={0.9}
          amplitude={1.1}
          glow={0.9}
          opacity={0.85}
          glass={false}
          interactive={false}
          clickPulse={false}
        />
      </HeavyEffect>

      {/* degradado para legibilidad del texto a la izquierda */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#09090a] via-[#09090a]/70 to-transparent"
      />

      <Container className="relative z-10">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.92fr)] lg:items-center lg:gap-16">
          {/* ---- izquierda: propuesta ---- */}
          <div>
            <Tag tone="accent">Primera llamada sin costo · 30 min</Tag>
            <h2 className="font-display mt-5 text-[clamp(2.4rem,5.5vw,4.2rem)] leading-[1.02] font-medium tracking-[-0.04em] text-balance">
              ¿Hablamos de tu caos?
            </h2>
            <p className="mt-5 max-w-[34rem] text-lg leading-relaxed text-white/55">
              Cuéntanos qué te quita el sueño. En una llamada te decimos por
              dónde empezar y qué no hace falta construir.
            </p>
            <ul className="mt-8 flex max-w-[34rem] flex-col gap-4">
              {BENEFITS.map((b) => (
                <li key={b.t} className="flex items-start gap-3">
                  <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-accent/12 text-accent ring-1 ring-accent/25">
                    <CheckIcon className="size-3.5" />
                  </span>
                  <span className="text-[15px] leading-snug">
                    <span className="font-medium text-white/90">{b.t}</span>
                    <span className="text-white/50"> — {b.d}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* ---- derecha: tarjeta de reserva ---- */}
          <div className="rounded-[28px] border border-white/[0.1] bg-[#100f0e]/80 p-6 shadow-[0_40px_90px_-50px_rgba(0,0,0,0.95)] backdrop-blur-xl sm:p-8">
            <div className="flex items-center justify-between gap-3">
              <p className="font-medium">Cita 1 · Diagnóstico sin costo</p>
              <Tag>30 min · videollamada</Tag>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-white/50">
              Elige el horario que te acomode. Sin costo y sin compromiso.
            </p>

            <button
              type="button"
              data-cal-link={hasCal ? site.calLink : undefined}
              data-cal-config={calCfg}
              className={`${btnPrimary} mt-6 w-full`}
            >
              Agendar llamada
              <ArrowIcon className="size-4 transition-transform group-hover:translate-x-0.5" />
            </button>

            <div className="my-6 flex items-center gap-3 text-xs text-white/35">
              <span className="h-px flex-1 bg-white/10" />
              o contáctanos directo
              <span className="h-px flex-1 bg-white/10" />
            </div>

            <div className="flex flex-col gap-3">
              {/* WhatsApp directo */}
              <a
                href={whatsappHref}
                target={site.whatsapp ? "_blank" : undefined}
                rel={site.whatsapp ? "noreferrer noopener" : undefined}
                className="group flex items-center gap-3 rounded-2xl border border-white/[0.08] bg-white/[0.02] px-4 py-3 transition-colors hover:border-white/[0.16]"
              >
                <span className="grid size-10 shrink-0 place-items-center rounded-full bg-[#25D366]/15 text-[#25D366]">
                  <WhatsAppGlyph className="size-5" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[13px] text-white/45">WhatsApp directo</span>
                  <span className="block truncate font-medium">{waDisplay}</span>
                </span>
                <ArrowIcon className="size-4 text-white/30 transition-transform group-hover:translate-x-0.5 group-hover:text-white/60" />
              </a>

              {/* Oficina: dirección con enlace directo a Google Maps */}
              <a
                href={mapsHref}
                target="_blank"
                rel="noreferrer noopener"
                className="group flex items-center gap-3 rounded-2xl border border-white/[0.08] bg-white/[0.02] px-4 py-3 transition-colors hover:border-white/[0.16]"
              >
                <span className="grid size-10 shrink-0 place-items-center rounded-full bg-accent/12 text-accent">
                  <LocationGlyph className="size-5" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[13px] text-white/45">Oficina</span>
                  <span className="block truncate font-medium">{site.addressShort}</span>
                </span>
                <ArrowIcon className="size-4 text-white/30 transition-transform group-hover:translate-x-0.5 group-hover:text-white/60" />
              </a>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
