"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { getCalApi } from "@calcom/embed-react";
import WiRing from "./WiRing";
import MapaOrden from "./MapaOrden";
import LecturaWi from "./LecturaWi";
import WicodeLogo from "./WicodeLogo";
import { BeamInput, BeamTextarea } from "./BeamField";
import { ArrowIcon, CheckIcon, btnGhost, btnPrimary } from "./ui";
import {
  STEPS,
  PROGRESS_STEPS,
  califica,
  derivarMapa,
  prefillDesdeQuery,
  type Answers,
  type Contacto,
  type Prefill,
  type Step,
} from "@/lib/diagnostico";
import { calConfig, consentimiento, getAttribution, guardarContacto, nuevoEventId, track } from "@/lib/tracking";
import { site, whatsappHref } from "@/lib/site";

/* Diagnóstico wicode · v1 por pasos (estructura tipo Duolingo, estética del
   sitio): una pregunta por pantalla, barra de progreso arriba, opciones como
   tarjetas, "Continuar" y "Atrás" fijos abajo. wi (voice-ring) va arriba y
   acompaña cada paso. Al final: Mapa de orden + envío del lead + agenda.
   En el Sprint 3 este mismo contenedor se vuelve conversación con IA. */

type Status = "idle" | "sending" | "error";

const EMPTY_CONTACT: Contacto = { nombre: "", empresa: "", correo: "", whatsapp: "" };

function emailOk(v: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim());
}

