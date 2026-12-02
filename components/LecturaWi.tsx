"use client";

import { useEffect, useRef, useState } from "react";
import { pedirWi } from "@/lib/wiClient";
import type { Answers } from "@/lib/diagnostico";

/* Resultado del Diagnóstico: wi lee las respuestas y escribe 3–4 frases
   personalizadas (modelo vía AI Gateway o wi de reglas). */
export default function LecturaWi({ answers, empresa }: { answers: Answers; empresa?: string }) {
  const [text, setText] = useState("");
  const [done, setDone] = useState(false);
  const started = useRef(false);

  useEffect(() => {
    if (started.current) return;
    started.current = true;
    const ctrl = new AbortController();
    pedirWi({ mode: "diagnostico", answers, empresa }, setText, ctrl.signal)
      .catch(() => setText("Lo revisamos juntos en la cita 1."))
      .finally(() => setDone(true));
    return () => ctrl.abort();
  }, [answers, empresa]);

  return (
    <div className="mt-6 rounded-[20px] border border-accent/25 bg-accent/[0.06] p-5">
      <p className="font-mono text-[11px] tracking-[0.18em] text-accent uppercase">wi · lo que veo</p>
      <p className="mt-2 text-[15px] leading-relaxed text-white/80" aria-live="polite">
        {text || "…"}
        {!done && <span className="ml-0.5 inline-block h-4 w-2 animate-pulse bg-white/60 align-middle" aria-hidden />}
      </p>
    </div>
  );
}
