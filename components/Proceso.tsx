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
   solo la lista de pasos, una línea cada uno (las maquetas viven en
   /como-trabajamos). */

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
      <div className="grid h-full grid-cols-1 grid-rows-[auto_minmax(0,1fr)] gap-3 sm:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] sm:grid-rows-1">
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
          {/* WhatsApp (en celular no cabe: se oculta) */}
          <div className="mt-auto max-sm:hidden">
            <div className="max-w-[95%] rounded-2xl rounded-bl-sm bg-[#17382a] px-3 py-2 text-[12.5px] leading-snug text-white/85">
              Oye, ¿tienen 12 cajas del A-104? Es para hoy 🙏
              <span className="ml-2 align-middle text-[10px] text-[#8fd3a8]">✓✓</span>
            </div>
            <p className="mt-1.5 pl-1 text-[11px] text-white/35">
              pedido por WhatsApp · se captura a mano
            </p>
          </div>
        </div>
        {/* Hallazgos: encabezado con contador y una fila por cifra */}
        <div className="flex min-h-0 flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.03]">
          <div className="flex items-center justify-between gap-2 border-b border-white/[0.06] px-3 py-2">
            <p className="text-[12px] font-medium text-white/75">Lo que encontramos</p>
            <span className="shrink-0 rounded-full bg-[#ff6b6b]/12 px-2 py-0.5 text-[10.5px] font-medium text-[#ff8a8a]">
              {cifras.length} fugas
            </span>
          </div>
          <ul className="grid flex-1 grid-cols-3 divide-x divide-white/[0.06] sm:flex sm:flex-col sm:divide-x-0 sm:divide-y">
            {cifras.map(([n, t]) => (
              <li key={t} className="flex min-w-0 flex-1 flex-col justify-start px-2.5 py-2 sm:justify-center sm:px-3">
                <span className="font-display text-[1.55rem] leading-none font-medium tracking-[-0.03em] text-white tabular-nums">
                  {n}
                </span>
                <span className="mt-1 flex items-start gap-1.5 text-[11.5px] leading-snug text-white/50">
                  <span aria-hidden className="mt-[5px] size-1.5 shrink-0 rounded-full bg-[#ff8a8a] max-sm:hidden" />
                  {t}
                </span>
              </li>
            ))}
          </ul>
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

type Paso = {
  title: string;
  desc: string;
  card: ReactNode;
  /** Cita del proceso comercial (solo los tres primeros pasos). */
  cita?: string;
  quien: string;
  entrega: string;
  icono: keyof typeof ICONOS_PASO;
};

/* Íconos de trazo (24×24) para cada paso; se dibujan dentro de un círculo. */
const ICONOS_PASO = {
  lupa: (
    <>
      <circle cx="11" cy="11" r="6.5" />
      <path d="m20 20-4.2-4.2M8.5 11h5M11 8.5v5" />
    </>
  ),
  mapa: (
    <>
      <rect x="9" y="3.5" width="6" height="5" rx="1.4" />
      <rect x="3" y="15.5" width="6" height="5" rx="1.4" />
      <rect x="15" y="15.5" width="6" height="5" rx="1.4" />
      <path d="M12 8.5v3.5M6 15.5V12h12v3.5" />
    </>
  ),
  firma: (
    <>
      <path d="M14 3.5H7.5a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h9a2 2 0 0 0 2-2V8z" />
      <path d="M14 3.5V8h4.5M8.5 16c1-1.6 1.9-2.4 2.6-2.4 1 0 .6 2 1.6 2 .7 0 1.2-.8 2.8-1.6" />
    </>
  ),
  prototipo: (
    <>
      <rect x="3" y="4" width="18" height="13" rx="2" />
      <path d="M3 8h18M8 21h8M12 17v4M7 11.5h5M7 13.5h3" />
    </>
  ),
  soporte: (
    <>
      <path d="M4 13v-1a8 8 0 0 1 16 0v1" />
      <rect x="3" y="13" width="4" height="6" rx="1.6" />
      <rect x="17" y="13" width="4" height="6" rx="1.6" />
      <path d="M19 19c0 1.4-1.6 2-4 2h-2" />
    </>
  ),
};

