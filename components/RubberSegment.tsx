"use client";

import { useEffect, useRef, useState } from "react";

/* RubberSegment — control segmentado cuyo "pulgar" se estira para cruzar el
   hueco entre opciones y se comprime al llegar (stretch → squash). Reemplaza
   los chips/tabs genéricos. Sin dependencias: se mide el DOM y se anima con
   CSS usando un easing elástico. */

type Opt = { value: string; label: string };

export default function RubberSegment({
  options,
  value,
  onChange,
  ariaLabel,
}: {
  options: Opt[];
  value: string;
  onChange: (v: string) => void;
  ariaLabel?: string;
}) {
  const listRef = useRef<HTMLDivElement>(null);
  const btnRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const prev = useRef(value);
  const [thumb, setThumb] = useState<{ left: number; width: number } | null>(null);

  const measure = (idx: number) => {
    const list = listRef.current;
    const el = btnRefs.current[idx];
    if (!list || !el) return null;
    const lr = list.getBoundingClientRect();
    const r = el.getBoundingClientRect();
    return { left: r.left - lr.left + list.scrollLeft, width: r.width };
  };

  // Reposiciona con estiramiento + compresión al cambiar la selección.
  useEffect(() => {
    const idx = options.findIndex((o) => o.value === value);
    const target = measure(idx);
    if (!target) return;
    const prevIdx = options.findIndex((o) => o.value === prev.current);
    const from = measure(prevIdx);
    prev.current = value;
    if (from && prevIdx !== idx) {
      // Fase 1: el pulgar se estira para abarcar origen y destino.
      const left = Math.min(from.left, target.left);
      const right = Math.max(from.left + from.width, target.left + target.width);
      setThumb({ left, width: right - left });
      // Fase 2: se comprime hasta la opción destino.
      const t = setTimeout(() => setThumb(target), 170);
      return () => clearTimeout(t);
    }
    setThumb(target);
  }, [value, options]);

  // Posición inicial y recálculo al cambiar de tamaño.
  useEffect(() => {
    const resettle = () => {
      const m = measure(options.findIndex((o) => o.value === value));
      if (m) setThumb(m);
    };
    resettle();
    const ro = new ResizeObserver(resettle);
    if (listRef.current) ro.observe(listRef.current);
    return () => ro.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [options]);

  return (
    <div
      ref={listRef}
      role="tablist"
      aria-label={ariaLabel}
      className="relative flex w-full gap-1 overflow-x-auto rounded-full bg-white/[0.06] p-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
    >
      {thumb && (
        <span
          aria-hidden
          className="pointer-events-none absolute top-1 bottom-1 rounded-full bg-white/[0.12] transition-[left,width] duration-[260ms] ease-[cubic-bezier(0.34,1.56,0.64,1)]"
          style={{ left: thumb.left, width: thumb.width }}
        />
      )}
      {options.map((o, i) => (
        <button
          key={o.value}
          ref={(el) => {
            btnRefs.current[i] = el;
          }}
          type="button"
          role="tab"
          aria-selected={o.value === value}
          onClick={() => onChange(o.value)}
          className={`relative z-10 shrink-0 rounded-full px-4 py-2 text-sm whitespace-nowrap transition-colors sm:flex-1 sm:basis-0 ${
            o.value === value
              ? "font-medium text-white"
              : "text-white/55 hover:text-white/85"
          }`}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}
