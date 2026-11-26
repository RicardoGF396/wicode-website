"use client";

import { useRef, useState, type CSSProperties, type ReactNode } from "react";
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import SectionHeader from "./SectionHeader";
import Reveal from "./Reveal";
import { ArrowIcon, CheckIcon, Container, Tag, btnPrimary } from "./ui";
import { site } from "@/lib/site";

/* "Cómo trabajamos": sección pegada al scroll (como rbp-genai-template).
   En escritorio la sección mide (n-1)·80 + 100 svh; dentro, un contenedor
   sticky de una pantalla. A la izquierda la lista de pasos: el activo se
   resalta y despliega su descripción. A la derecha, las tarjetas de cada
   paso en 3D: la activa de frente; la anterior y la siguiente "acostadas"
   hacia atrás (el borde pegado a la activa queda cerca del espectador y el
   otro se aleja), más pequeñas y atenuadas. El progreso se engancha al paso
   más cercano y un spring suaviza el giro. En móvil no hay pista ni 3D:
   cada paso muestra su tarjeta y su texto en flujo normal. */

const STEP_DEG = 62;
const RADIUS = 380;

/* ---------- Tarjetas ilustrativas de cada paso ---------- */

function Frame({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="relative flex h-full flex-col overflow-hidden rounded-[26px] border border-white/[0.08] bg-[#121211] shadow-[0_50px_120px_-50px_rgb(0_0_0/0.75)]">
      <span
        aria-hidden
        className="absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-accent/70 to-transparent"
      />
      <div className="flex h-11 shrink-0 items-center gap-1.5 px-4">
        <span className="size-2.5 rounded-full bg-white/15" />
        <span className="size-2.5 rounded-full bg-white/15" />
        <span className="size-2.5 rounded-full bg-white/15" />
        <span className="ml-3 text-[13px] leading-none text-white/45">{label}</span>
      </div>
      <div className="min-h-0 flex-1 p-4 sm:p-5">{children}</div>
    </div>
  );
}

/* 01 · Diagnóstico: las fuentes del caos (Excel roto, WhatsApp) y lo que
   encontramos, en cifras. */
function MockDiagnostico() {
  const celdas = [
    ["SKU", "Stock", "Bodega"],
    ["A-104", "#¡REF!", "¿?"],
    ["A-105", "12", "Norte"],
  ];
  const cifras = [
    ["3", "Excel distintos del inventario"],
    ["11", "capturas dobles por semana"],
    ["0", "historial de cotizaciones"],
  ];
  return (
    <Frame label="Cita 1 · diagnóstico">
      <div className="grid h-full grid-cols-[1.05fr_1fr] gap-3">
        <div className="flex min-h-0 flex-col gap-3">
          {/* mini Excel */}
          <div className="overflow-hidden rounded-xl border border-white/[0.08] bg-white/[0.03]">
            <div className="flex items-center gap-1.5 border-b border-white/[0.06] px-2.5 py-1.5 text-[11px] text-white/40">
              <span className="size-2 rounded-sm bg-[#1d9e5a]" />
              inventario_FINAL_v3.xlsx
            </div>
            <div className="grid grid-cols-3 text-[11px]">
              {celdas.flat().map((c, i) => (
                <span
                  key={i}
                  className={`border-r border-b border-white/[0.06] px-2 py-1.5 tabular-nums ${
                    i < 3
                      ? "bg-white/[0.04] text-white/40"
                      : c === "#¡REF!"
                        ? "bg-[#ff6b6b]/10 font-medium text-[#ff8a8a]"
                        : "text-white/70"
                  }`}
                >
                  {c}
                </span>
              ))}
            </div>
          </div>
          {/* WhatsApp */}
          <div className="mt-auto">
            <div className="max-w-[95%] rounded-2xl rounded-bl-sm bg-[#17382a] px-3 py-2 text-[12.5px] leading-snug text-white/85">
              Oye, ¿tienen 12 cajas del A-104? Es para hoy 🙏
              <span className="ml-2 align-middle text-[10px] text-[#8fd3a8]">✓✓</span>
            </div>
            <p className="mt-1.5 pl-1 text-[11px] text-white/35">
              pedido por WhatsApp · se captura a mano
            </p>
          </div>
        </div>
        <div className="flex flex-col justify-between rounded-2xl bg-white/[0.03] p-3">
          <p className="text-[11px] font-medium tracking-wide text-white/40 uppercase">
            Lo que encontramos
          </p>
          {cifras.map(([n, t]) => (
            <div key={t} className="flex items-baseline gap-2.5">
              <span className="font-display text-[1.7rem] leading-none font-medium tracking-[-0.03em] text-accent tabular-nums">
                {n}
              </span>
              <span className="text-[12px] leading-snug text-white/60">{t}</span>
            </div>
          ))}
        </div>
      </div>
    </Frame>
  );
}

