"use client";

import { useEffect, useState } from "react";

/* Índice lateral del artículo ("En esta página"): cada sección con sus
   minutos, la sección visible resaltada con una barra blanca y, abajo, los
   minutos que faltan según cuánto se ha leído del cuerpo (#articulo-cuerpo). */

type Item = { id: string; text: string; min: number };

export default function IndiceArticulo({ items, total }: { items: Item[]; total: number }) {
  const [activo, setActivo] = useState(items[0]?.id);
  const [restantes, setRestantes] = useState(total);

  useEffect(() => {
    let frame = 0;
    const medir = () => {
      frame = 0;
      // Sección activa: la última cuyo título ya pasó la franja superior.
      const limite = window.innerHeight * 0.3;
      let actual = items[0]?.id;
      for (const it of items) {
        const el = document.getElementById(it.id);
        if (el && el.getBoundingClientRect().top <= limite) actual = it.id;
      }
      setActivo(actual);

      // Minutos restantes según el avance dentro del cuerpo.
      const cuerpo = document.getElementById("articulo-cuerpo");
      if (cuerpo) {
        const r = cuerpo.getBoundingClientRect();
        const leido = Math.min(1, Math.max(0, (window.innerHeight * 0.5 - r.top) / r.height));
        setRestantes(Math.ceil(total * (1 - leido)));
      }
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(medir);
    };
    medir();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [items, total]);

  return (
    <nav aria-label="En esta página">
      <p className="text-sm font-medium text-white">En esta página</p>
      <ol className="mt-4 flex flex-col border-l border-white/[0.12]">
        {items.map((it) => {
          const on = it.id === activo;
          return (
            <li key={it.id}>
              <a
                href={`#${it.id}`}
                aria-current={on ? "location" : undefined}
                className={`-ml-px flex items-start justify-between gap-4 border-l-2 py-2 pl-4 text-sm leading-snug transition-colors ${
                  on
                    ? "border-white font-medium text-white"
                    : "border-transparent text-white/50 hover:text-white/80"
                }`}
              >
                <span>{it.text}</span>
                <span className="shrink-0 font-normal text-white/40 tabular-nums">{it.min} min</span>
              </a>
            </li>
          );
        })}
      </ol>
      <p className="mt-5 text-sm text-white/45" aria-live="polite">
        {restantes >= total ? `${total} min de lectura` : restantes > 0 ? `${restantes === 1 ? "Falta" : "Faltan"} ${restantes} min` : "Lectura terminada"}
      </p>
    </nav>
  );
}