export default function Diagnostico() {
  const router = useRouter();
  const reduce = useReducedMotion();
  const [i, setI] = useState(0);
  const [dir, setDir] = useState<1 | -1>(1);
  const [answers, setAnswers] = useState<Answers>({});
  const [contacto, setContacto] = useState<Contacto>(EMPTY_CONTACT);
  const [prefill, setPrefill] = useState<Prefill>({});
  const [status, setStatus] = useState<Status>("idle");
  const [leadId, setLeadId] = useState<string | null>(null);
  const [processing, setProcessing] = useState(false);
  const startedAt = useRef(0);

  const step = STEPS[i];
  const esCliente = step.id === "relacion" ? false : answers.relacion === "cliente";

  /* Datos de la calculadora (?origen=calc&preset=&personas=&horas=&costo=). */
  useEffect(() => {
    const { prefill: p, answers: a } = prefillDesdeQuery(new URLSearchParams(window.location.search));
    if (Object.keys(a).length) setAnswers((prev) => ({ ...a, ...prev }));
    setPrefill(p);
    startedAt.current = performance.now();
    track("diagnostico_inicio", { origen: p.origen ?? "directo" });
  }, []);

  /* ---- validez del paso actual ---- */
  const valid = useMemo(() => {
    switch (step.kind) {
      case "single": {
        const v = answers[step.id];
        if (!v) return false;
        if (step.other && v === step.other.value) {
          const txt = step.id === "hoy" ? answers.hoyOtro : answers.giroOtro;
          return Boolean(txt?.trim());
        }
        return true;
      }
      case "multi":
        return (answers.dolores?.length ?? 0) > 0;
      case "contact":
        return (
          contacto.nombre.trim().length > 1 &&
          contacto.empresa.trim().length > 1 &&
          emailOk(contacto.correo) &&
          contacto.whatsapp.replace(/\D/g, "").length >= 10
        );
      default:
        return true;
    }
  }, [step, answers, contacto]);

  const go = useCallback(
    (to: number, d: 1 | -1) => {
      setDir(d);
      setI(Math.max(0, Math.min(STEPS.length - 1, to)));
      window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
    },
    [reduce],
  );

  /* ---- envío del lead al pasar de contacto → mapa ---- */
  const enviar = useCallback(async () => {
    setStatus("sending");
    const mapa = derivarMapa(answers).map((m) => m.id);
    const eventId = nuevoEventId();
    const payload = {
      kind: "diagnostico",
      event_id: eventId,
      consent: consentimiento(),
      answers,
      contacto,
      califica: califica(answers),
      mapa,
      prefill,
      attribution: getAttribution(),
      page: window.location.pathname,
      segundos: Math.round((performance.now() - startedAt.current) / 1000),
    };
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error(String(res.status));
      const data = (await res.json()) as { id?: string };
      setLeadId(data.id ?? null);
      setStatus("idle");
      guardarContacto({ correo: contacto.correo, whatsapp: contacto.whatsapp, nombre: contacto.nombre });
      track("diagnostico_completo", { califica: payload.califica, modulos: mapa.length, event_id: eventId });
      setProcessing(true);
      go(i + 1, 1);
      window.setTimeout(() => setProcessing(false), reduce ? 300 : 2400);
    } catch {
      setStatus("error");
    }
  }, [answers, contacto, prefill, go, i, reduce]);

  const next = useCallback(() => {
    if (!valid || status === "sending") return;
    if (step.kind === "contact") {
      void enviar();
      return;
    }
    track("diagnostico_paso", { paso: step.id });
    go(i + 1, 1);
  }, [valid, status, step, enviar, go, i]);

  const back = useCallback(() => go(i - 1, -1), [go, i]);

  /* Enter avanza (menos dentro de un textarea). */
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Enter") return;
      const t = e.target as HTMLElement | null;
      if (t && (t.tagName === "TEXTAREA" || t.tagName === "BUTTON" || t.tagName === "A")) return;
      if (step.kind === "result") return;
      e.preventDefault();
      next();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [next, step.kind]);

  /* Cal.com: si hay enlace, al reservar vamos a /gracias con la cita hecha. */
  const hasCal = Boolean(site.calLink);
  useEffect(() => {
    if (!hasCal || step.kind !== "result") return;
    let off = false;
    (async () => {
      try {
        const cal = await getCalApi();
        if (off) return;
        cal("ui", { theme: "dark", styles: { branding: { brandColor: "#5c9dff" } } });
        cal("on", {
          action: "bookingSuccessful",
          callback: () => router.push("/gracias?c=1&cita=1"),
        });
      } catch {
        /* sin embed, el botón manda a /gracias */
      }
    })();
    return () => {
      off = true;
    };
  }, [hasCal, step.kind, router]);

  /* ---- lo que dice wi ---- */
  const wiState = processing ? "processing" : step.kind === "result" ? "speaking" : "listening";
  let say = step.wi;
  if (step.id === "hoy" && prefill.origen === "calc" && prefill.personas && prefill.horas) {
    say = `Vi tu cálculo: ${prefill.personas} personas y ${prefill.horas} h a la semana en recapturas. Vamos a ordenar eso.`;
  }
  if (processing) say = "Un segundo, estoy armando tu mapa…";
  if (esCliente) say = "Para clientes actuales tenemos un canal aparte, más rápido que este.";

  const progressIndex = Math.min(i, PROGRESS_STEPS);
  const pct = step.kind === "result" ? 100 : Math.round((progressIndex / PROGRESS_STEPS) * 100);

  const waText = encodeURIComponent(
    `Hola, vengo del Diagnóstico wicode${contacto.empresa ? ` (${contacto.empresa})` : ""}. Quiero hablar con una persona.`,
  );
  const waLink = site.whatsapp ? `${whatsappHref}?text=${waText}` : whatsappHref;

  const slide = reduce
    ? { initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 } }
    : {
        initial: { opacity: 0, x: 28 * dir },
        animate: { opacity: 1, x: 0 },
        exit: { opacity: 0, x: -28 * dir },
      };

  return (
    <div className="flex min-h-svh flex-col bg-background text-foreground">
      {/* ---- barra superior: salir · progreso · humano ---- */}
      <header className="sticky top-0 z-40 border-b border-white/[0.06] bg-background/85 backdrop-blur-md">
        <div className="mx-auto flex h-16 w-full max-w-[920px] items-center gap-4 px-5">
          <a
            href="/"
            aria-label="Salir del diagnóstico"
            className="grid size-9 shrink-0 place-items-center rounded-full text-white/50 transition-colors hover:bg-white/[0.06] hover:text-white"
          >
            <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
              <path d="M6 6l12 12M18 6 6 18" />
            </svg>
          </a>
          <div className="flex-1">
            <div
              role="progressbar"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={pct}
              aria-label="Avance del diagnóstico"
              className="h-2.5 w-full overflow-hidden rounded-full bg-white/[0.08]"
            >
              <motion.div
                className="h-full rounded-full bg-accent"
                initial={false}
                animate={{ width: `${Math.max(pct, 4)}%` }}
                transition={{ type: "spring", stiffness: 160, damping: 26 }}
              />
            </div>
          </div>
          <a
            href={waLink}
            target="_blank"
            rel="noreferrer noopener"
            className="inline-flex shrink-0 items-center gap-2 rounded-full border border-white/10 px-3 py-2 text-[13px] text-white/70 transition-colors hover:border-white/25 hover:text-white sm:px-3.5"
          >
            <span className="size-2 rounded-full bg-[#25D366]" aria-hidden />
            <span className="hidden sm:inline">Hablar con una persona</span>
            <span className="sm:hidden">Persona</span>
          </a>
          <WicodeLogo className="h-[16px] w-auto shrink-0 text-white/70" />
        </div>
      </header>

      {/* ---- contenido ---- */}
      <main className="mx-auto w-full max-w-[920px] flex-1 px-5 pt-8 pb-36 sm:pt-10">
        <WiRing state={wiState} say={say} />

        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={esCliente ? "cliente" : step.id + (processing ? "-proc" : "")}
            {...slide}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 sm:mt-10"
          >
            {esCliente ? (
              <ClienteActual />
            ) : processing ? (
              <Procesando />
            ) : step.kind === "result" ? (
              <Resultado
                answers={answers}
                contacto={contacto}
                leadId={leadId}
                hasCal={hasCal}
                waLink={waLink}
                onAgendar={() => {
                  track("diagnostico_agendar", { via: hasCal ? "cal" : "manual" });
                  if (!hasCal) router.push("/gracias?c=1");
                }}
                onCerrar={() => router.push("/gracias?c=0")}
              />
            ) : step.kind === "contact" ? (
              <ContactoStep
                step={step}
                contacto={contacto}
                onChange={setContacto}
                error={status === "error"}
              />
            ) : (
              <Pregunta step={step} answers={answers} onChange={setAnswers} />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* ---- pie fijo: atrás / continuar ---- */}
      {step.kind !== "result" && (
        <footer className="fixed inset-x-0 bottom-0 z-40 border-t border-white/[0.06] bg-background/90 backdrop-blur-md">
          <div className="mx-auto flex w-full max-w-[920px] items-center justify-between gap-3 px-5 py-4">
            <button
              type="button"
              onClick={back}
              disabled={i === 0}
              className={`${btnGhost} h-12 px-5 disabled:invisible`}
            >
              Atrás
            </button>
            {esCliente ? (
              <a href="/centro-de-atencion" className={btnPrimary}>
                Ir al Centro de atención
                <ArrowIcon className="size-4 transition-transform group-hover:translate-x-0.5" />
              </a>
            ) : (
              <button
                type="button"
                onClick={next}
                disabled={!valid || status === "sending"}
                className={`${btnPrimary} min-w-[11rem] disabled:cursor-not-allowed disabled:bg-white/20 disabled:text-white/40 disabled:shadow-none`}
              >
                {status === "sending"
                  ? "Armando tu mapa…"
                  : step.kind === "contact"
                    ? "Ver mi Mapa de orden"
                    : "Continuar"}
                {status !== "sending" && (
                  <ArrowIcon className="size-4 transition-transform group-hover:translate-x-0.5" />
                )}
              </button>
            )}
          </div>
        </footer>
      )}
    </div>
  );
}