/* 02 · Propuesta: el mapa del sistema como nodos conectados, con el orden
   de construcción y lo que se deja fuera. */
function MockPropuesta() {
  const nodos = [
    { n: "01", t: "Inventario", x: 18, y: 50 },
    { n: "02", t: "Ventas", x: 52, y: 20 },
    { n: "03", t: "Cotizaciones", x: 52, y: 80 },
    { n: "04", t: "Reportes", x: 84, y: 50 },
  ];
  const lineas: [number, number][] = [
    [0, 1],
    [0, 2],
    [1, 3],
    [2, 3],
  ];
  return (
    <Frame label="Cita 2 · mapa del sistema">
      <div className="relative h-full">
        <svg
          aria-hidden
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className="absolute inset-0 h-full w-full"
        >
          {lineas.map(([a, b]) => (
            <line
              key={`${a}-${b}`}
              x1={nodos[a].x}
              y1={nodos[a].y}
              x2={nodos[b].x}
              y2={nodos[b].y}
              stroke="rgba(255,255,255,0.14)"
              strokeWidth="1.5"
              strokeDasharray="3 3"
              vectorEffect="non-scaling-stroke"
            />
          ))}
        </svg>
        {nodos.map((nd) => (
          <div
            key={nd.t}
            style={{ left: `${nd.x}%`, top: `${nd.y}%` }}
            className="absolute flex -translate-x-1/2 -translate-y-1/2 items-center gap-2 rounded-xl border border-white/[0.1] bg-[#171716] py-2 pr-3 pl-2 text-[13px] whitespace-nowrap text-white/85 shadow-[0_10px_30px_-12px_rgb(0_0_0/0.8)]"
          >
            <span className="grid size-6 place-items-center rounded-lg bg-accent/15 text-[11px] font-medium text-accent tabular-nums">
              {nd.n}
            </span>
            {nd.t}
          </div>
        ))}
        <div className="absolute bottom-0 left-0 flex items-center gap-2 rounded-xl border border-dashed border-white/15 px-3 py-2 text-[12px] text-white/35">
          <span className="line-through">App para clientes</span>
          <span className="text-white/25">· después</span>
        </div>
        <div className="absolute top-0 right-0 text-[11px] text-white/35">
          orden de construcción →
        </div>
      </div>
    </Frame>
  );
}

