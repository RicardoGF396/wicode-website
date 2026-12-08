"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/* Envoltorio para fondos animados pesados (WebGL / canvas).
   - Solo monta el efecto cuando la sección está cerca de la pantalla y lo
     desmonta al alejarse, para liberar el lienzo y su memoria de GPU.
     Con `keepMounted` lo monta una vez y lo deja (útil en el hero, donde
     volver a montarlo repetiría la animación de entrada).
   - En equipos modestos (≤ 4 GB de memoria reportada), con ahorro de datos
     o con "movimiento reducido", no monta nada: queda el fondo estático. */

type NavigatorLite = Navigator & {
  deviceMemory?: number;
  connection?: { saveData?: boolean };
};

export function prefiereLigero(): boolean {
  if (typeof window === "undefined") return false;
  const nav = navigator as NavigatorLite;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return true;
  if (nav.connection?.saveData) return true;
  if (typeof nav.deviceMemory === "number" && nav.deviceMemory <= 4) return true;
  return false;
}

export default function HeavyEffect({
  children,
  className = "",
  margin = "400px",
  keepMounted = false,
}: {
  children: ReactNode;
  className?: string;
  /** Distancia (rootMargin) a la que empieza a montarse. */
  margin?: string;
  keepMounted?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [montado, setMontado] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefiereLigero()) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setMontado(true);
          if (keepMounted) io.disconnect();
        } else if (!keepMounted) {
          setMontado(false);
        }
      },
      { rootMargin: `${margin} 0px` },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [margin, keepMounted]);

  return (
    <div ref={ref} className={className} aria-hidden>
      {montado ? children : null}
    </div>
  );
}
