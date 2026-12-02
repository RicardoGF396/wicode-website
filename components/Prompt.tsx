"use client";

import { useEffect, useState } from "react";

/* Acento monoespaciado "tipo IA" (ítem 7 de Marketing): una línea que se
   escribe en vivo con cursor, como un prompt. Varias líneas se escriben en
   secuencia. Respeta prefers-reduced-motion (aparece completa). */

export default function Prompt({
  lines,
  className = "",
  speed = 28,
  loop = false,
}: {
  lines: string[];
  className?: string;
  /** ms por carácter */
  speed?: number;
  loop?: boolean;
}) {
  const [idx, setIdx] = useState(0);
  const [n, setN] = useState(0);
  const [reduce, setReduce] = useState(false);

  useEffect(() => {
    setReduce(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  useEffect(() => {
    if (reduce) return;
    const line = lines[idx] ?? "";
    if (n < line.length) {
      const t = window.setTimeout(() => setN(n + 1), speed);
      return () => window.clearTimeout(t);
    }
    if (idx < lines.length - 1 || loop) {
      const t = window.setTimeout(() => {
        setIdx((idx + 1) % lines.length);
        setN(0);
      }, 1100);
      return () => window.clearTimeout(t);
    }
  }, [n, idx, lines, speed, loop, reduce]);

  const done = reduce ? lines : lines.slice(0, idx);
  const current = reduce ? "" : (lines[idx] ?? "").slice(0, n);

  return (
    <div className={`font-mono text-[13px] leading-7 text-white/70 ${className}`} aria-label={lines.join(" ")}>
      {done.map((l) => (
        <p key={l} className={l.startsWith("✓") ? "text-accent" : ""}>
          {l}
        </p>
      ))}
      {!reduce && (
        <p className={current.startsWith("✓") ? "text-accent" : ""}>
          {current}
          <span className="ml-0.5 inline-block h-[1.1em] w-[0.55em] translate-y-[3px] animate-pulse bg-white/60" aria-hidden />
        </p>
      )}
    </div>
  );
}