function Firma({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 90 28" className={className} aria-hidden>
      <path
        d="M3 19c6-14 11-16 13-8s-2 13 6 7 9-13 14-8 1 12 9 7 11-11 16-5 7 6 11 1 12-3 15 2"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

/* 03 · Alcance firmado: una hoja con lo que entra y lo que no, dos firmas
   y el sello. */
function MockAlcance() {
  return (
    <Frame label="Cita 3 · alcance v1.0">
      <div className="relative flex h-full flex-col rounded-2xl border border-white/[0.08] bg-white/[0.03] p-4">
        <div className="flex items-center justify-between">
          <p className="text-[11px] font-medium tracking-[0.18em] text-white/40 uppercase">
            Alcance · v1.0 <span className="ml-1 font-normal tracking-normal normal-case">· 12 páginas</span>
          </p>
          <span
            aria-hidden
            className="-rotate-[7deg] rounded-md border-2 border-accent/70 px-2 py-0.5 text-[11px] font-semibold tracking-[0.22em] text-accent"
          >
            FIRMADO
          </span>
        </div>
        <div className="mt-3 grid grid-cols-2 gap-4">
          <div>
            <p className="text-[11px] text-white/40">Entra</p>
            <ul className="mt-1.5 space-y-1 text-[12.5px] text-white/80">
              {["Inventario con lotes", "Ventas y cotizaciones", "Reportes semanales"].map((t) => (
                <li key={t} className="flex items-center gap-1.5">
                  <CheckIcon className="size-3.5 shrink-0 text-accent" />
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-[11px] text-white/40">No entra</p>
            <ul className="mt-1.5 space-y-1 text-[12.5px] text-white/45">
              {["Facturación electrónica", "App para clientes"].map((t) => (
                <li key={t} className="flex items-center gap-1.5">
                  <span className="w-3.5 text-center">–</span>
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="mt-auto grid grid-cols-2 gap-4 border-t border-dashed border-white/10 pt-3">
          {["wicode", "tu negocio"].map((q, i) => (
            <div key={q}>
              <Firma className={`h-7 w-24 ${i ? "text-white/60" : "text-accent/90"}`} />
              <p className="mt-1 border-t border-white/15 pt-1 text-[11px] text-white/45">{q}</p>
            </div>
          ))}
        </div>
        <p className="mt-2.5 text-center text-[10.5px] text-white/35">
          “Si no está firmado, no es alcance.”
        </p>
      </div>
    </Frame>
  );
}

/* 04 · Prototipo: la pantalla antes de existir, con la columna que pidió
   Operaciones entrando en la ronda 1. */
function MockPrototipo() {
  const filas = [
    ["#1042", "Ferretería Luna", "En ruta", "Memo"],
    ["#1043", "Materiales del Norte", "Surtido", "Lupita"],
    ["#1044", "Casa Robles", "Pendiente", "—"],
  ];
  const cols = "grid-cols-[3.4rem_1fr_4.6rem_3.8rem]";
  return (
    <Frame label="Prototipo · ronda 1 de 2">
      <div className="relative flex h-full flex-col gap-3">
        <div className="overflow-hidden rounded-2xl bg-white/[0.03] p-3">
          <div className={`grid ${cols} items-center px-2 text-[11px] text-white/35`}>
            <span>Pedido</span>
            <span>Cliente</span>
            <span>Estado</span>
            <span className="rounded-md bg-accent/15 px-1.5 py-0.5 text-center font-medium text-accent ring-1 ring-accent/40">
              Chofer
            </span>
          </div>
          <div className="mt-2 space-y-1.5">
            {filas.map(([id, cli, st, ch]) => (
              <div
                key={id}
                className={`grid ${cols} items-center rounded-xl bg-white/[0.04] px-2 py-2 text-[12.5px]`}
              >
                <span className="tabular-nums text-white/50">{id}</span>
                <span className="truncate text-white/80">{cli}</span>
                <span className="text-white/55">{st}</span>
                <span className="rounded-md bg-accent/[0.08] px-1.5 py-0.5 text-center text-accent/90">
                  {ch}
                </span>
              </div>
            ))}
          </div>
        </div>
        {/* comentario de revisión */}
        <div className="absolute top-[52%] right-2 flex items-start gap-2 rounded-2xl rounded-tr-sm border border-white/[0.1] bg-[#1a1a19] p-2.5 pr-3 shadow-[0_20px_50px_-20px_rgb(0_0_0/0.9)]">
          <span className="grid size-6 shrink-0 place-items-center rounded-full bg-accent/20 text-[10px] font-semibold text-accent">
            OP
          </span>
          <div className="text-[12px] leading-snug">
            <p className="text-white/80">“Falta la columna de chofer”</p>
            <p className="mt-0.5 flex items-center gap-1 text-accent">
              <CheckIcon className="size-3" /> corregido · ronda 1
            </p>
          </div>
        </div>
        <div className="mt-auto flex items-center justify-between text-[11px] text-white/40">
          <span className="flex items-center gap-1.5">
            <span className="size-1.5 rounded-full bg-accent" />
            <span className="size-1.5 rounded-full bg-white/20" />
            rondas de corrección
          </span>
          <Tag tone="accent">validado por Operaciones</Tag>
        </div>
      </div>
    </Frame>
  );
}

/* 05 · Entrega y soporte: tablero de tickets y el tiempo de respuesta. */
function MockSoporte() {
  const tickets = [
    { tipo: "Error", txt: "El reporte de ventas no cuadra", st: "corregido · 2 h", tone: "bg-[#ff6b6b]/15 text-[#ff8a8a]" },
    { tipo: "Cambio", txt: "Descuentos por volumen", st: "cotizado", tone: "bg-accent/15 text-accent" },
    { tipo: "Capacitación", txt: "6 personas del equipo", st: "lista", tone: "bg-white/10 text-white/70" },
  ];
  return (
    <Frame label="Soporte · canal único">
      <div className="flex h-full flex-col gap-3">
        <div className="grid min-h-0 flex-1 grid-cols-[1fr_7.25rem] gap-3">
          <div className="flex flex-col gap-2 rounded-2xl bg-white/[0.03] p-2.5">
            {tickets.map((t) => (
              <div
                key={t.txt}
                className="flex items-center gap-2 rounded-xl bg-white/[0.04] px-2.5 py-2 text-[12.5px]"
              >
                <span className={`shrink-0 rounded-md px-1.5 py-0.5 text-[10.5px] font-medium ${t.tone}`}>
                  {t.tipo}
                </span>
                <span className="truncate text-white/80">{t.txt}</span>
                <span className="ml-auto shrink-0 text-[11px] text-accent">{t.st}</span>
              </div>
            ))}
          </div>
          <div className="flex flex-col items-center justify-center rounded-2xl bg-white/[0.03] p-2 text-center">
            <svg viewBox="0 0 100 56" className="w-full" aria-hidden>
              <path d="M10 50 A40 40 0 0 1 90 50" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="8" strokeLinecap="round" />
              <path d="M10 50 A40 40 0 0 1 90 50" fill="none" stroke="var(--accent)" strokeWidth="8" strokeLinecap="round" strokeDasharray="88 200" />
            </svg>
            <p className="font-display -mt-4 text-[1.6rem] leading-none font-medium tracking-[-0.03em]">2 h</p>
            <p className="mt-1 text-[10.5px] leading-tight text-white/45">respuesta promedio</p>
          </div>
        </div>
        <div className="flex shrink-0 items-center justify-between rounded-xl bg-white/[0.04] px-3 py-2 text-[12px]">
          <span className="text-white/55">Horario y tiempos de respuesta</span>
          <span className="flex items-center gap-1 text-white/80">
            <CheckIcon className="size-3.5 text-accent" /> por escrito
          </span>
        </div>
      </div>
    </Frame>
  );
}

/* ---------- Pasos ---------- */

const PASOS = [
  {
    title: "Diagnóstico",
    desc: "Nos cuentas tu caos. Entendemos cómo opera tu negocio hoy y qué te está costando.",
    card: <MockDiagnostico />,
  },
  {
    title: "Propuesta",
    desc: "Te mostramos el mapa del sistema: módulos, orden de construcción y lo que no hace falta.",
    card: <MockPropuesta />,
  },
  {
    title: "Alcance firmado",
    desc: "Lo que entra y lo que no, por escrito y firmado por ambos. Cero sorpresas.",
    card: <MockAlcance />,
  },
  {
    title: "Prototipo",
    desc: "Plan validado por Operaciones. Ves el sistema antes de que exista, con 2 rondas de corrección.",
    card: <MockPrototipo />,
  },
  {
    title: "Entrega y soporte",
    desc: "Capacitamos a tu equipo y nos quedamos: errores se corrigen, cambios se cotizan.",
    card: <MockSoporte />,
  },
];

/* ---------- Tarjetas en 3D ---------- */

function WheelCard({
  index,
  progress,
  children,
}: {
  index: number;
  progress: MotionValue<number>;
  children: ReactNode;
}) {
  const deg = useTransform(progress, (v) => (index - v) * STEP_DEG);
  // Giro invertido respecto a un cilindro: la vecina se "acuesta" hacia
  // atrás, con el borde pegado a la activa cerca del espectador.
  const rotateX = useTransform(deg, (d) => -d);
  const y = useTransform(deg, (d) => RADIUS * Math.sin((d * Math.PI) / 180));
  const z = useTransform(deg, (d) => RADIUS * (Math.cos((d * Math.PI) / 180) - 1));
  const scale = useTransform(deg, [-STEP_DEG, 0, STEP_DEG], [0.9, 1, 0.9]);
  const opacity = useTransform(
    deg,
    [-105, -STEP_DEG, 0, STEP_DEG, 105],
    [0, 0.35, 1, 0.35, 0]
  );
  const visibility = useTransform(deg, (d) => (Math.abs(d) > 105 ? "hidden" : "visible"));
  const zIndex = useTransform(deg, (d) => Math.round(200 - Math.abs(d)));
  // El -translate-y-1/2 va en la caja exterior (propiedad CSS `translate`,
  // fuera del `transform` de framer) para que el pivote del giro sea el
  // centro de la tarjeta y las vecinas queden simétricas.
  return (
    <motion.div
      style={{ rotateX, y, z, scale, opacity, visibility, zIndex, willChange: "transform" }}
      className="absolute inset-x-0 top-1/2 -translate-y-1/2 [backface-visibility:hidden]"
    >
      <div className="h-[clamp(340px,52svh,440px)]">{children}</div>
    </motion.div>
  );
}

/* ---------- Sección ---------- */

export default function Proceso() {
  const n = PASOS.length;
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const reduce = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start start", "end end"],
  });
  const raw = useTransform(scrollYProgress, [0, 1], [0, n - 1]);
  // Se engancha al paso más cercano: las tarjetas descansan de frente y solo
  // giran al cambiar de paso (como la referencia). El spring suaviza el giro.
  const snapped = useTransform(raw, (v) =>
    Math.round(Math.min(n - 1, Math.max(0, v)))
  );
  const smooth = useSpring(snapped, { stiffness: 300, damping: 34, mass: 1 });
  const progress = reduce ? snapped : smooth;

  useMotionValueEvent(snapped, "change", (v) => {
    setActive((a) => (a === v ? a : v));
  });

  const goTo = (i: number) => {
    const el = trackRef.current;
    if (!el || !window.matchMedia("(min-width: 1024px)").matches) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    const span = el.offsetHeight - window.innerHeight;
    window.scrollTo({
      top: top + (i / (n - 1)) * span,
      behavior: reduce ? "auto" : "smooth",
    });
  };

  return (
    <section id="como" className="relative scroll-mt-24 border-t border-white/[0.06]">
      {/* Pista de scroll: alta solo en escritorio */}
      <div
        ref={trackRef}
        className="relative lg:h-[var(--track)]"
        style={{ "--track": `${(n - 1) * 80 + 100}svh` } as CSSProperties}
      >
        <div className="lg:sticky lg:top-0 lg:flex lg:h-svh lg:items-center lg:overflow-hidden">
          <Container className="grid gap-12 py-20 sm:py-24 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:items-center lg:gap-16 lg:py-0 xl:gap-20">
            {/* Izquierda: titular + pasos */}
            <div>
              <SectionHeader
                eyebrow="Cómo trabajamos"
                title="Tres citas, un alcance firmado y cero sorpresas."
              />
              <ol className="mt-10 flex flex-col xl:mt-12">
                {PASOS.map((s, i) => {
                  const on = i === active;
                  return (
                    <li key={s.title}>
                      {/* Móvil: la tarjeta del paso, en flujo */}
                      <div aria-hidden className="mt-10 mb-5 h-[22rem] first:mt-0 lg:hidden">
                        {s.card}
                      </div>
                      <button
                        type="button"
                        aria-current={on ? "step" : undefined}
                        onClick={() => goTo(i)}
                        className="group w-full rounded-2xl py-3 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent lg:cursor-pointer"
                      >
                        <span className="flex items-baseline gap-4">
                          <span
                            className={`w-5 text-sm tabular-nums transition-colors duration-500 ${
                              on ? "text-accent" : "text-accent lg:text-white/35"
                            }`}
                          >
                            {i + 1}
                          </span>
                          <span
                            className={`font-display text-[1.375rem] leading-tight tracking-[-0.02em] transition-colors duration-500 xl:text-2xl ${
                              on ? "text-white" : "text-white lg:text-white/40 lg:group-hover:text-white/70"
                            }`}
                          >
                            {s.title}
                          </span>
                        </span>
                        <span
                          className={`grid grid-rows-[1fr] opacity-100 transition-[grid-template-rows,opacity] duration-500 ease-out ${
                            on ? "" : "lg:grid-rows-[0fr] lg:opacity-0"
                          }`}
                        >
                          <span className="overflow-hidden">
                            <span className="block max-w-[40ch] pt-2.5 pl-9 text-[15px] leading-relaxed text-pretty text-white/55">
                              {s.desc}
                            </span>
                          </span>
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ol>
            </div>

            {/* Derecha: tarjetas en 3D (solo escritorio) */}
            <div aria-hidden className="relative hidden h-svh [perspective:1100px] lg:block">
              {PASOS.map((s, i) => (
                <WheelCard key={s.title} index={i} progress={progress}>
                  {s.card}
                </WheelCard>
              ))}
            </div>
          </Container>
        </div>
      </div>

      <Container className="pb-20 sm:pb-24 lg:py-16 lg:pb-32">
        <Reveal className="flex flex-wrap items-center gap-4" delay={120}>
          <a href={site.agendaUrl} className={btnPrimary}>
            Empezar con la cita 1
            <ArrowIcon className="size-4 transition-transform group-hover:translate-x-0.5" />
          </a>
          <p className="text-sm text-white/45">
            La cita 1 no tiene costo y no te compromete a nada.
          </p>
        </Reveal>
      </Container>
    </section>
  );
}