/* ---------------- pantallas ---------------- */

function Titulo({ title, hint }: { title: string; hint?: string }) {
  return (
    <div className="text-center">
      <h1 className="font-display text-[clamp(1.6rem,3.4vw,2.4rem)] leading-[1.1] font-medium tracking-[-0.03em] text-balance">
        {title}
      </h1>
      {hint && <p className="mt-3 text-[15px] text-white/50">{hint}</p>}
    </div>
  );
}

function OptionCard({
  label,
  desc,
  index,
  selected,
  onClick,
  multi = false,
}: {
  label: string;
  desc?: string;
  index: number;
  selected: boolean;
  onClick: () => void;
  multi?: boolean;
}) {
  return (
    <button
      type="button"
      role={multi ? "checkbox" : "radio"}
      aria-checked={selected}
      onClick={onClick}
      className={`group flex w-full items-center gap-4 rounded-[20px] border px-4 py-4 text-left transition-[border-color,background-color,transform] duration-200 active:scale-[0.99] sm:px-5 ${
        selected
          ? "border-accent/70 bg-accent/[0.1] shadow-[0_0_0_1px_rgba(92,157,255,0.4)]"
          : "border-white/[0.09] bg-[#121211] hover:border-white/[0.2]"
      }`}
    >
      <span
        className={`grid size-8 shrink-0 place-items-center rounded-lg font-mono text-xs ring-1 transition-colors ${
          selected ? "bg-accent text-[#061a3a] ring-accent" : "text-white/45 ring-white/12 group-hover:text-white/70"
        }`}
      >
        {selected ? <CheckIcon className="size-4" /> : index + 1}
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-[15px] font-medium sm:text-base">{label}</span>
        {desc && <span className="mt-0.5 block text-sm text-white/50">{desc}</span>}
      </span>
    </button>
  );
}

