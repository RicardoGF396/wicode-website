"use client";

import { useRef } from "react";
import Link from "next/link";
import CursorGrid from "./CursorGrid";
import LaserFlow from "./LaserFlow";
import AppMockup from "./AppMockup";
import CaosOrden from "./CaosOrden";
import HeavyEffect from "./HeavyEffect";

export default function Hero() {
  const mockupRef = useRef<HTMLDivElement>(null);

  return (
    <section id="top" className="-mt-[68px] px-3 sm:-mt-[72px] lg:-mt-[76px]">
      <div className="relative isolate w-full overflow-hidden rounded-b-[28px] bg-[#100f0e] sm:rounded-b-[32px] lg:rounded-b-[36px]">
        {/* ---- Fondo: cursor grid (superficie) + laser flow + glow azul ---- */}
        <div className="absolute inset-0 overflow-hidden">
          <HeavyEffect keepMounted className="absolute inset-0 z-0">
            <CursorGrid
              className="h-full w-full"
              color="#5c9dff"
              gridColor="#ffffff"
              cellSize={46}
              lineWidth={1}
              gridOpacity={0.06}
              radius={215}
              highlight="area"
              falloff="smooth"
              maxOpacity={0.8}
              fillOpacity={0.18}
              spotlight={0.6}
              clickPulse
              ambient={0.03}
              edgeFade={0.4}
              intro
            />
          </HeavyEffect>
          <HeavyEffect keepMounted className="absolute inset-0 z-[1]">
            <LaserFlow
              className="h-full w-full"
              color="#4d7bff"
              beamPosition={0.72}
              surfaceRef={mockupRef}
              intensity={1.5}
              beamWidth={1.2}
              flare={1.4}
              spread={1.7}
              fog={0.22}
              dust={1.35}
              streaks={1.25}
              pulse={1.15}
              speed={1.35}
              mouseInteraction
              intro
            />
          </HeavyEffect>
        </div>
        {/* capas decorativas (no capturan el puntero) */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 z-10"
        >
          {/* fundido superior ligero para legibilidad del texto */}
          <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-[#100f0e]/85 to-transparent" />
          {/* glow azul inferior */}
          <div className="absolute inset-x-0 bottom-0 h-[72%] bg-[radial-gradient(68%_75%_at_50%_112%,color-mix(in_oklab,var(--accent)_42%,transparent),transparent_72%)]" />
          <div className="absolute inset-x-0 bottom-0 h-[40%] bg-[radial-gradient(45%_60%_at_50%_125%,color-mix(in_oklab,var(--accent)_30%,transparent),transparent_70%)]" />
        </div>

        {/* ---- Contenido ---- */}
        <div className="relative z-20 mx-auto max-w-[1240px] px-5 pt-28 sm:pt-32 lg:px-10 lg:pt-36">
          {/* Bloque de texto: centrado en móvil, alineado a la izquierda en desktop */}
          <div className="flex flex-col items-center text-center lg:max-w-[640px] lg:items-start lg:text-left">
          {/* Badge */}
          <Link
            href="/lab"
            className="group animate-appear inline-flex items-center gap-2 rounded-full bg-white/[0.04] py-1.5 pr-3.5 pl-1.5 text-sm ring-1 ring-white/10 backdrop-blur transition-colors hover:bg-white/[0.07] [--appear-y:-8px]"
          >
            <span className="rounded-full bg-accent/15 px-2.5 py-0.5 text-xs font-semibold text-accent">
              Nuevo
            </span>
            <span className="text-white/80">The wicode Lab</span>
            <svg viewBox="0 0 24 24" className="size-3.5 text-white/40 transition-transform group-hover:translate-x-0.5">
              <path
                d="m9 6 6 6-6 6"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </Link>

          {/* Título */}
          <h1 className="font-display mt-6 animate-appear text-[clamp(3rem,7vw,6rem)] leading-[0.98] font-medium tracking-[-0.045em] text-balance [animation-delay:160ms]">
            Del caos
            <br />
            al sistema
          </h1>

          {/* Subtítulo */}
          <p className="mt-5 max-w-[40rem] animate-appear text-[clamp(1rem,1.3vw,1.125rem)] leading-relaxed text-white/60 text-balance [animation-delay:260ms]">
            Construimos sistemas a la medida para negocios que crecieron con
            Excel y WhatsApp. Ordenamos tu operación para que recuperes el
            control.
          </p>

          {/* CTAs */}
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3 animate-appear lg:justify-start [animation-delay:360ms]">
            <a
              href="/diagnostico"
              className="group inline-flex h-12 items-center justify-center gap-2 rounded-full border border-black/[0.06] bg-white px-6 text-[15px] leading-none font-medium text-[#0c0c0d] shadow-[0_10px_30px_-12px_rgb(0_0_0/0.6)] transition-[background-color,scale] duration-200 hover:bg-white/85 active:scale-[0.98]"
            >
              Haz tu diagnóstico
              <svg viewBox="0 0 24 24" className="size-4 transition-transform group-hover:translate-x-0.5">
                <path
                  d="M5 12h14m-6-6 6 6-6 6"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>
            <a
              href="#calc"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-white/20 px-6 text-[15px] leading-none font-medium text-white/90 transition-colors duration-200 hover:border-white/40 hover:text-white"
            >
              Calcula tu costo del desorden
            </a>
          </div>

          </div>

          {/* Mockup con marco "glass" (superficie donde cae el beam) */}
          <div
            ref={mockupRef}
            className="relative mt-10 w-full animate-appear rounded-t-[26px] border border-b-0 border-white/[0.12] bg-white/[0.05] px-2 pt-2 shadow-[0_-8px_44px_-18px_rgba(0,0,0,0.55)] backdrop-blur-md before:pointer-events-none before:absolute before:inset-0 before:rounded-[inherit] before:bg-gradient-to-b before:from-white/[0.1] before:to-transparent before:content-[''] [animation-delay:480ms] sm:mt-11 sm:rounded-t-[30px] sm:px-3 sm:pt-3 lg:mt-12"
          >
            <CaosOrden>
              <AppMockup />
            </CaosOrden>
          </div>
        </div>
      </div>
    </section>
  );
}
