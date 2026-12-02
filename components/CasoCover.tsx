import type { Caso } from "@/lib/casos";

/* Portada generada de un caso mientras llegan capturas y bocetos: los
   módulos como nodos conectados a un centro, estilo circuito wicode. SVG
   puro (servidor), determinista por caso. */

export default function CasoCover({ caso, compact = false }: { caso: Caso; compact?: boolean }) {
  const W = 640;
  const H = compact ? 300 : 360;
  const mods = caso.modulos.slice(0, compact ? 4 : 6);
  const left = mods.filter((_, i) => i % 2 === 0);
  const right = mods.filter((_, i) => i % 2 === 1);
  const NW = 196;
  const NH = 40;
  const hub = { x: W / 2, y: H / 2, w: 150, h: 54 };
  const place = (col: string[], x: number) => {
    const gap = (H - 48) / Math.max(col.length, 1);
    return col.map((m, i) => ({ m, x, y: 24 + gap * i + gap / 2 - NH / 2 }));
  };
  const nodes = [...place(left, 28), ...place(right, W - 28 - NW)];
  const mono = "ui-monospace, SFMono-Regular, Menlo, monospace";

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full" aria-hidden>
      <defs>
        <pattern id={`g-${caso.slug}`} width="24" height="24" patternUnits="userSpaceOnUse">
          <circle cx="1" cy="1" r="1" fill="rgba(255,255,255,0.07)" />
        </pattern>
      </defs>
      <rect width={W} height={H} fill={`url(#g-${caso.slug})`} />
      {nodes.map(({ m, x, y }) => {
        const fromLeft = x < hub.x;
        const x1 = fromLeft ? x + NW : x;
        const y1 = y + NH / 2;
        const x2 = fromLeft ? hub.x - hub.w / 2 : hub.x + hub.w / 2;
        const mid = fromLeft ? x1 + (x2 - x1) * 0.5 : x1 - (x1 - x2) * 0.5;
        return (
          <g key={m}>
            <path d={`M ${x1} ${y1} H ${mid} V ${hub.y} H ${x2}`} fill="none" stroke="rgba(92,157,255,0.45)" strokeWidth="1.25" />
            <circle cx={mid} cy={y1} r="2.2" fill="#5c9dff" opacity="0.8" />
            <rect x={x} y={y} width={NW} height={NH} rx="10" fill="#141413" stroke="rgba(255,255,255,0.1)" />
            <text x={x + 12} y={y + 24} fill="rgba(246,245,242,0.85)" fontSize="12" fontFamily={mono}>
              {m.length > 26 ? m.slice(0, 25) + "…" : m}
            </text>
          </g>
        );
      })}
      <rect x={hub.x - hub.w / 2} y={hub.y - hub.h / 2} width={hub.w} height={hub.h} rx="14" fill="#5c9dff" />
      <text x={hub.x} y={hub.y - 5} textAnchor="middle" fill="#061a3a" fontSize="9.5" fontFamily={mono} letterSpacing="1.5">
        SISTEMA
      </text>
      <text x={hub.x} y={hub.y + 15} textAnchor="middle" fill="#061a3a" fontSize="14" fontWeight="600">
        {caso.cliente}
      </text>
    </svg>
  );
}
