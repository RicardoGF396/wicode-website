import type { ReactNode } from "react";
import type { LabCover } from "@/lib/lab";

/* ---------- Portadas ilustradas (CSS/SVG, sin imágenes) ---------- */

function CoverBase({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      aria-hidden
      className={`relative aspect-[1/0.95] overflow-hidden rounded-[22px] border border-white/[0.08] bg-[#121211] transition-[border-color] duration-300 group-hover:border-white/[0.16] ${className}`}
    >
      {children}
    </div>
  );
}

/* A · Las herramientas sueltas alrededor del Lab (flotando). */
export function CoverTiles() {
  const tiles = [
    { t: "Excel", x: 20, y: 24 },
    { t: "WhatsApp", x: 72, y: 17 },
    { t: "PDF", x: 84, y: 50 },
    { t: "ERP", x: 15, y: 64 },
    { t: "IA", x: 62, y: 76 },
    { t: "Word", x: 36, y: 46 },
  ];
  return (
    <CoverBase className="bg-[radial-gradient(rgba(255,255,255,0.05)_1px,transparent_1px)] [background-size:16px_16px]">
      <div className="absolute inset-0 bg-[radial-gradient(60%_60%_at_50%_50%,color-mix(in_oklab,var(--accent)_10%,transparent),transparent_70%)]" />
      {tiles.map((tl) => (
        <span
          key={tl.t}
          style={{ left: `${tl.x}%`, top: `${tl.y}%` }}
          className="absolute grid size-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-[#1b1b1a] text-[10.5px] font-medium text-white/75 ring-1 ring-white/10 shadow-[0_14px_30px_-12px_rgb(0_0_0/0.9)]"
        >
          {tl.t}
        </span>
      ))}
      <span className="absolute top-1/2 left-1/2 flex -translate-x-1/2 -translate-y-1/2 items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-medium whitespace-nowrap text-[#0a0a09] shadow-[0_20px_50px_-20px_rgb(0_0_0/0.9)]">
        <span className="size-2 rounded-full bg-accent" />
        wicode Lab
      </span>
    </CoverBase>
  );
}

/* B · Campo de puntos que sube en diagonal, con el titular grande. */
export function CoverDots() {
  const N = 12;
  const dots: { x: number; y: number; o: number; a: boolean }[] = [];
  for (let c = 0; c < N; c++) {
    for (let r = 0; r < N; r++) {
      const d = Math.abs(r - (N - 1 - c));
      const o = d <= 1 ? 0.95 : d <= 2 ? 0.5 : d <= 3 ? 0.22 : 0.08;
      dots.push({ x: c * 10 + 5, y: r * 10 + 5, o, a: d <= 2 });
    }
  }
  return (
    <CoverBase>
      <div className="absolute top-6 left-6 right-6">
        <p className="flex items-center gap-1.5 text-[13px] font-medium text-white/70">
          <span className="size-1.5 rounded-full bg-accent" />
          wicode
        </p>
        <p className="font-display mt-3 text-[clamp(1.5rem,2.1vw,1.9rem)] leading-[1.05] font-medium tracking-[-0.03em] text-white">
          Estado de la IA
          <br />
          en pymes 2026
        </p>
      </div>
      <svg
        viewBox="0 0 120 120"
        className="absolute -right-4 -bottom-4 w-[72%]"
      >
        {dots.map((d, i) => (
          <circle
            key={i}
            cx={d.x}
            cy={d.y}
            r={1.6}
            fill={d.a ? "var(--accent)" : "#ffffff"}
            opacity={d.o}
          />
        ))}
      </svg>
    </CoverBase>
  );
}

/* C · Panel de puntajes: qué tan ordenado está un negocio. */
export function CoverScores() {
  const rows = [
    { n: "92", c: "text-[#8fd3a8]", w: "88%" },
    { n: "74", c: "text-[#e3c866]", w: "64%" },
    { n: "41", c: "text-[#ff8a5c]", w: "36%" },
  ];
  return (
    <CoverBase className="bg-[radial-gradient(rgba(255,255,255,0.05)_1px,transparent_1px)] [background-size:16px_16px]">
      <div className="absolute inset-y-0 right-0 left-[22%] flex items-center">
        <div className="w-full divide-y divide-white/[0.06] rounded-l-xl border border-r-0 border-white/10 bg-[#0d0d0c]">
          {rows.map((r) => (
            <div key={r.n} className="flex items-center gap-4 px-5 py-4">
              <span className={`font-display w-12 text-[2rem] leading-none font-medium tracking-[-0.03em] tabular-nums ${r.c}`}>
                {r.n}
              </span>
              <span className="h-8 w-px bg-white/10" />
              <span className="h-2.5 flex-1 overflow-hidden rounded-full bg-white/[0.08]">
                <span className="block h-full rounded-full bg-white/35" style={{ width: r.w }} />
              </span>
            </div>
          ))}
        </div>
      </div>
      <span className="absolute top-[31%] left-[9%] flex items-center gap-1.5 rounded-md bg-[#e3c866] px-2.5 py-1 text-[10.5px] font-semibold text-[#0a0a09] shadow-[0_10px_30px_-10px_rgb(0_0_0/0.9)]">
        ✦ tu negocio
        <span className="ml-1 h-1.5 w-10 rounded-full bg-[#0a0a09]/35" />
      </span>
    </CoverBase>
  );
}

/* ---------- Entradas ---------- */


/* Portada por clave (lib/lab.ts → cover). */
export function LabCoverFor({ cover }: { cover: LabCover }) {
  if (cover === "dots") return <CoverDots />;
  if (cover === "scores") return <CoverScores />;
  return <CoverTiles />;
}