const PASOS: Paso[] = [
  {
    title: "Diagnóstico",
    desc: "Nos cuentas tu caos. Entendemos cómo opera tu negocio hoy y qué te está costando.",
    card: <MockDiagnostico />,
    cita: "Cita 1 · 30 min",
    quien: "Tú y quien opera: mostrador, almacén o ruta.",
    entrega: "Un diagnóstico claro de qué te está costando el desorden.",
    icono: "lupa",
  },
  {
    title: "Propuesta",
    desc: "Te mostramos el mapa del sistema: módulos, orden de construcción y lo que no hace falta.",
    card: <MockPropuesta />,
    cita: "Cita 2",
    quien: "Tú y tu equipo clave, con nosotros.",
    entrega: "El mapa del sistema por módulos y su orden de construcción.",
    icono: "mapa",
  },
  {
    title: "Alcance firmado",
    desc: "Lo que entra y lo que no, por escrito y firmado por ambos. Cero sorpresas.",
    card: <MockAlcance />,
    cita: "Cita 3",
    quien: "Tú y wicode, por escrito.",
    entrega: "El alcance firmado: lo que entra y lo que no.",
    icono: "firma",
  },
  {
    title: "Prototipo",
    desc: "Plan validado por Operaciones. Ves el sistema antes de que exista, con 2 rondas de corrección.",
    card: <MockPrototipo />,
    quien: "Operaciones y quienes van a usar el sistema.",
    entrega: "Pantallas navegables, con 2 rondas de corrección.",
    icono: "prototipo",
  },
  {
    title: "Entrega y soporte",
    desc: "Capacitamos a tu equipo y nos quedamos: errores se corrigen, cambios se cotizan.",
    card: <MockSoporte />,
    quien: "Todo tu equipo, con capacitación incluida.",
    entrega: "Soporte con folios y tiempos de respuesta por escrito.",
    icono: "soporte",
  },
];

/* ---------- Variante en una columna (página /como-trabajamos) ----------
   Abre la página: titular centrado como h1 y, debajo, un panel por paso en
   una sola columna. Cada panel tiene el texto (ícono, cita, título, quién
   participa y qué te llevas) y la tarjeta ilustrativa; los lados se alternan
   en escritorio y un conector une los paneles. Sin pista de scroll ni 3D. */

