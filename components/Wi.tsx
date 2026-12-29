"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { VoiceRing, type VoiceOrbState } from "voice-ring";
import { BeamTextarea } from "./BeamField";
import { ArrowIcon } from "./ui";
import { pedirWi } from "@/lib/wiClient";
import type { Accion } from "@/lib/wi";
import { calConfig, track } from "@/lib/tracking";
import { site, whatsappHref } from "@/lib/site";

/* Asistente wi (ítem 5 de Marketing): cápsula negra flotante con el anillo
   azul que respira. Estados: cerrado · abierto · escribiendo · respuesta ·
   agenda. Responde dudas, invita al Diagnóstico y a la cita 1, manda a
   clientes actuales al Centro de atención y siempre ofrece WhatsApp. */

type Msg = { role: "user" | "assistant"; content: string; acciones?: Accion[] };
type Estado = "cerrado" | "abierto" | "escribiendo" | "respuesta" | "agenda";

const SUGERENCIAS = [
  "¿Mi negocio ya necesita un sistema?",
  "¿Cómo trabajan?",
  "Quiero agendar la cita 1",
  "Ya soy cliente",
];

const SALUDO: Msg = {
  role: "assistant",
  content: "Hola, soy wi. Pregúntame lo que quieras sobre cómo ordenamos negocios como el tuyo, o dime por dónde empezar.",
  acciones: [],
};

