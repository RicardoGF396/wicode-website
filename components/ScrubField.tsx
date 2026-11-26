"use client";

import {
  useId,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent as RKeyboardEvent,
  type PointerEvent as RPointerEvent,
} from "react";

/* ScrubField — chip numérico que se arrastra para "rascar" el valor, con una
   barra de progreso interna que crece con el valor, rebote elástico en los
   límites y clic para escribir. Etiqueta a la izquierda (sobre el relleno) y
   valor a la derecha, estilo reactbits. Sin dependencias externas. */

const clamp = (v: number, min: number, max: number) =>
  Math.min(max, Math.max(min, v));

const snap = (v: number, step: number) => {
  const inv = 1 / step;
  return Math.round(v * inv) / inv;
};

export default function ScrubField({
  label,
  value,
  min,
  max,
  step,
  onChange,
  format,
  pxPerStep,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  onChange: (v: number) => void;
  /** Cómo se muestra el valor (p. ej. "$1,500"). Por defecto, el número. */
  format?: (v: number) => string;
  /** Píxeles de arrastre por paso. Si se omite, se calcula para que todo
      el rango se cruce en ~600 px de arrastre. */
  pxPerStep?: number;
}) {
  const id = useId();
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState("");
  const [dragging, setDragging] = useState(false);
  const [overshoot, setOvershoot] = useState(0);
  const drag = useRef<{ x: number; base: number; moved: boolean } | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const totalSteps = Math.max(1, (max - min) / step);
  const perStep = pxPerStep ?? clamp(600 / totalSteps, 2.5, 40);
  const pct = clamp(((value - min) / (max - min)) * 100, 0, 100);
  const display = format ? format(value) : value.toLocaleString("es-MX");

  const startEdit = () => {
    setDraft(String(value));
    setEditing(true);
    requestAnimationFrame(() => {
      inputRef.current?.focus();
      inputRef.current?.select();
    });
  };

  const onPointerDown = (e: RPointerEvent<HTMLButtonElement>) => {
    if (editing) return;
    e.currentTarget.setPointerCapture?.(e.pointerId);
    drag.current = { x: e.clientX, base: value, moved: false };
    setDragging(true);
  };

  const onPointerMove = (e: RPointerEvent<HTMLButtonElement>) => {
    const d = drag.current;
    if (!d) return;
    const dx = e.clientX - d.x;
    if (Math.abs(dx) > 3) d.moved = true;
    const raw = d.base + (dx / perStep) * step;
    const next = clamp(snap(raw, step), min, max);
    if (next !== value) onChange(next);
    // Rebote elástico: desplazamiento amortiguado al empujar más allá del límite.
    let over = 0;
    if (raw < min) over = raw - min;
    else if (raw > max) over = raw - max;
    const overSteps = over / step;
    setOvershoot(
      over === 0 ? 0 : Math.sign(overSteps) * Math.min(28, Math.sqrt(Math.abs(overSteps)) * 7),
    );
  };

  const endDrag = () => {
    const d = drag.current;
    drag.current = null;
    setDragging(false);
    setOvershoot(0);
    if (d && !d.moved) startEdit();
  };

  const commit = () => {
    const n = Number(draft.replace(/[^0-9.-]/g, ""));
    if (!Number.isNaN(n) && draft.trim() !== "") {
      onChange(clamp(snap(n, step), min, max));
    }
    setEditing(false);
  };

  const onKeyDown = (e: RKeyboardEvent<HTMLButtonElement>) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      startEdit();
      return;
    }
    let delta = 0;
    if (e.key === "ArrowRight" || e.key === "ArrowUp") delta = step;
    if (e.key === "ArrowLeft" || e.key === "ArrowDown") delta = -step;
    if (e.key === "PageUp") delta = step * 10;
    if (e.key === "PageDown") delta = -step * 10;
    if (delta) {
      e.preventDefault();
      onChange(clamp(snap(value + delta, step), min, max));
    }
  };

  return (
    <div
      style={
        {
          transform: `translateX(${overshoot}px)`,
          transition: dragging ? "none" : "transform .4s cubic-bezier(.22,1,.36,1)",
        } as CSSProperties
      }
      className={`relative overflow-hidden rounded-2xl border transition-colors ${
        dragging ? "border-accent/50 bg-white/[0.04]" : "border-white/10 bg-white/[0.03]"
      }`}
    >
      {/* barra de progreso interna: crece con el valor */}
      <span
        aria-hidden
        className={`absolute inset-y-0 left-0 ${dragging ? "bg-white/[0.16]" : "bg-white/[0.11]"}`}
        style={{
          width: `${pct}%`,
          transition: dragging ? "none" : "width .18s ease-out, background-color .2s",
        }}
      />

      {editing ? (
        <div className="relative z-10 flex items-center justify-between gap-3 px-4 py-3.5">
          <span className="truncate text-[15px] font-medium text-white/90">{label}</span>
          <input
            ref={inputRef}
            value={draft}
            inputMode="decimal"
            aria-label={label}
            onChange={(e) => setDraft(e.target.value)}
            onBlur={commit}
            onKeyDown={(e) => {
              if (e.key === "Enter") commit();
              if (e.key === "Escape") setEditing(false);
            }}
            className="font-display w-24 shrink-0 bg-transparent text-right text-[clamp(1.3rem,3vw,1.6rem)] leading-none font-medium tracking-[-0.02em] text-white tabular-nums outline-none"
          />
        </div>
      ) : (
        <button
          id={id}
          type="button"
          role="spinbutton"
          aria-valuenow={value}
          aria-valuemin={min}
          aria-valuemax={max}
          aria-label={label}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          onKeyDown={onKeyDown}
          className="relative z-10 flex w-full cursor-ew-resize touch-none items-center justify-between gap-3 px-4 py-3.5 text-left select-none focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent"
        >
          <span className="truncate text-[15px] font-medium text-white/90">{label}</span>
          <span className="font-display shrink-0 text-[clamp(1.3rem,3vw,1.6rem)] leading-none font-medium tracking-[-0.02em] text-white tabular-nums">
            {display}
          </span>
        </button>
      )}
    </div>
  );
}
