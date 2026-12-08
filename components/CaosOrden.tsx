"use client";

import { useEffect, useState, type ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { useModo } from "./ModoCaos";

/* Hero caos → orden (ítem 6): sobre el mockup aparecen las piezas sueltas
   de la operación (Excel con versiones, pedidos por WhatsApp, notas) y, al
   cargar, se recogen hacia el sistema mientras la pantalla se enfoca. Con el
   interruptor "Modo caos" las piezas vuelven y se quedan. Todo ocurre DENTRO
   del mockup (recortado a su marco) para no tapar el título ni los botones.
   Con reduced-motion se muestra el orden al cargar. */

/* Posición en % del mockup (50/50 es el centro); se mantienen lejos de los
   bordes para que ninguna pieza se corte. `movil`: también en celular. */
const PIEZAS = [
  { t: "inventario_v3_FINAL(2).xlsx", k: "xls", x: 44, y: 12, r: -5, movil: true },
  { t: "¿tienen 12 cajas del A-104?", de: "Memo · ruta", k: "wa", x: 68, y: 32, r: 4, movil: true },
  { t: "cobrar a Robles · $12,400", k: "nota", x: 30, y: 62, r: 5, movil: true },
  { t: "pedido en servilleta", k: "nota", x: 74, y: 66, r: -5 },
  { t: "38 mensajes sin leer", de: "Grupo Ventas", k: "wa", x: 50, y: 40, r: -3 },
  { t: "Copia de Hoja1 (3)", k: "xls", x: 60, y: 84, r: 3 },
  { t: "NO BORRAR!!", k: "nota", x: 36, y: 86, r: -7 },
] as const;

const ESTILO: Record<string, string> = {
  xls: "rounded-t-lg rounded-b-sm bg-[#1f7a4a] font-mono text-[11.5px] text-white",
  wa: "rounded-2xl bg-[#1b1f1c] text-white/85 ring-1 ring-[#25D366]/40",
  nota: "rounded-[4px] bg-[#f3e58a] text-[#3a3300] [font-family:ui-serif,Georgia,serif]",
};

export default function CaosOrden({ children }: { children: ReactNode }) {
  const reduce = useReducedMotion();
  const caos = useModo() === "caos";
  const [cargado, setCargado] = useState(false);

  useEffect(() => {
    if (reduce) return;
    const t = window.setTimeout(() => setCargado(true), 1400);
    return () => window.clearTimeout(t);
  }, [reduce]);

  /* Desorden: al cargar (antes de recogerse) o mientras el modo caos esté
     activo. Con reduced-motion se carga ya en orden. */
  const desorden = caos || (!cargado && !reduce);

  return (
    <div className="relative">
      <motion.div
        initial={false}
        animate={desorden ? { filter: "blur(5px) saturate(0.35)", opacity: 0.7 } : { filter: "blur(0px) saturate(1)", opacity: 1 }}
        transition={{ duration: reduce ? 0.2 : 1.1, ease: [0.22, 1, 0.36, 1] }}
      >
        {children}
      </motion.div>
      {(!reduce || caos) && (
        <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden rounded-t-[18px] sm:rounded-t-[22px]">
          {PIEZAS.map((p, i) => (
            <motion.span
              key={p.t}
              className={`absolute -translate-x-1/2 -translate-y-1/2 px-3 py-2 text-[12px] font-medium whitespace-nowrap shadow-[0_18px_40px_-16px_rgb(0_0_0/0.9)] ${
                "movil" in p && p.movil ? "" : "hidden sm:block"
              } ${ESTILO[p.k]}`}
              initial={{ left: `${p.x}%`, top: `${p.y}%`, rotate: p.r, opacity: 1, scale: 1 }}
              animate={
                desorden
                  ? { left: `${p.x}%`, top: `${p.y}%`, rotate: p.r, opacity: 1, scale: 1 }
                  : { left: "50%", top: "50%", rotate: 0, opacity: 0, scale: 0.4 }
              }
              transition={
                reduce ? { duration: 0.2 } : { type: "spring", stiffness: 80, damping: 18, delay: i * 0.06 }
              }
            >
              {"de" in p && (
                <span className="flex items-center gap-1.5 text-[10.5px] font-medium text-[#25D366]">
                  <span className="size-1.5 rounded-full bg-[#25D366]" />
                  {p.de}
                </span>
              )}
              <span className="block">{p.t}</span>
            </motion.span>
          ))}
        </div>
      )}
    </div>
  );
}