export function ProcesoColumna() {
  const n = PASOS.length;
  return (
    <section id="como" className="relative scroll-mt-24">
      <Container className="pt-14 pb-20 sm:pt-20 sm:pb-24 lg:pt-24 lg:pb-28">
        <SectionHeader
          as="h1"
          eyebrow="Cómo trabajamos"
          title="Tres citas, un alcance firmado y cero sorpresas."
          description="Los pasos 1 a 3 son las tres citas: diagnóstico, propuesta y alcance firmado, antes de escribir una línea de código. Después, prototipo, entrega y soporte por escrito."
        />
        <ol className="mt-14 sm:mt-20">
          {PASOS.map((s, i) => {
            const invertido = i % 2 === 1;
            return (
              <li key={s.title}>
                <Reveal>
                  <article className="relative overflow-hidden rounded-[32px] border border-white/[0.08] bg-[#111110]">
                    <div className="grid lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
                      {/* ---- texto ---- */}
                      <div className={`relative flex flex-col p-7 sm:p-10 lg:p-12 ${invertido ? "lg:order-2" : ""}`}>
                        {/* número grande decorativo */}
                        <span
                          aria-hidden
                          className="font-display pointer-events-none absolute -top-4 right-5 text-[8rem] leading-none font-medium tracking-[-0.06em] text-white/[0.035] select-none sm:text-[11rem] lg:right-8"
                        >
                          {i + 1}
                        </span>

                        <div className="relative flex flex-wrap items-center gap-3">
                          <span className="grid size-12 place-items-center rounded-full bg-accent/12 text-accent ring-1 ring-accent/25">
                            <svg
                              viewBox="0 0 24 24"
                              className="size-[22px]"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="1.7"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              aria-hidden
                            >
                              {ICONOS_PASO[s.icono]}
                            </svg>
                          </span>
                          <span className="text-sm text-white/45">
                            Paso {i + 1} de {n}
                          </span>
                          {s.cita && (
                            <span className="rounded-full bg-white/[0.06] px-3 py-1 text-xs font-medium text-white/75 ring-1 ring-white/10">
                              {s.cita}
                            </span>
                          )}
                        </div>

                        <h2 className="font-display relative mt-7 text-[clamp(2rem,3.6vw,3rem)] leading-[1.02] font-medium tracking-[-0.035em] text-white">
                          {s.title}
                        </h2>
                        <p className="relative mt-4 max-w-[42ch] text-base leading-relaxed text-pretty text-white/60 sm:text-[17px]">
                          {s.desc}
                        </p>

                        <dl className="relative mt-8 grid gap-5 border-t border-white/[0.08] pt-6 sm:grid-cols-2 lg:mt-auto lg:grid-cols-1 xl:grid-cols-2">
                          <div>
                            <dt className="text-sm text-white/40">Quién participa</dt>
                            <dd className="mt-1.5 text-[15px] leading-snug text-white/85">{s.quien}</dd>
                          </div>
                          <div>
                            <dt className="text-sm text-white/40">Qué te llevas</dt>
                            <dd className="mt-1.5 flex items-start gap-2 text-[15px] leading-snug text-white/85">
                              <CheckIcon className="mt-0.5 size-4 shrink-0 text-accent" />
                              {s.entrega}
                            </dd>
                          </div>
                        </dl>
                      </div>

                      {/* ---- tarjeta ilustrativa ---- */}
                      <div
                        className={`relative border-t border-white/[0.06] bg-[radial-gradient(70%_60%_at_50%_45%,color-mix(in_oklab,var(--accent)_16%,transparent),transparent_75%)] p-4 sm:p-8 lg:border-t-0 lg:p-10 ${
                          invertido ? "lg:order-1 lg:border-r" : "lg:border-l"
                        }`}
                      >
                        <div aria-hidden className="h-[22rem] sm:h-[26rem] lg:h-full lg:min-h-[28rem]">
                          {s.card}
                        </div>
                      </div>
                    </div>
                  </article>
                </Reveal>

                {/* conector entre pasos */}
                {i < n - 1 && (
                  <div aria-hidden className="flex flex-col items-center py-2">
                    <span className="h-10 w-px bg-gradient-to-b from-accent/50 to-white/[0.06] sm:h-14" />
                    <span className="size-1.5 rounded-full bg-accent/70" />
                    <span className="h-10 w-px bg-gradient-to-b from-white/[0.06] to-accent/50 sm:h-14" />
                  </div>
                )}
              </li>
            );
          })}
        </ol>
      </Container>
    </section>
  );
}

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
          <Container className="grid grid-cols-1 gap-12 py-20 sm:py-24 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:items-center lg:gap-16 lg:py-0 xl:gap-20">
            {/* Izquierda: titular + pasos */}
            <div>
              <SectionHeader
                align="left"
                eyebrow="Cómo trabajamos"
                title="Tres citas, un alcance firmado y cero sorpresas."
                description="Los pasos 1 a 3 son las tres citas, antes de escribir una línea de código."
              />
              <ol className="mt-10 flex flex-col xl:mt-12">
                {PASOS.map((s, i) => {
                  const on = i === active;
                  return (
                    <li key={s.title}>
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
                          {s.cita && (
                            <span className="rounded-full bg-white/[0.06] px-2.5 py-0.5 text-xs font-medium text-white/60 ring-1 ring-white/10">
                              {s.cita.split(" · ")[0]}
                            </span>
                          )}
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
              <a
                href="/como-trabajamos"
                className="mt-6 inline-flex items-center gap-1.5 pl-9 text-sm font-medium text-white/70 transition-colors hover:text-white"
              >
                Ver cada paso a detalle
                <ArrowIcon className="size-4" />
              </a>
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
    </section>
  );
}
