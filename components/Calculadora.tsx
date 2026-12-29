"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import SectionHeader from "./SectionHeader";
import Reveal from "./Reveal";
import ScrubField from "./ScrubField";
import RubberSegment from "./RubberSegment";
import GradientASCII from "./GradientASCII";
import { ArrowIcon, Container, btnGhost, btnPrimary } from "./ui";
import HeavyEffect from "./HeavyEffect";
import { site } from "@/lib/site";
import { track } from "@/lib/tracking";
import {
  WICODE_LOGO_PATHS,
  WICODE_LOGO_RATIO,
  WICODE_LOGO_VIEWBOX,
} from "@/lib/wicodeLogo";

/* 9.1 Calculadora "¿Cuánto te cuesta el desorden?" — formato estimador.
   Reglas del brief: solo usa los datos del visitante, muestra la fórmula y
   no promete ahorros ni porcentajes. Todo se calcula en el navegador.
   Siempre se calcula en pesos; las horas se muestran como referencia debajo. */

const fmt = (n: number) => Math.round(n).toLocaleString("es-MX");

type PresetKey = "taller" | "distribuidora" | "despacho" | "comercio" | "custom";
const PRESETS: { k: PresetKey; label: string; personas?: number; horas?: number }[] = [
  { k: "taller", label: "Taller", personas: 6, horas: 5 },
  { k: "distribuidora", label: "Distribuidora", personas: 18, horas: 6 },
  { k: "despacho", label: "Despacho", personas: 10, horas: 4 },
  { k: "comercio", label: "Comercio", personas: 12, horas: 5 },
  { k: "custom", label: "Personalizado" },
];

type PeriodKey = "semana" | "mes" | "trimestre" | "anio" | "tres";
const PERIODS: { k: PeriodKey; label: string; short: string; weeks: number }[] = [
  { k: "semana", label: "Esta semana", short: "a la semana", weeks: 1 },
  { k: "mes", label: "Este mes", short: "al mes", weeks: 52 / 12 },
  { k: "trimestre", label: "Este trimestre", short: "al trimestre", weeks: 13 },
  { k: "anio", label: "Este año", short: "al año", weeks: 52 },
  { k: "tres", label: "En 3 años, si nada cambia", short: "en 3 años", weeks: 156 },
];

/* El número "se ordena": los dígitos llegan revueltos y se acomodan. */
function useOrderedText(target: string, duration = 480) {
  const [text, setText] = useState(target);
  const raf = useRef(0);
  useEffect(() => {
    const reduce =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setText(target);
      return;
    }
    const chars = target.split("");
    const start = performance.now();
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / duration);
      setText(
        chars
          .map((c, i) => {
            if (!/\d/.test(c)) return c;
            const settle = ((i + 1) / chars.length) * 0.85;
            return p >= settle ? c : String(Math.floor(Math.random() * 10));
          })
          .join(""),
      );
      if (p < 1) raf.current = requestAnimationFrame(tick);
    };
    cancelAnimationFrame(raf.current);
    raf.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf.current);
  }, [target, duration]);
  return text;
}

