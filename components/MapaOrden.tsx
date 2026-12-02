"use client";

import type { Modulo } from "@/lib/diagnostico";

/* Mapa de orden: los módulos del visitante conectados a su sistema con
   líneas de circuito (estilo sitemap wicode). SVG puro, se anima al montar
   (líneas que se dibujan, nodos que aparecen) y respeta reduced-motion vía
   las clases .line-draw / .animate-appear ya definidas en globals.css. */

const W = 680;
const H = 400;
const HUB = { x: W / 2, y: H / 2, w: 184, h: 64 };
const NODE = { w: 220, h: 58 };

export default function MapaOrden({ modulos, empresa }: { modulos: Modulo[]; empresa?: string }) {
  const left = modulos.filter((_, i) => i % 2 === 0);
  const right = modulos.filter((_, i) => i % 2 === 1);

  const place = (col: Modulo[], x: number) => {
    const gap = (H - 40) / Math.max(col.length, 1);
    return col.map((m, i) => ({ m, x, y: 20 + gap * i + gap / 2 - NODE.h / 2 }));
  };
  const nodes = [...place(left, 24), ...place(right, W - 24 - NODE.w)];

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="h-auto w-full"
      role="img"
      aria-label={`Mapa de orden: ${modulos.map((m) => m.label).join(", ")} conectados a un solo sistema`}
    >
      <defs>
        <linearGradient id="mo-wire" x1="0" x2="1">
          <stop offset="0" stopColor="#5c9dff" stopOpacity="0.25" />
          <stop offset="1" stopColor="#5c9dff" stopOpacity="0.9" />
        </linearGradient>
        <filter id="mo-glow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="3" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* cables */}
      {nodes.map(({ m, x, y }, i) => {
        const fromLeft = x < HUB.x;
        const x1 = fromLeft ? x + NODE.w : x;
        const y1 = y + NODE.h / 2;
        const x2 = fromLeft ? HUB.x - HUB.w / 2 : HUB.x + HUB.w / 2;
        const y2 = HUB.y + (y1 - HUB.y) * 0.18;
        const mid = fromLeft ? x1 + (x2 - x1) * 0.55 : x1 - (x1 - x2) * 0.55;
        const d = `M ${x1} ${y1} H ${mid} V ${y2} H ${x2}`;
        return (
          <g key={`w-${m.id}`}>
            <path d={d} fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="2" />
            <path
              d={d}
              fill="none"
              stroke="url(#mo-wire)"
              strokeWidth="1.5"
              pathLength={1}
              strokeDasharray="1"
              className="line-draw"
              style={{ animationDelay: `${0.15 + i * 0.12}s` }}
            />
            <circle cx={mid} cy={y1} r="2.5" fill="#5c9dff" opacity="0.7" />
            <circle cx={mid} cy={y2} r="2.5" fill="#5c9dff" opacity="0.7" />
          </g>
        );
      })}

      {/* módulos */}
      {nodes.map(({ m, x, y }, i) => (
        <g
          key={m.id}
          className="animate-appear"
          style={{ animationDelay: `${0.25 + i * 0.1}s`, transformOrigin: `${x + NODE.w / 2}px ${y + NODE.h / 2}px` }}
        >
          <rect
            x={x}
            y={y}
            width={NODE.w}
            height={NODE.h}
            rx="14"
            fill="#121211"
            stroke={m.base ? "rgba(255,255,255,0.1)" : "rgba(92,157,255,0.35)"}
          />
          <text x={x + 16} y={y + 25} fill="#f6f5f2" fontSize="14" fontWeight="500">
            {m.label}
          </text>
          <text
            x={x + 16}
            y={y + 43}
            fill="rgba(255,255,255,0.45)"
            fontSize="10.5"
            fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
          >
            {m.detail.length > 29 ? m.detail.slice(0, 28).trimEnd() + "…" : m.detail}
          </text>
        </g>
      ))}

      {/* centro */}
      <g className="animate-appear" style={{ animationDelay: "0.05s" }}>
        <rect
          x={HUB.x - HUB.w / 2}
          y={HUB.y - HUB.h / 2}
          width={HUB.w}
          height={HUB.h}
          rx="18"
          fill="#5c9dff"
          filter="url(#mo-glow)"
          opacity="0.95"
        />
        <text
          x={HUB.x}
          y={HUB.y - 4}
          textAnchor="middle"
          fill="#061a3a"
          fontSize="10.5"
          fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
          letterSpacing="1.5"
        >
          SISTEMA WICODE
        </text>
        <text x={HUB.x} y={HUB.y + 17} textAnchor="middle" fill="#061a3a" fontSize="15" fontWeight="600">
          {empresa?.trim() ? empresa.trim().slice(0, 22) : "tu negocio"}
        </text>
      </g>
    </svg>
  );
}