function Pregunta({
  step,
  answers,
  onChange,
}: {
  step: Extract<Step, { kind: "single" | "multi" }>;
  answers: Answers;
  onChange: (a: Answers) => void;
}) {
  const isMulti = step.kind === "multi";
  const sel = isMulti ? (answers.dolores ?? []) : [answers[step.id] ?? ""];
  const otherKey = step.id === "hoy" ? "hoyOtro" : "giroOtro";
  const otherSelected = !isMulti && step.other && answers[step.id] === step.other.value;

  const pick = (v: string) => {
    if (isMulti) {
      const cur = answers.dolores ?? [];
      const nextSel = cur.includes(v) ? cur.filter((x) => x !== v) : cur.length < step.max ? [...cur, v] : cur;
      onChange({ ...answers, dolores: nextSel });
    } else {
      onChange({ ...answers, [step.id]: v });
    }
  };

  const options = [...step.options, ...(!isMulti && step.other ? [{ value: step.other.value, label: step.other.label }] : [])];

  return (
    <div>
      <Titulo title={step.title} hint={step.hint} />
      <div
        role={isMulti ? "group" : "radiogroup"}
        aria-label={step.title}
        className={`mx-auto mt-8 grid max-w-[720px] gap-3 ${options.length > 4 ? "sm:grid-cols-2" : ""}`}
      >
        {options.map((o, idx) => (
          <OptionCard
            key={o.value}
            index={idx}
            label={o.label}
            desc={"desc" in o ? o.desc : undefined}
            selected={sel.includes(o.value)}
            onClick={() => pick(o.value)}
            multi={isMulti}
          />
        ))}
      </div>
      {otherSelected && step.other && (
        <div className="mx-auto mt-4 max-w-[720px] swap-in">
          <BeamTextarea
            autoFocus
            name={otherKey}
            placeholder={step.other.placeholder}
            value={(answers[otherKey] as string | undefined) ?? ""}
            onChange={(e) => onChange({ ...answers, [otherKey]: e.target.value })}
            onFocus={(e) => e.target.scrollIntoView({ block: "center", behavior: "smooth" })}
            maxLength={280}
          />
        </div>
      )}
    </div>
  );
}

