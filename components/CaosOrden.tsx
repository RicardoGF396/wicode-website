"use client";

import { useEffect, useState, type ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";

/* Hero caos → orden (ítem 6): sobre el mockup aparecen las piezas sueltas
   de la operación (Excel con versiones, pedidos por WhatsApp, notas) y, al
   cargar, se recogen hacia el sistema mientras la pantalla se enfoca. Sin
   interruptor ni sección propia. Con reduced-motion se muestra el orden. */

/* Posición inicial en % del mockup (50/50 es el centro). */
const PIEZAS = [
  { t: "inventario_v3_FINAL(2).xlsx", k: "xls", x: 14, y: -18, r: -8 },
  { t: "¿tienen 12 cajas del A-104?", k: "wa", x: 82, y: -12, r: 6 },
  { t: "cobrar a Robles · $12,400", k: "nota", x: 22, y: 38, r: 5 },
  { t: "pedido en servilleta", k: "nota", x: 78, y: 46, r: -5 },
  { t: "ruta de Memo (foto)", k: "wa", x: 50, y: -30, r: -3 },
];

const ESTILO: Record<string, string> = {
  xls: "bg-[#1f7a4a] text-white",
  wa: "bg-[#1f3f2a] text-[#c9f5d6] ring-1 ring-[#25D366]/40",
  nota: "bg-[#f3e58a] text-[#3a3300] [font-family:ui-serif,Georgia,serif]",
};

export default function CaosOrden({ children }: { children: ReactNode }) {
  const reduce = useReducedMotion();
  const [orden, setOrden] = useState(false);

  useEffect(() => {
    if (reduce) {
      setOrden(true);
      return;
    }
    const t = window.setTimeout(() => setOrden(true), 1400);
    return () => window.clearTimeout(t);
  }, [reduce]);

  return (
    <div className="relative">
      <motion.div
        initial={false}
        animate={orden ? { filter: "blur(0px) saturate(1)", opacity: 1 } : { filter: "blur(5px) saturate(0.35)", opacity: 0.7 }}
        transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
      >
        {children}
      </motion.div>
      {!reduce && (
        <div aria-hidden className="pointer-events-none absolute inset-0 overflow-visible">
          {PIEZAS.map((p, i) => (
            <motion.span
              key={p.t}
              className={`absolute -translate-x-1/2 -translate-y-1/2 rounded-xl px-3 py-2 text-[12px] font-medium whitespace-nowrap shadow-[0_18px_40px_-16px_rgb(0_0_0/0.9)] ${ESTILO[p.k]}`}
              initial={{ left: `${p.x}%`, top: `${p.y}%`, rotate: p.r, opacity: 1, scale: 1 }}
              animate={
                orden
                  ? { left: "50%", top: "50%", rotate: 0, opacity: 0, scale: 0.4 }
                  : { left: `${p.x}%`, top: `${p.y}%`, rotate: p.r, opacity: 1, scale: 1 }
              }
              transition={{ type: "spring", stiffness: 80, damping: 18, delay: orden ? i * 0.07 : 0 }}
            >
              {p.t}
            </motion.span>
          ))}
        </div>
      )}
    </div>
  );
}
