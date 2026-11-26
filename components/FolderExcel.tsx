"use client";

import { useEffect, useRef, useState } from "react";
import Folder from "./Folder";

/* Escena 4 de "El problema": la carpeta compartida de Ventas con tres Excel
   (ReactBits Folder). Cada hoja tiene su color y su propio total; la carpeta
   se abre en abanico al entrar en pantalla. */

type Sheet = { name: string; total: string; who: string; bg: string; ink: string };

const SHEETS: Sheet[] = [
  { name: "ventas_2026.xlsx", total: "$1,240,300", who: "Ana · ayer", bg: "#dfe9ff", ink: "#2f6fe4" },
  { name: "ventas_2026 (1).xlsx", total: "$1,198,750", who: "Luis · hace 2 días", bg: "#fff1c4", ink: "#b97a00" },
  { name: "ventas_2026_FINAL.xlsx", total: "$1,310,020", who: "Paty · hoy", bg: "#ffe1e1", ink: "#d23f3f" },
];

const u = (px: number) => `calc(${px}px * var(--folder-scale))`;

function SheetFace({ s }: { s: Sheet }) {
  return (
    <div
      className="absolute inset-0 flex flex-col"
      style={{ background: s.bg, color: "#1a1917", padding: `${u(10)} ${u(10)}`, gap: u(6) }}
    >
      <div className="flex items-center" style={{ gap: u(5) }}>
        <span
          className="shrink-0"
          style={{ width: u(10), height: u(10), borderRadius: u(2), background: s.ink }}
        />
        <span className="truncate font-semibold" style={{ fontSize: u(8.5), letterSpacing: "-0.01em" }}>
          {s.name}
        </span>
      </div>
      <div className="grid grid-cols-3" style={{ gap: u(2.5) }}>
        {Array.from({ length: 12 }).map((_, i) => (
          <span
            key={i}
            style={{
              height: u(5),
              borderRadius: u(1.5),
              background: i % 3 === 2 ? `${s.ink}33` : "rgba(0,0,0,0.08)",
            }}
          />
        ))}
      </div>
      <div className="mt-auto">
        <p style={{ fontSize: u(6.5), opacity: 0.6 }}>Total del mes</p>
        <p
          className="font-semibold tabular-nums"
          style={{ fontSize: u(13.5), color: s.ink, letterSpacing: "-0.02em", lineHeight: 1.1 }}
        >
          {s.total}
        </p>
        <p style={{ fontSize: u(6.5), opacity: 0.55, marginTop: u(2) }}>{s.who}</p>
      </div>
    </div>
  );
}

export default function FolderExcel() {
  const ref = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const [size, setSize] = useState(1.15);

  /* la carpeta se escala al ancho disponible para que el abanico quepa */
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(([e]) => {
      const w = e.contentRect.width;
      setSize(Math.max(0.85, Math.min(1.2, w / 330)));
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    let t = 0;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            t = window.setTimeout(() => setOpen(true), 450);
            io.disconnect();
          }
        }
      },
      { threshold: 0.5 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      window.clearTimeout(t);
    };
  }, []);

  return (
    <div ref={ref} className="flex flex-col items-center pt-32 pb-2 sm:pt-36">
      <Folder
        items={SHEETS.map((s) => ({ title: s.name, content: <SheetFace s={s} /> }))}
        label="Ventas"
        color="#5c9dff"
        paperColor="#f4f1ea"
        size={size}
        layout="spread"
        open={open}
        onOpenChange={setOpen}
        draggable={false}
        zoomOnClick={false}
        theme="dark"
      />
      <p className="mt-6 text-center text-xs text-white/40">
        Tres archivos, tres totales. Toca la carpeta para abrirla o cerrarla.
      </p>
    </div>
  );
}
