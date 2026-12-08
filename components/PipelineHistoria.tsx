"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { Container } from "./ui";
import WiOrbe from "./WiOrbe";

/* Historia de wicode como pipeline (página Nosotros).
   Tres etapas conectadas: el Excel que ya no cierra → el método (con sus
   herramientas alrededor) → los negocios en producción. Abajo, tres pestañas;
   la activa resalta su etapa en el diagrama, un pulso recorre el conector y
   una barra de progreso avanza sola al siguiente paso. Se pausa fuera de
   pantalla y con movimiento reducido no avanza sola. En celular el diagrama
   se apila en vertical. */

const PASOS = [
  {
    t: "Empezamos arreglando Excel ajenos",
    d: "Los primeros clientes llegaron con hojas que ya no cerraban. Entendimos que el problema no era el Excel: era que el negocio había crecido más rápido que su orden.",
    etiqueta: "Antes · inventario_FINAL_v3.xlsx",
  },
  {
    t: "Del Excel al sistema",
    d: "Aprendimos a levantar el proceso con quien lo opera, a construir por módulos y a firmar el alcance antes de programar. Esa forma de trabajar es hoy nuestras tres citas.",
    etiqueta: "Método · tres citas",
  },
  {
    t: "Doce negocios en producción",
    d: "Rastros, distribuidoras, transportistas, farmacias, aseguradoras. Cada sistema distinto; el método, el mismo.",
    etiqueta: "Hoy · 12 sistemas en producción",
  },
];

const DURACION = 6000; // ms por paso

/* ---------- piezas ---------- */

function IconoArchivo({ className = "size-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M14 3.5H7.5a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h9a2 2 0 0 0 2-2V8z" />
      <path d="M14 3.5V8h4.5M9 13h6M9 16.5h4" />
    </svg>
  );
}