async function drawLogo(ctx: CanvasRenderingContext2D, x: number, y: number, width: number, color: string) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${WICODE_LOGO_VIEWBOX}" fill="${color}">${WICODE_LOGO_PATHS.map(
    (d) => `<path d="${d}"/>`,
  ).join("")}</svg>`;
  const img = new Image();
  img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
  await img.decode();
  ctx.drawImage(img, x, y, width, width * WICODE_LOGO_RATIO);
}

export default function Calculadora({
  extra,
  compacta = false,
}: {
  /** Bloque opcional bajo los botones (p. ej. "Recibe tu resultado por correo" en /calculadora). */
  extra?: (v: { preset: string; personas: number; horas: number; costo: number }) => ReactNode;
  /** Home: solo el resultado anual y los tres controles; el detalle vive en /calculadora. */
  compacta?: boolean;
} = {}) {
  const [preset, setPreset] = useState<PresetKey>("comercio");
  const [personas, setPersonas] = useState(12);
  const [horas, setHoras] = useState(5);
  const [costo, setCosto] = useState(150);
  const [period, setPeriod] = useState<PeriodKey>("anio");
  const [sharing, setSharing] = useState(false);

  /* "Ver el detalle" desde la home trae los valores en la URL: se respetan. */
  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const num = (k: string, min: number, max: number) => {
      const v = Number(q.get(k));
      return Number.isFinite(v) && v >= min && v <= max ? v : null;
    };
    const p = num("personas", 1, 150);
    const h = num("horas", 0.5, 20);
    const c = num("costo", 50, 1500);
    /* lectura única de la URL al montar (no existe en el servidor) */
    /* eslint-disable react-hooks/set-state-in-effect */
    if (p !== null) setPersonas(p);
    if (h !== null) setHoras(h);
    if (c !== null) setCosto(c);
    const pr = q.get("preset");
    if (pr && PRESETS.some((x) => x.k === pr)) setPreset(pr as PresetKey);
    /* eslint-enable react-hooks/set-state-in-effect */
  }, []);

  /* Evento "Calculadora usada": la primera vez que el visitante mueve algo. */
  const [usada, setUsada] = useState(false);
  const marcarUso = () => {
    if (usada) return;
    setUsada(true);
    track("calculadora_usada", { page: window.location.pathname });
  };

  const applyPreset = (k: string) => {
    marcarUso();
    setPreset(k as PresetKey);
    const p = PRESETS.find((x) => x.k === k);
    if (p?.personas) setPersonas(p.personas);
    if (p?.horas) setHoras(p.horas);
  };
  // Cualquier ajuste manual marca "Personalizado".
  const custom = (setter: (v: number) => void) => (v: number) => {
    marcarUso();
    setter(v);
    setPreset("custom");
  };

  const semanal = personas * horas;
  const horasDe = (weeks: number) => semanal * weeks;
  const pesosDe = (weeks: number) => horasDe(weeks) * costo;
  const sel = PERIODS.find((p) => p.k === period)!;
  const maxVal = pesosDe(PERIODS[PERIODS.length - 1].weeks);

  const bigText = useOrderedText(fmt(pesosDe(sel.weeks)));

  async function compartir() {
    setSharing(true);
    track("resultado_compartido", { via: "imagen", page: window.location.pathname });
    try {
      const W = 1080, H = 1350;
      const canvas = document.createElement("canvas");
      canvas.width = W;
      canvas.height = H;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      const sans =
        getComputedStyle(document.documentElement).getPropertyValue("--font-inter").trim() || "Inter, system-ui";
      ctx.fillStyle = "#0a0a09";
      ctx.fillRect(0, 0, W, H);
      const blobs: [number, number, string][] = [
        [W * 0.25, H * 0.3, "rgba(132,94,255,0.5)"],
        [W * 0.8, H * 0.35, "rgba(92,157,255,0.5)"],
        [W * 0.7, H * 0.85, "rgba(255,150,110,0.4)"],
      ];
      for (const [bx, by, c] of blobs) {
        const g = ctx.createRadialGradient(bx, by, 10, bx, by, 520);
        g.addColorStop(0, c);
        g.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, W, H);
      }
      // tarjeta
      const px = 90, py = 150, pw = 900, ph = 1050, r = 48;
      ctx.fillStyle = "#121211";
      ctx.beginPath();
      ctx.roundRect(px, py, pw, ph, r);
      ctx.fill();
      ctx.strokeStyle = "rgba(255,255,255,0.1)";
      ctx.lineWidth = 2;
      ctx.stroke();

      const L = px + 72, R = px + pw - 72;
      ctx.fillStyle = "#f6f5f2";
      ctx.font = `500 30px ${sans}`;
      ctx.fillText("Costo estimado del desorden", L, py + 110);
      ctx.globalAlpha = 0.55;
      ctx.font = `400 24px ${sans}`;
      ctx.fillText("Con los números de mi equipo · sin promesas de ahorro", L, py + 150);
      ctx.globalAlpha = 1;

      ctx.font = `500 120px ${sans}`;
      ctx.textAlign = "right";
      ctx.fillText(`$${fmt(pesosDe(sel.weeks))}`, R, py + 330);
      ctx.globalAlpha = 0.6;
      ctx.font = `400 26px ${sans}`;
      ctx.fillText(`≈ ${fmt(horasDe(sel.weeks))} horas perdidas ${sel.short} · ${personas} personas`, R, py + 380);
      ctx.globalAlpha = 1;
      ctx.textAlign = "left";

      // filas
      let y = py + 470;
      ctx.strokeStyle = "rgba(255,255,255,0.08)";
      ctx.beginPath();
      ctx.moveTo(L, y - 40);
      ctx.lineTo(R, y - 40);
      ctx.stroke();
      for (const p of PERIODS) {
        const v = pesosDe(p.weeks);
        const isSel = p.k === period;
        if (isSel) {
          ctx.fillStyle = "rgba(255,255,255,0.05)";
          ctx.beginPath();
          ctx.roundRect(L - 24, y - 44, R - L + 48, 76, 18);
          ctx.fill();
        }
        ctx.fillStyle = "#f6f5f2";
        ctx.globalAlpha = isSel ? 1 : 0.8;
        ctx.font = `${isSel ? 500 : 400} 26px ${sans}`;
        ctx.fillText(p.label, L, y);
        ctx.textAlign = "right";
        ctx.fillText(`$${fmt(v)}`, R, y);
        ctx.textAlign = "left";
        ctx.globalAlpha = 1;
        // barra
        const bx = L + 330, bw = R - 220 - bx;
        ctx.fillStyle = "rgba(255,255,255,0.08)";
        ctx.fillRect(bx, y - 14, bw, 8);
        ctx.fillStyle = isSel ? "#5c9dff" : "rgba(255,255,255,0.3)";
        ctx.fillRect(bx, y - 14, Math.max(8, (bw * v) / maxVal), 8);
        y += 92;
      }

      ctx.fillStyle = "#f6f5f2";
      ctx.globalAlpha = 0.5;
      ctx.font = `400 22px ${sans}`;
      ctx.fillText(
        `${personas} personas × ${horas} h/semana × $${costo}/h · solo mis datos`,
        L,
        py + ph - 110,
      );
      ctx.globalAlpha = 1;
      await drawLogo(ctx, L, py + ph - 80, 150, "#f6f5f2");
      ctx.globalAlpha = 0.5;
      ctx.textAlign = "right";
      ctx.fillText("wicode.com.mx", R, py + ph - 52);
      ctx.globalAlpha = 1;

      const blob = await new Promise<Blob | null>((res) => canvas.toBlob(res, "image/png"));
      if (!blob) return;
      const file = new File([blob], "desorden-wicode.png", { type: "image/png" });
      if (typeof navigator.canShare === "function" && navigator.canShare({ files: [file] })) {
        try {
          await navigator.share({
            files: [file],
            title: "¿Cuánto te cuesta el desorden?",
            text: `Mi equipo pierde $${fmt(pesosDe(52))} al año en desorden. Calcula el tuyo en wicode.`,
          });
          return;
        } catch {
          /* cancelado */
        }
      }
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = file.name;
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 1500);
    } finally {
      setSharing(false);
    }
  }

  return (
    <section id="calc" className="relative scroll-mt-24 overflow-hidden py-20 sm:py-24 lg:py-32">
      {/* Fondo ASCII con degradado (ReactBits GradientASCII), muy tenue */}
      <HeavyEffect className="pointer-events-none absolute inset-0 opacity-[0.14] [mask-image:linear-gradient(to_bottom,transparent,black_14%,black_86%,transparent)]">
        <GradientASCII
          colors={["#1e3fd8", "#5c9dff", "#76acff", "#a5d8ff"]}
          shape="horizon"
          characters=" =+xX0S8#@"
          cellSize={18}
          density={0.8}
          glow={0.15}
          grain={0.04}
          speed={0.6}
          mouseInteraction={false}
          clickEffect="none"
          dpr={1}
          style={{ width: "100%", height: "100%" }}
        />
      </HeavyEffect>
      <Container className="relative z-10">
        <SectionHeader
          eyebrow="Calculadora"
          align="center"
          className="mx-auto"
          title="¿Cuánto te cuesta el desorden?"
          description="Mueve tres cosas y conviértelo en pesos. Horas que se van en buscar información, capturar dos veces, corregir errores o perseguir pendientes por WhatsApp."
        />

        <Reveal delay={120} className="mt-12 lg:mt-14">
          <div className="mx-auto max-w-[640px] rounded-[28px] border border-white/[0.08] bg-[#121211] p-6 sm:p-8">
            {/* resultado: pesos arriba, horas debajo */}
            <div className="text-center">
              <p className="text-[15px] font-medium text-white/60">
                {compacta ? "Costo estimado del desorden al año" : "Costo estimado del desorden"}
              </p>
              <p className="font-display mt-3 text-[clamp(2.75rem,10vw,4.25rem)] leading-[0.95] font-medium tracking-[-0.045em] text-white tabular-nums">
                ${bigText}
              </p>
              <p className="mt-2 text-[15px] text-white/50">
                ≈ {fmt(horasDe(sel.weeks))} horas perdidas {sel.short} · tu equipo
              </p>
            </div>

            {/* giro / tipo de negocio (solo en la versión completa) */}
            {!compacta && (
            <div className="mt-8">
              <p className="mb-2 text-sm text-white/45">Giro de tu negocio</p>
              <RubberSegment
                ariaLabel="Giro de tu negocio"
                options={PRESETS.map((p) => ({ value: p.k, label: p.label }))}
                value={preset}
                onChange={applyPreset}
              />
            </div>
            )}

            {/* campos: arrastra o toca para escribir */}
            <div className="mt-8 grid gap-3">
              <ScrubField
                label="Personas en tu equipo"
                value={personas}
                min={1}
                max={150}
                step={1}
                onChange={custom(setPersonas)}
              />
              <ScrubField
                label="Horas perdidas / semana"
                value={horas}
                min={0.5}
                max={20}
                step={0.5}
                format={(v) => `${v} h`}
                onChange={custom(setHoras)}
              />
              <ScrubField
                label="Costo por hora"
                value={costo}
                min={50}
                max={1500}
                step={10}
                format={(v) => `$${fmt(v)}`}
                onChange={custom(setCosto)}
              />
            </div>
            <p className="mt-3 text-[13px] text-white/35">
              Arrastra los valores de lado a lado, o tócalos para escribir.
            </p>

            {!compacta && (<>
            <div className="my-8 h-px bg-white/[0.08]" />

            {/* comparativa por horizonte, en pesos (horas como referencia) */}
            <div className="flex items-center justify-between text-sm text-white/45">
              <span>Horizonte</span>
              <span>Pesos perdidos</span>
            </div>
            <ul className="mt-3 flex flex-col gap-1">
              {PERIODS.map((p, i) => {
                const v = pesosDe(p.weeks);
                const isSel = p.k === period;
                return (
                  <li key={p.k}>
                    <button
                      type="button"
                      onClick={() => setPeriod(p.k)}
                      aria-pressed={isSel}
                      className={`block w-full rounded-2xl px-3 py-2.5 text-left transition-colors ${
                        isSel ? "bg-white/[0.06] pb-6" : "hover:bg-white/[0.03]"
                      }`}
                    >
                      <span className="flex items-center gap-3">
                        <span className="text-sm text-white/35 tabular-nums">{i + 1}</span>
                        <span
                          className={`min-w-0 flex-1 truncate text-[15px] ${isSel ? "font-medium text-white" : "text-white/80"}`}
                        >
                          {p.label}
                        </span>
                        <span className="shrink-0 text-right">
                          <span
                            className={`block text-[15px] tabular-nums ${isSel ? "font-medium text-white" : "text-white/75"}`}
                          >
                            ${fmt(v)}
                          </span>
                          <span className="block text-xs text-white/35 tabular-nums">
                            {fmt(horasDe(p.weeks))} h
                          </span>
                        </span>
                      </span>
                      <span className="mt-2 block h-1 overflow-hidden rounded-full bg-white/[0.08]">
                        <span
                          className={`block h-full rounded-full transition-[width] duration-500 ease-out ${
                            isSel ? "bg-accent" : "bg-white/30"
                          }`}
                          style={{ width: `${Math.max(2, (v / maxVal) * 100)}%` }}
                        />
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>

            <div className="my-8 h-px bg-white/[0.08]" />

            {/* pie, en pesos */}
            <div className="grid grid-cols-2 gap-6 sm:grid-cols-4">
              {[
                { l: "Persona al año", v: `$${fmt(horas * 52 * costo)}` },
                { l: "Por semana", v: `$${fmt(semanal * costo)}` },
                { l: "Por día hábil", v: `$${fmt((semanal / 5) * costo)}` },
                { l: "Semanas al año", v: "52" },
              ].map((s) => (
                <div key={s.l}>
                  <p className="text-sm text-white/45">{s.l}</p>
                  <p className="mt-1 text-xl font-medium text-white tabular-nums">{s.v}</p>
                </div>
              ))}
            </div>
            <p className="mt-6 text-sm leading-relaxed text-white/45">
              Fórmula: {personas} personas × {horas} h a la semana × semanas del horizonte ×
              ${fmt(costo)} por hora. Solo usamos los datos que tú metes, no prometemos ahorros
              ni porcentajes. Se calcula en tu navegador; no se envía nada.
            </p>
            </>)}

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={`${site.agendaUrl}?origen=calc&preset=${preset}&personas=${personas}&horas=${horas}&costo=${costo}`}
                className={btnPrimary}
              >
                Ordena esas horas
                <ArrowIcon className="size-4 transition-transform group-hover:translate-x-0.5" />
              </a>
              <button
                type="button"
                onClick={compartir}
                disabled={sharing}
                className={`${btnGhost} disabled:opacity-60`}
              >
                {sharing ? "Preparando…" : "Compartir resultado"}
              </button>
              {compacta && (
                <a
                  href={`/calculadora?preset=${preset}&personas=${personas}&horas=${horas}&costo=${costo}`}
                  className="inline-flex h-12 items-center gap-1.5 px-2 text-sm font-medium text-white/70 transition-colors hover:text-white"
                >
                  Ver el detalle
                  <ArrowIcon className="size-4" />
                </a>
              )}
            </div>
            {extra?.({ preset, personas, horas, costo })}
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
