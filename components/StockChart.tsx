"use client";

import { useEffect, useMemo, useRef, useState } from "react";

/* Escena 1 de "El problema": tarjeta tipo gráfico de velas (ref. "Crypto
   Candle Chart") adaptada a inventario. Las velas son lo que registra el
   sistema; la línea blanca es el conteo físico real. El área entre ambas es
   la diferencia que nadie ve hasta que falla una venta. */

type Period = "1S" | "1M" | "3M" | "1A";
const PERIODS: Period[] = ["1S", "1M", "3M", "1A"];
const CONF: Record<Period, { n: number; realStart: number; label: string }> = {
  "1S": { n: 7, realStart: 21, label: "última semana" },
  "1M": { n: 18, realStart: 31, label: "último mes" },
  "3M": { n: 28, realStart: 40, label: "últimos 3 meses" },
  "1A": { n: 40, realStart: 47, label: "último año" },
};
const SYSTEM_NOW = 48;
const REAL_NOW = 12;

type Candle = { o: number; c: number; hi: number; lo: number };

function rng(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

function build(p: Period) {
  const { n, realStart } = CONF[p];
  const r = rng(n * 7919 + 17);
  const candles: Candle[] = [];
  let v = 45 + r() * 4;
  for (let i = 0; i < n; i++) {
    const o = v;
    const c = i === n - 1 ? SYSTEM_NOW : Math.max(42, Math.min(54, o + (r() - 0.5) * 5));
    const hi = Math.max(o, c) + r() * 1.6;
    const lo = Math.min(o, c) - r() * 1.6;
    candles.push({ o, c, hi, lo });
    v = c;
  }
  const real = candles.map((_, i) => {
    const t = i / (n - 1);
    const base = realStart - (realStart - REAL_NOW) * Math.pow(t, 1.25);
    return i === n - 1 ? REAL_NOW : base + (r() - 0.5) * 1.4;
  });
  return { candles, real };
}

export default function StockChart() {
  const [period, setPeriod] = useState<Period>("3M");
  const [width, setWidth] = useState(480);
  const [hover, setHover] = useState<number | null>(null);
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const el = svgRef.current;
    if (!el || typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(([e]) => setWidth(Math.max(200, e.contentRect.width)));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const H = 150;
  const padY = 10;
  const { candles, real } = useMemo(() => build(period), [period]);
  const n = candles.length;
  const step = width / n;
  const bodyW = Math.max(3, Math.min(10, step * 0.55));

  const min = Math.min(...candles.map((c) => c.lo), ...real) - 2;
  const max = Math.max(...candles.map((c) => c.hi)) + 2;
  const y = (v: number) => padY + (H - padY * 2) * (1 - (v - min) / (max - min));
  const x = (i: number) => step * i + step / 2;

  const realPath = real.map((v, i) => `${i ? "L" : "M"}${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(" ");
  const areaPath =
    candles.map((c, i) => `${i ? "L" : "M"}${x(i).toFixed(1)},${y(c.c).toFixed(1)}`).join(" ") +
    " " +
    [...real].reverse().map((v, k) => `L${x(n - 1 - k).toFixed(1)},${y(v).toFixed(1)}`).join(" ") +
    " Z";

  const idx = period === null ? 0 : PERIODS.indexOf(period);
  const hi = hover ?? n - 1;
  const diff = Math.round(candles[hi].c - real[hi]);

  return (
    <article
      className="rounded-[22px] border border-white/[0.08] bg-[#0f0f0e] p-5 sm:p-6"
      aria-label="Existencias según el sistema contra conteo real"
    >
      {/* cabecera */}
      <header className="flex items-start justify-between gap-3">
        <div>
          <h4 className="text-[15px] font-semibold text-white">Tornillo hexagonal 1/2″</h4>
          <p className="mt-0.5 text-xs text-white/45">SKU 4471 · existencias</p>
        </div>
        <span className="rounded-full bg-accent/15 px-2.5 py-1 text-xs font-medium text-accent ring-1 ring-accent/25">
          −{SYSTEM_NOW - REAL_NOW} pzas
        </span>
      </header>

      {/* número */}
      <div className="mt-4 flex items-baseline gap-2">
        <span className="font-display text-[2rem] leading-none font-medium tracking-[-0.03em] text-white tabular-nums">
          {SYSTEM_NOW}
        </span>
        <span className="text-sm text-white/55">pzas según el sistema</span>
      </div>
      <p className="mt-1 text-xs text-white/45">
        <span className="font-medium text-white/80">{REAL_NOW} pzas</span> en el almacén · conteo físico de hoy
      </p>

      {/* gráfica */}
      <div className="relative mt-4">
        <svg
          ref={svgRef}
          width="100%"
          height={H}
          viewBox={`0 0 ${width} ${H}`}
          className="block touch-none select-none"
          onPointerMove={(e) => {
            const r = e.currentTarget.getBoundingClientRect();
            const i = Math.round(((e.clientX - r.left) / r.width) * n - 0.5);
            setHover(Math.max(0, Math.min(n - 1, i)));
          }}
          onPointerLeave={() => setHover(null)}
        >
          {/* rejilla */}
          {[0, 0.5, 1].map((t) => (
            <line
              key={t}
              x1={0}
              x2={width}
              y1={padY + (H - padY * 2) * t}
              y2={padY + (H - padY * 2) * t}
              stroke="rgba(255,255,255,0.07)"
              strokeDasharray="2 4"
            />
          ))}

          <g key={period}>
            {/* área de diferencia */}
            <path d={areaPath} fill="rgba(92,157,255,0.12)" className="area-in" />

            {/* velas: lo que dice el sistema */}
            {candles.map((c, i) => {
              const up = c.c >= c.o;
              const top = y(Math.max(c.o, c.c));
              const bottom = y(Math.min(c.o, c.c));
              const cy = (y(c.hi) + y(c.lo)) / 2;
              return (
                <g
                  key={i}
                  className="candle-in"
                  style={{
                    animationDelay: `${i * 22}ms`,
                    transformOrigin: `${x(i)}px ${cy}px`,
                    transformBox: "view-box",
                  }}
                >
                  <line
                    x1={x(i)}
                    x2={x(i)}
                    y1={y(c.hi)}
                    y2={y(c.lo)}
                    stroke={up ? "rgba(92,157,255,0.9)" : "rgba(92,157,255,0.45)"}
                    strokeWidth={1.2}
                  />
                  <rect
                    x={x(i) - bodyW / 2}
                    y={top}
                    width={bodyW}
                    height={Math.max(1.5, bottom - top)}
                    rx={1.5}
                    fill={up ? "#5c9dff" : "rgba(92,157,255,0.4)"}
                  />
                </g>
              );
            })}

            {/* conteo real */}
            <path
              d={realPath}
              fill="none"
              stroke="#f6f5f2"
              strokeWidth={1.8}
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeDasharray="1"
              pathLength={1}
              className="line-draw"
            />
            <circle cx={x(n - 1)} cy={y(REAL_NOW)} r={3.5} fill="#f6f5f2" className="area-in" />
          </g>

          {/* crosshair */}
          {hover !== null && (
            <g>
              <line x1={x(hover)} x2={x(hover)} y1={padY} y2={H - padY} stroke="rgba(255,255,255,0.25)" />
              <circle cx={x(hover)} cy={y(candles[hover].c)} r={3} fill="#5c9dff" />
              <circle cx={x(hover)} cy={y(real[hover])} r={3} fill="#f6f5f2" />
            </g>
          )}
        </svg>

        {/* tooltip */}
        {hover !== null && (
          <div
            className="pointer-events-none absolute -top-1 -translate-x-1/2 rounded-lg bg-[#1d1d1b] px-2.5 py-1.5 text-[11px] whitespace-nowrap text-white/85 ring-1 ring-white/10"
            style={{ left: `${(x(hover) / width) * 100}%` }}
          >
            sistema <span className="font-medium text-accent">{Math.round(candles[hover].c)}</span> · real{" "}
            <span className="font-medium text-white">{Math.round(real[hover])}</span> · dif.{" "}
            <span className="font-medium">{diff}</span>
          </div>
        )}
      </div>

      {/* leyenda */}
      <div className="mt-2 flex items-center gap-4 text-[11px] text-white/50">
        <span className="flex items-center gap-1.5">
          <span className="size-2 rounded-sm bg-accent" /> lo que registra el sistema
        </span>
        <span className="flex items-center gap-1.5">
          <span className="h-[2px] w-3 rounded bg-white" /> conteo real
        </span>
      </div>

      {/* tabs de periodo */}
      <div role="tablist" aria-label="Periodo" className="relative mt-4 grid grid-cols-4 rounded-full bg-white/[0.06] p-1 text-xs">
        <span
          aria-hidden
          className="absolute top-1 bottom-1 rounded-full bg-white/[0.12] transition-[left] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
          style={{ width: "calc((100% - 8px) / 4)", left: `calc(4px + ${idx} * (100% - 8px) / 4)` }}
        />
        {PERIODS.map((p) => (
          <button
            key={p}
            type="button"
            role="tab"
            aria-selected={p === period}
            onClick={() => {
              setPeriod(p);
              setHover(null);
            }}
            className={`relative z-10 rounded-full py-1.5 font-medium transition-colors ${
              p === period ? "text-white" : "text-white/55 hover:text-white/80"
            }`}
          >
            {p}
          </button>
        ))}
      </div>
      <p className="mt-2 text-center text-[11px] text-white/35">{CONF[period].label}</p>
    </article>
  );
}
