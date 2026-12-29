"use client";

import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { motion } from "framer-motion";

type Item = { key: string; node: ReactNode; /** ocupa las dos columnas */ wide?: boolean };

/* Despliegue tipo "toast stack" (bencho.dev/blocks/toast-stack): las tarjetas
   arrancan apiladas al centro —con peek, escala y opacidad decreciente hacia
   atrás— y se abren en abanico hacia sus posiciones reales de la grilla, solas,
   cuando la sección entra a la vista. Medimos el desfase de cada tarjeta contra
   su celda real, así el efecto funciona igual en 1 o 2 columnas. SSR y
   "prefers-reduced-motion" muestran las tarjetas ya desplegadas. */

export default function CardStack({
  items,
  className = "",
}: {
  items: Item[];
  className?: string;
}) {
  const gridRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const offsets = useRef<{ x: number; y: number }[]>([]);
  // "open" = tarjetas en su lugar (estado para SSR / sin JS).
  const [phase, setPhase] = useState<"open" | "stacked" | "deploying">("open");

  // Medir las posiciones reales y colapsar al montar, antes de pintar.
  useLayoutEffect(() => {
    const grid = gridRef.current;
    const cards = cardRefs.current;
    if (!grid || cards.length !== items.length || cards.some((c) => !c)) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const gridRect = grid.getBoundingClientRect();
    const first = cards[0]!.getBoundingClientRect();
    const cx = gridRect.left + gridRect.width / 2;
    offsets.current = cards.map((el, i) => {
      const r = el!.getBoundingClientRect();
      return {
        x: cx - (r.left + r.width / 2),
        y: first.top - r.top + i * 16,
      };
    });
    setPhase("stacked");
  }, [items.length]);

  // Al entrar a la vista, desplegar.
  useEffect(() => {
    if (phase !== "stacked") return;
    const grid = gridRef.current;
    if (!grid) return;
    let timer: ReturnType<typeof setTimeout>;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          io.disconnect();
          timer = setTimeout(() => setPhase("deploying"), 180);
        }
      },
      { threshold: 0.3 }
    );
    io.observe(grid);
    return () => {
      io.disconnect();
      clearTimeout(timer);
    };
  }, [phase]);

  const n = items.length;

  return (
    <div
      ref={gridRef}
      className={`grid gap-4 md:grid-cols-2 lg:gap-5 ${className}`}
    >
      {items.map((it, i) => {
        const off = offsets.current[i];
        const stacked = phase === "stacked" && off;
        const target = stacked
          ? {
              x: off.x,
              y: off.y,
              scale: 1 - i * 0.04,
              opacity: i === 0 ? 1 : Math.max(0.18, 1 - i * 0.28),
            }
          : { x: 0, y: 0, scale: 1, opacity: 1 };
        return (
          <motion.div
            key={it.key}
            ref={(el) => {
              cardRefs.current[i] = el;
            }}
            className={it.wide ? "md:col-span-2" : undefined}
            initial={false}
            animate={target}
            transition={
              phase === "deploying"
                ? { type: "spring", stiffness: 220, damping: 28, delay: i * 0.08 }
                : { duration: 0 }
            }
            style={{
              zIndex: n - i,
              transformOrigin: "center top",
              willChange: "transform",
            }}
          >
            {it.node}
          </motion.div>
        );
      })}
    </div>
  );
}
