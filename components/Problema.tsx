"use client";

import { useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import SectionHeader from "./SectionHeader";
import StockChart from "./StockChart";
import ChatCard from "./ChatCard";
import FolderExcel from "./FolderExcel";
import PushNotifications from "./PushNotifications";
import { Container, Tag } from "./ui";

/* "El problema": los 4 dolores en pestañas. Solo la escena activa está
   montada, así hay una sola animación a la vez y la sección mide una
   pantalla en celular (antes eran 5.6 con el scroll apilado). */

type Scene = {
  n: string;
  tab: string;
  title: string;
  desc: string;
  ui: ReactNode;
};

const SCENES: Scene[] = [
  {
    n: "01",
    tab: "Inventario",
    title: "Tu sistema dice que sí hay stock… pero el almacén dice otra cosa.",
    desc: "Dos verdades para un mismo producto. La venta se cierra y se cae en el último paso: no había qué surtir.",
    ui: <StockChart />,
  },
  {
    n: "02",
    tab: "Cotizaciones",
    title: "La cotización salió por WhatsApp. ¿Cuál fue la última versión?",
    desc: "Tres archivos, tres precios. El cliente aceptó una; facturación tomó otra.",
    ui: <ChatCard />,
  },
  {
    n: "03",
    tab: "Entregas",
    title: "Nadie sabe qué pedidos ya se entregaron. Solo el chofer. Y no contesta.",
    desc: "La información existe, pero vive en un celular. Cuando el cliente llama, la respuesta es “déjame checar y te marco”.",
    ui: <PushNotifications />,
  },
  {
    n: "04",
    tab: "Reportes",
    title: "El Excel de ventas tiene tres versiones. Las tres dicen algo distinto.",
    desc: "Cada quien captura en el suyo y el cierre de mes se convierte en una investigación.",
    ui: <FolderExcel />,
  },
];

export default function Problema() {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const s = SCENES[active];

  /* Flechas izquierda/derecha entre pestañas (patrón de tabs accesible). */
  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const next = (active + (e.key === "ArrowRight" ? 1 : -1) + SCENES.length) % SCENES.length;
    setActive(next);
    tabs.current[next]?.focus();
  };

  return (
    <section id="problema" className="relative scroll-mt-24 border-t border-white/[0.06] py-20 sm:py-24 lg:py-28">
      <Container>
        <SectionHeader
          eyebrow="El problema"
          align="center"
          className="mx-auto"
          title="¿Te suena alguna de estas?"
          description="No es falta de esfuerzo. Tu negocio creció más rápido que sus herramientas."
        />

        <div className="mx-auto mt-10 max-w-[1100px] lg:mt-14">
          {/* pestañas */}
          <div
            role="tablist"
            aria-label="Situaciones comunes"
            onKeyDown={onKey}
            className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 [scrollbar-width:none] sm:mx-0 sm:justify-center sm:px-0 [&::-webkit-scrollbar]:hidden"
          >
            {SCENES.map((sc, i) => {
              const on = i === active;
              return (
                <button
                  key={sc.n}
                  ref={(el) => {
                    tabs.current[i] = el;
                  }}
                  type="button"
                  role="tab"
                  id={`problema-tab-${sc.n}`}
                  aria-selected={on}
                  aria-controls="problema-panel"
                  tabIndex={on ? 0 : -1}
                  onClick={() => setActive(i)}
                  className={`inline-flex h-10 shrink-0 items-center gap-2 rounded-full px-4 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                    on
                      ? "bg-white text-[#0c0c0d]"
                      : "bg-white/[0.04] text-white/65 ring-1 ring-white/10 hover:bg-white/[0.08] hover:text-white"
                  }`}
                >
                  <span className={`tabular-nums ${on ? "text-[#0c0c0d]/50" : "text-white/35"}`}>{sc.n}</span>
                  {sc.tab}
                </button>
              );
            })}
          </div>

          {/* panel: solo la escena activa (una animación a la vez) */}
          <div
            id="problema-panel"
            role="tabpanel"
            aria-labelledby={`problema-tab-${s.n}`}
            className="mt-5 overflow-hidden rounded-[28px] border border-white/[0.08] bg-[#121211]"
          >
            <div
              key={s.n}
              className="grid animate-appear gap-8 p-7 [--appear-y:6px] sm:p-9 md:min-h-[440px] md:grid-cols-[minmax(0,1fr)_minmax(0,0.95fr)] md:items-center md:gap-10 lg:p-11"
            >
              <div className="flex flex-col">
                <Tag className="self-start">{s.n}</Tag>
                <h3 className="font-display mt-5 text-[clamp(1.45rem,2.4vw,2.1rem)] leading-[1.15] font-medium tracking-[-0.03em] text-balance">
                  “{s.title}”
                </h3>
                <p className="mt-4 leading-relaxed text-white/55">{s.desc}</p>
              </div>
              <div className="w-full">{s.ui}</div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