function ContactoStep({
  step,
  contacto,
  onChange,
  error,
}: {
  step: Extract<Step, { kind: "contact" }>;
  contacto: Contacto;
  onChange: (c: Contacto) => void;
  error: boolean;
}) {
  const set = (k: keyof Contacto) => (e: React.ChangeEvent<HTMLInputElement>) =>
    onChange({ ...contacto, [k]: e.target.value });
  return (
    <div>
      <Titulo title={step.title} hint={step.hint} />
      <div className="mx-auto mt-8 grid max-w-[640px] gap-3 sm:grid-cols-2">
        <BeamInput name="nombre" placeholder="Tu nombre" autoComplete="name" value={contacto.nombre} onChange={set("nombre")} autoFocus required />
        <BeamInput name="empresa" placeholder="Tu negocio" autoComplete="organization" value={contacto.empresa} onChange={set("empresa")} required />
        <BeamInput name="correo" type="email" placeholder="tu@correo.com" autoComplete="email" inputMode="email" value={contacto.correo} onChange={set("correo")} required />
        <BeamInput name="whatsapp" type="tel" placeholder="WhatsApp · 10 dígitos" autoComplete="tel" inputMode="tel" value={contacto.whatsapp} onChange={set("whatsapp")} required />
      </div>
      <p className="mx-auto mt-4 max-w-[640px] text-center text-xs leading-relaxed text-white/40">
        Usamos tus datos solo para mandarte el mapa y agendar.{" "}
        <a href="/aviso-de-privacidad" className="underline decoration-white/25 hover:text-white/70">
          Aviso de privacidad
        </a>
      </p>
      {error && (
        <p role="alert" className="mx-auto mt-3 max-w-[640px] rounded-xl border border-red-400/30 bg-red-400/10 px-4 py-3 text-center text-sm text-red-200">
          No pudimos guardar tus datos. Intenta de nuevo o escríbenos por WhatsApp.
        </p>
      )}
    </div>
  );
}

const LINEAS = ["› leyendo tus respuestas…", "› conectando módulos…", "✓ mapa de orden listo"];