export default function Wi({ className = "" }: { className?: string }) {
  const pathname = usePathname();
  const reduce = useReducedMotion();
  const [estado, setEstado] = useState<Estado>("cerrado");
  const [msgs, setMsgs] = useState<Msg[]>([SALUDO]);
  const [input, setInput] = useState("");
  const listRef = useRef<HTMLDivElement>(null);
  const abierto = estado !== "cerrado";

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: reduce ? "auto" : "smooth" });
  }, [msgs, estado, reduce]);

  useEffect(() => {
    if (!abierto) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setEstado("cerrado");
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [abierto]);

  const enviar = async (texto: string) => {
    const t = texto.trim();
    if (!t || estado === "escribiendo") return;
    setInput("");
    const historial: Msg[] = [...msgs, { role: "user", content: t }];
    setMsgs([...historial, { role: "assistant", content: "" }]);
    setEstado("escribiendo");
    track("wi_mensaje", { page: pathname });
    try {
      const out = await pedirWi(
        { mode: "chat", page: pathname, messages: historial.map(({ role, content }) => ({ role, content })) },
        (parcial) =>
          setMsgs((prev) => {
            const next = [...prev];
            next[next.length - 1] = { role: "assistant", content: parcial };
            return next;
          }),
      );
      setMsgs((prev) => {
        const next = [...prev];
        next[next.length - 1] = { role: "assistant", content: out.text, acciones: out.acciones };
        return next;
      });
      setEstado(out.acciones.includes("agenda") ? "agenda" : "respuesta");
    } catch {
      setMsgs((prev) => {
        const next = [...prev];
        next[next.length - 1] = {
          role: "assistant",
          content: "Se me cortó la línea. Escríbenos por WhatsApp y una persona te contesta.",
          acciones: ["whatsapp"],
        };
        return next;
      });
      setEstado("respuesta");
    }
  };

  const ringState: VoiceOrbState =
    estado === "escribiendo" ? "processing" : estado === "respuesta" || estado === "agenda" ? "speaking" : abierto ? "listening" : "idle";
  const level =
    estado === "escribiendo"
      ? () => 0.5
      : estado === "respuesta" || estado === "agenda"
        ? () => 0.3 + 0.3 * (Math.sin(Date.now() / 420) * 0.5 + 0.5)
        : () => 0.12 + 0.1 * (Math.sin(Date.now() / 1400) * 0.5 + 0.5);

  const waLink = site.whatsapp
    ? `${whatsappHref}?text=${encodeURIComponent("Hola, vengo del sitio de wicode y quiero hablar con una persona.")}`
    : whatsappHref;

  return (
    <div className={className}>
      {/* ---- cápsula ---- */}
      <button
        type="button"
        onClick={() => setEstado(abierto ? "cerrado" : "abierto")}
        aria-expanded={abierto}
        aria-controls="wi-panel"
        className="group inline-flex h-12 items-center gap-2.5 rounded-full bg-[#0c0c0b] pr-4 pl-1.5 text-sm font-medium text-white shadow-[0_14px_40px_-14px_rgb(0_0_0/0.8)] ring-1 ring-white/12 transition-[transform,background-color] hover:-translate-y-0.5 hover:bg-[#161615]"
      >
        {/* Fotograma fijo del anillo "hablando" (SVG estático): la cápsula
            vive en todas las páginas y el anillo de voice-ring (canvas a
            60–120 fps) solo se monta en el panel, mientras el chat está
            abierto. */}
        <span className="grid size-9 place-items-center" aria-hidden>
          {/* eslint-disable-next-line @next/next/no-img-element -- SVG decorativo en /public */}
          <img src="/wi-hablando.svg" alt="" width={34} height={34} className="wi-breathe size-[34px]" />
        </span>
        <span className="font-mono text-[11px] tracking-[0.18em] text-accent">wi</span>
        <span className="hidden sm:inline">{abierto ? "Cerrar" : "Pregúntale a wi"}</span>
      </button>

      {/* ---- panel ---- */}
      <AnimatePresence>
        {abierto && (
          <motion.section
            id="wi-panel"
            aria-label="Asistente wi"
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-x-3 bottom-20 z-[60] flex max-h-[min(640px,calc(100svh-6rem))] flex-col overflow-hidden rounded-[26px] border border-white/[0.1] bg-[#0c0c0b] shadow-[0_40px_90px_-40px_rgb(0_0_0/0.9)] sm:inset-x-auto sm:right-6 sm:bottom-24 sm:w-[400px]"
          >
            <header className="flex items-center gap-3 border-b border-white/[0.08] px-4 py-3">
              <VoiceRing type="ring" state={ringState} size={40} emotion="calm" level={level} aria-hidden />
              <div className="min-w-0 flex-1">
                <p className="text-sm font-medium">wi</p>
                <p className="truncate font-mono text-[11px] text-white/40">
                  {estado === "escribiendo" ? "› pensando…" : estado === "agenda" ? "› agendar cita 1" : "nosotros · wicode"}
                </p>
              </div>
              <a href={waLink} target="_blank" rel="noreferrer noopener" className="hidden items-center gap-1.5 rounded-full border border-white/10 px-2.5 py-1.5 text-[12px] text-white/70 hover:text-white sm:inline-flex">
                <span className="size-1.5 rounded-full bg-[#25D366]" aria-hidden />
                Persona
              </a>
              <button
                type="button"
                onClick={() => setEstado("cerrado")}
                aria-label="Cerrar"
                className="grid size-8 place-items-center rounded-full text-white/50 hover:bg-white/[0.06] hover:text-white"
              >
                <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
                  <path d="M6 6l12 12M18 6 6 18" />
                </svg>
              </button>
            </header>

            <div ref={listRef} className="flex-1 space-y-3 overflow-y-auto px-4 py-4">
              {msgs.map((m, i) => (
                <div key={i} className={m.role === "user" ? "flex justify-end" : "flex justify-start"}>
                  <div
                    className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 text-[14px] leading-relaxed whitespace-pre-line ${
                      m.role === "user" ? "bg-white text-[#0c0c0d]" : "bg-white/[0.06] text-white/85"
                    }`}
                  >
                    {m.content || <span className="inline-block h-4 w-2 animate-pulse bg-white/60 align-middle" />}
                    {m.role === "assistant" && m.acciones && m.acciones.length > 0 && (
                      <div className="mt-3 flex flex-wrap gap-2">
                        {m.acciones.includes("diagnostico") && (
                          <a href="/diagnostico" className="rounded-full bg-white px-3 py-1.5 text-xs font-medium text-[#0c0c0d]">
                            Hacer el diagnóstico →
                          </a>
                        )}
                        {m.acciones.includes("agenda") && (
                          <button type="button" onClick={() => setEstado("agenda")} className="rounded-full bg-white px-3 py-1.5 text-xs font-medium text-[#0c0c0d]">
                            Agendar cita 1 →
                          </button>
                        )}
                        {m.acciones.includes("centro") && (
                          <a href="/centro-de-atencion" className="rounded-full border border-white/20 px-3 py-1.5 text-xs text-white/85">
                            Centro de atención →
                          </a>
                        )}
                        {m.acciones.includes("whatsapp") && (
                          <a href={waLink} target="_blank" rel="noreferrer noopener" className="rounded-full border border-white/20 px-3 py-1.5 text-xs text-white/85">
                            Hablar por WhatsApp
                          </a>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              ))}

              {estado === "agenda" && (
                <div className="rounded-[20px] border border-accent/30 bg-accent/[0.07] p-4">
                  <p className="font-medium">Cita 1 · 30 min, sin costo</p>
                  <p className="mt-1 text-sm text-white/60">
                    Te decimos por dónde empezar y qué no hace falta construir.
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {site.calLink ? (
                      <button type="button" data-cal-link={site.calLink} data-cal-config={calConfig() /* el panel solo se pinta en cliente */} className="rounded-full bg-white px-3.5 py-2 text-sm font-medium text-[#0c0c0d]">
                        Elegir horario
                      </button>
                    ) : (
                      <a href="/diagnostico" className="rounded-full bg-white px-3.5 py-2 text-sm font-medium text-[#0c0c0d]">
                        Agendar con el diagnóstico
                      </a>
                    )}
                    <a href={waLink} target="_blank" rel="noreferrer noopener" className="rounded-full border border-white/20 px-3.5 py-2 text-sm text-white/85">
                      Mejor por WhatsApp
                    </a>
                  </div>
                </div>
              )}

              {msgs.length === 1 && (
                <div className="flex flex-wrap gap-2 pt-1">
                  {SUGERENCIAS.map((s) => (
                    <button key={s} type="button" onClick={() => enviar(s)} className="rounded-full border border-white/12 px-3 py-1.5 text-xs text-white/75 hover:border-white/30 hover:text-white">
                      {s}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                void enviar(input);
              }}
              className="border-t border-white/[0.08] p-3"
            >
              <div className="relative">
                <BeamTextarea
                  name="wi"
                  rows={1}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && !e.shiftKey) {
                      e.preventDefault();
                      void enviar(input);
                    }
                  }}
                  placeholder="Escríbele a wi…"
                  className="[&_textarea]:min-h-[52px] [&_textarea]:pr-12"
                  aria-label="Mensaje para wi"
                />
                <button
                  type="submit"
                  disabled={!input.trim() || estado === "escribiendo"}
                  aria-label="Enviar"
                  className="absolute top-1/2 right-2 grid size-9 -translate-y-1/2 place-items-center rounded-full bg-white text-[#0c0c0d] disabled:bg-white/15 disabled:text-white/40"
                >
                  <ArrowIcon className="size-4" />
                </button>
              </div>
              <p className="mt-2 text-center font-mono text-[10px] text-white/30">
                wi no da precios ni fechas · siempre puedes hablar con una persona
              </p>
            </form>
          </motion.section>
        )}
      </AnimatePresence>
    </div>
  );
}