function Flecha({ className = "size-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

function Check({ className = "size-3.5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="m5 12.5 4.5 4.5L19 7.5" />
    </svg>
  );
}

/* Tarjeta de entrada o salida; con `on` se ilumina con el acento. */
function Tarjeta({ on, children, className = "" }: { on: boolean; children: ReactNode; className?: string }) {
  return (
    <div
      className={`relative w-full max-w-[280px] rounded-[16px] border bg-[#141413] transition-[border-color,box-shadow] duration-500 ${
        on
          ? "border-accent shadow-[0_0_0_4px_color-mix(in_oklab,var(--accent)_14%,transparent),0_24px_60px_-30px_color-mix(in_oklab,var(--accent)_60%,transparent)]"
          : "border-white/[0.1]"
      } ${className}`}
    >
      {children}
    </div>
  );
}

/* Conector punteado con un pulso que lo recorre cuando `on`. */
function Conector({ on }: { on: boolean }) {
  return (
    <div aria-hidden className="relative h-12 w-px shrink-0 self-center lg:h-0 lg:w-auto lg:min-w-8 lg:flex-1">
      <span className="absolute border-white/20 max-lg:inset-y-0 max-lg:left-0 max-lg:border-l max-lg:border-dashed lg:inset-x-0 lg:top-1/2 lg:border-t lg:border-dashed" />
      {on && (
        <>
          <span className="pipe-pulse-x absolute top-1/2 hidden size-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent shadow-[0_0_12px_3px_color-mix(in_oklab,var(--accent)_70%,transparent)] lg:block" />
          <span className="pipe-pulse-y absolute left-0 size-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent shadow-[0_0_12px_3px_color-mix(in_oklab,var(--accent)_70%,transparent)] lg:hidden" />
        </>
      )}
    </div>
  );
}

function Chip({ on, children, className = "" }: { on: boolean; children: ReactNode; className?: string }) {
  return (
    <span
      className={`absolute inline-flex h-8 items-center gap-1.5 rounded-lg border px-2.5 text-[12.5px] whitespace-nowrap transition-colors duration-500 ${
        on ? "border-accent/50 bg-accent/10 text-white" : "border-white/[0.12] bg-[#141413] text-white/65"
      } ${className}`}
    >
      {children}
    </span>
  );
}

/* El método: el hub al centro y sus herramientas alrededor (300×232 fijos). */
function Metodo({ on }: { on: boolean }) {
  const linea = on ? "stroke-accent/60" : "stroke-white/20";
  return (
    <div className="relative mx-auto h-[232px] w-[300px] shrink-0">
      <svg aria-hidden viewBox="0 0 300 232" className="absolute inset-0 size-full" fill="none">
        <path d="M66 44v42q0 14 14 14h38" className={`${linea} transition-colors duration-500`} />
        <path d="M246 44v42q0 14-14 14h-50" className={`${linea} transition-colors duration-500`} />
        <path d="M150 148v26" className={`${linea} transition-colors duration-500`} />
      </svg>
      <Chip on={on} className="top-3 left-0">
        <svg viewBox="0 0 24 24" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" aria-hidden>
          <circle cx="11" cy="11" r="6" />
          <path d="m20 20-4-4" />
        </svg>
        Levantar el proceso
      </Chip>
      <Chip on={on} className="top-3 right-0">
        <svg viewBox="0 0 24 24" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <rect x="4" y="4" width="7" height="7" rx="1.5" />
          <rect x="13" y="4" width="7" height="7" rx="1.5" />
          <rect x="4" y="13" width="7" height="7" rx="1.5" />
          <rect x="13" y="13" width="7" height="7" rx="1.5" />
        </svg>
        Por módulos
      </Chip>
      {/* hub */}
      <div
        className={`absolute top-[84px] left-[118px] grid size-16 place-items-center rounded-2xl border bg-[#141413] transition-[border-color,box-shadow] duration-500 ${
          on
            ? "border-accent shadow-[0_0_0_4px_color-mix(in_oklab,var(--accent)_14%,transparent)]"
            : "border-white/[0.14]"
        }`}
      >
        <WiOrbe size={46} state={on ? "speaking" : "listening"} />
        <span className={`absolute top-1.5 right-1.5 size-1.5 rounded-full transition-colors ${on ? "bg-accent" : "bg-white/25"}`} />
      </div>
      <Chip on={on} className="top-[174px] left-1/2 -translate-x-1/2">
        Alcance firmado
        <Check className={`size-3.5 ${on ? "text-accent" : "text-white/40"}`} />
      </Chip>
      <p className="absolute inset-x-0 bottom-0 text-center text-[11px] font-medium tracking-[0.14em] text-white/35 uppercase">
        El método
      </p>
    </div>
  );
}

/* ---------- sección ---------- */

export default function PipelineHistoria() {
  const [paso, setPaso] = useState(0);
  const [visible, setVisible] = useState(false);
  const [reduce, setReduce] = useState(false);
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduce(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    const el = ref.current;
    const io = el ? new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.25 }) : null;
    if (el && io) io.observe(el);
    return () => {
      mq.removeEventListener("change", sync);
      io?.disconnect();
    };
  }, []);

  const corriendo = visible && !reduce;
  const siguiente = () => setPaso((p) => (p + 1) % PASOS.length);

  return (
    <section ref={ref} aria-labelledby="historia-titulo" className="py-20 sm:py-24 lg:py-28">
      <Container>
        {/* encabezado */}
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <h2
            id="historia-titulo"
            className="font-display text-[clamp(2.1rem,4.6vw,3.6rem)] leading-[1.04] font-medium tracking-[-0.035em] text-white"
          >
            Un Excel roto.
            <br />
            Un método que se repite.
          </h2>
          <p className="text-[15px] leading-relaxed text-white/50 lg:pb-2 lg:text-right">
            El caos se vuelve proceso.
            <br />
            El proceso se vuelve sistema.
          </p>
        </div>

        {/* diagrama */}
        <div className="mt-10 border-t border-white/[0.1] bg-[#111110] bg-[radial-gradient(rgba(255,255,255,0.045)_1px,transparent_1px)] [background-size:22px_22px] sm:mt-12">
          <div className="flex flex-col items-center px-4 py-10 sm:px-8 lg:flex-row lg:px-14 lg:py-16 xl:px-20">
            {/* entrada */}
            <Tarjeta on={paso === 0}>
              <div className="p-5">
                <p className="flex items-center gap-2 text-[13px] text-white/50">
                  <IconoArchivo className="size-4 text-[#3ecf8e]" />
                  inventario_FINAL_v3.xlsx
                  <span className={`ml-auto size-1.5 rounded-full transition-colors ${paso === 0 ? "bg-accent" : "bg-white/20"}`} />
                </p>
                <p className="mt-5 text-[19px] leading-snug text-white/75">
                  ¿Por qué el inventario <span className="text-white">ya no cierra?</span>
                </p>
              </div>
              <div className="flex items-center justify-between border-t border-white/[0.08] px-5 py-3 text-[11px] font-medium tracking-[0.12em] text-white/40 uppercase">
                Un negocio que creció
                <Flecha className="size-4 text-white/50" />
              </div>
            </Tarjeta>

            <Conector on={paso === 0 || paso === 1} />
            <Metodo on={paso === 1} />
            <Conector on={paso === 1 || paso === 2} />

            {/* salida */}
            <Tarjeta on={paso === 2}>
              <div className="p-5">
                <p className="flex items-center gap-2 text-[13px] text-white/50">
                  <IconoArchivo className="size-4" />
                  sistema-wicode
                  <Check className={`ml-auto size-4 transition-colors ${paso === 2 ? "text-accent" : "text-white/30"}`} />
                </p>
                <p className="mt-5 text-[19px] leading-snug font-medium text-white">Doce negocios en orden.</p>
                <ol className="mt-4 flex flex-col gap-2.5 text-[13.5px] text-white/70">
                  {["Rastros y distribuidoras", "Transportistas y farmacias", "Aseguradoras y más"].map((x, i) => (
                    <li key={x} className="flex items-center gap-3">
                      <span className={`text-xs tabular-nums transition-colors ${paso === 2 ? "text-accent" : "text-white/35"}`}>
                        {i + 1}
                      </span>
                      {x}
                    </li>
                  ))}
                </ol>
              </div>
              <div className="flex items-center gap-2 border-t border-white/[0.08] px-5 py-3 text-[11px] font-medium tracking-[0.12em] text-white/40 uppercase">
                <Check className="size-3.5 text-accent" />
                En producción
              </div>
            </Tarjeta>
          </div>

          {/* pestañas */}
          <div role="tablist" aria-label="Historia de wicode" className="grid border-t border-white/[0.1] sm:grid-cols-3">
            {PASOS.map((p, i) => {
              const on = i === paso;
              return (
                <button
                  key={p.t}
                  type="button"
                  role="tab"
                  aria-selected={on}
                  aria-controls="historia-panel"
                  onClick={() => setPaso(i)}
                  className={`group relative flex items-center gap-3 px-4 py-4 text-left transition-colors sm:px-5 ${
                    on ? "text-white" : "text-white/50 hover:text-white/80"
                  } ${i > 0 ? "max-sm:border-t max-sm:border-white/[0.06]" : ""}`}
                >
                  {/* barra de progreso del paso activo */}
                  <span aria-hidden className="absolute inset-x-0 -top-px h-0.5 overflow-hidden">
                    {on && (
                      <span
                        key={paso}
                        onAnimationEnd={siguiente}
                        style={
                          reduce
                            ? undefined
                            : {
                                animation: `pipe-progress ${DURACION}ms linear forwards`,
                                animationPlayState: corriendo ? "running" : "paused",
                              }
                        }
                        className="block h-full origin-left bg-accent"
                      />
                    )}
                  </span>
                  <span className={`text-sm tabular-nums ${on ? "text-accent" : "text-white/35"}`}>{i + 1}</span>
                  <span className="text-[15px] font-medium">{p.t}</span>
                  <Flecha className={`ml-auto size-4 shrink-0 transition-colors ${on ? "text-accent" : "text-white/35"}`} />
                </button>
              );
            })}
          </div>

          {/* descripción del paso activo */}
          <div
            id="historia-panel"
            role="tabpanel"
            aria-live="polite"
            className="flex flex-col gap-3 border-y border-white/[0.1] px-4 py-6 sm:flex-row sm:items-start sm:justify-between sm:px-5"
          >
            <p className="max-w-[62ch] text-[15px] leading-relaxed text-white/60 sm:text-base">{PASOS[paso].d}</p>
            <p className="shrink-0 text-[13px] text-white/35">{PASOS[paso].etiqueta}</p>
          </div>
        </div>
      </Container>
    </section>
  );
}