function Procesando() {
  const [n, setN] = useState(1);
  useEffect(() => {
    const t1 = window.setTimeout(() => setN(2), 800);
    const t2 = window.setTimeout(() => setN(3), 1600);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, []);
  return (
    <div className="mx-auto max-w-[420px] rounded-[20px] border border-white/[0.08] bg-[#0e0e0d] p-5 font-mono text-[13px] leading-7 text-white/70">
      {LINEAS.slice(0, n).map((l, idx) => (
        <p key={l} className={`swap-in ${idx === 2 ? "text-accent" : ""}`}>
          {l}
        </p>
      ))}
      <span className="inline-block h-4 w-2 animate-pulse bg-white/60 align-middle" aria-hidden />
    </div>
  );
}

function ClienteActual() {
  return (
    <div className="mx-auto max-w-[560px] text-center">
      <Titulo
        title="Eres cliente: tu canal es el Centro de atención."
        hint="Ahí reportas errores, pides cambios o resuelves dudas con tiempos de respuesta por escrito."
      />
      <div className="mt-8 grid gap-3 text-left sm:grid-cols-3">
        {[
          ["Error", "Algo no funciona como debería. Se corrige."],
          ["Cambio", "Quieres algo nuevo o distinto. Se cotiza."],
          ["Duda", "No sabes cómo hacer algo. Te guiamos."],
        ].map(([t, d]) => (
          <div key={t} className="rounded-2xl border border-white/[0.09] bg-[#121211] p-4">
            <p className="font-mono text-xs text-accent">{t}</p>
            <p className="mt-1.5 text-sm text-white/60">{d}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function Resultado({
  answers,
  contacto,
  leadId,
  hasCal,
  waLink,
  onAgendar,
  onCerrar,
}: {
  answers: Answers;
  contacto: Contacto;
  leadId: string | null;
  hasCal: boolean;
  waLink: string;
  onAgendar: () => void;
  onCerrar: () => void;
}) {
  const modulos = derivarMapa(answers);
  const ok = califica(answers);
  /* solo se pinta en cliente (después de responder): leer sessionStorage aquí es seguro */
  const calCfg = calConfig();
  const hoy = STEPS.find((s) => s.id === "hoy");
  const hoyLabel =
    hoy && hoy.kind === "single" ? hoy.options.find((o) => o.value === answers.hoy)?.label ?? answers.hoyOtro : undefined;
  const equipo = answers.equipo?.replace("-", " a ").replace("50+", "más de 50");

  return (
    <div className="mx-auto max-w-[840px]">
      <div className="text-center">
        <p className="font-mono text-xs tracking-[0.18em] text-white/40 uppercase">
          mapa de orden{leadId ? ` · ${leadId}` : ""}
        </p>
        <h1 className="font-display mt-3 text-[clamp(1.7rem,3.6vw,2.6rem)] leading-[1.08] font-medium tracking-[-0.03em] text-balance">
          {modulos.length - 2 > 1
            ? `${modulos.length - 2} módulos que hoy viven sueltos, en un solo sistema.`
            : "Lo que hoy vive suelto, en un solo sistema."}
        </h1>
        <p className="mt-3 text-[15px] text-white/55">
          {[hoyLabel, equipo && `${equipo} personas`, answers.giroOtro ?? labelDe("giro", answers.giro)]
            .filter(Boolean)
            .join(" · ")}
        </p>
      </div>

      <div className="mt-8 rounded-[24px] border border-white/[0.08] bg-[#0e0e0d] p-3 sm:p-5">
        <MapaOrden modulos={modulos} empresa={contacto.empresa} />
      </div>

      <LecturaWi answers={answers} empresa={contacto.empresa} />

      <ul className="mt-6 grid gap-3 sm:grid-cols-2">
        {modulos
          .filter((m) => !m.base)
          .map((m) => (
            <li key={m.id} className="flex items-start gap-3 rounded-2xl border border-white/[0.08] bg-[#121211] px-4 py-3">
              <CheckIcon className="mt-1 size-4 shrink-0 text-accent" />
              <span className="text-sm">
                <span className="font-medium">{m.label}</span>
                <span className="text-white/50"> — {m.detail}</span>
              </span>
            </li>
          ))}
      </ul>

      <div className="mt-8 rounded-[28px] border border-white/[0.1] bg-[#100f0e] p-6 sm:p-8">
        <p className="text-sm text-white/55">
          El PDF te llega a <span className="text-white">{contacto.correo}</span>. Lo manda una persona del equipo, no un robot.
        </p>
        {ok ? (
          <>
            <h2 className="font-display mt-3 text-2xl font-medium tracking-tight">
              Revisémoslo juntos en la cita 1.
            </h2>
            <p className="mt-2 text-[15px] text-white/55">
              30 minutos, sin costo. Te decimos por dónde empezar y qué no hace falta construir.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <button
                type="button"
                data-cal-link={hasCal ? site.calLink : undefined}
                data-cal-config={calCfg}
                onClick={onAgendar}
                className={btnPrimary}
              >
                Agendar mi cita 1
                <ArrowIcon className="size-4 transition-transform group-hover:translate-x-0.5" />
              </button>
              <a href={waLink} target="_blank" rel="noreferrer noopener" className={btnGhost}>
                Prefiero WhatsApp
              </a>
            </div>
          </>
        ) : (
          <>
            <h2 className="font-display mt-3 text-2xl font-medium tracking-tight">
              Empecemos por el mapa.
            </h2>
            <p className="mt-2 text-[15px] text-white/55">
              Con el PDF ves qué conviene ordenar primero y qué puede esperar. Cuando estés listo, nos escribes y
              lo vemos.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <button type="button" onClick={onCerrar} className={btnPrimary}>
                Listo, gracias
                <ArrowIcon className="size-4 transition-transform group-hover:translate-x-0.5" />
              </button>
              <a href={waLink} target="_blank" rel="noreferrer noopener" className={btnGhost}>
                Escribir por WhatsApp
              </a>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

function labelDe(id: "giro", value?: string) {
  const s = STEPS.find((x) => x.id === id);
  if (!s || s.kind !== "single" || !value) return undefined;
  return s.options.find((o) => o.value === value)?.label;
}
