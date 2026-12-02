"use client";

import { useState } from "react";
import { VoiceRing } from "voice-ring";
import { pedirWi } from "@/lib/wiClient";
import { track } from "@/lib/tracking";

/* "Resume este artículo con IA": wi lee el artículo y devuelve 3–4 viñetas. */
export default function ResumenIA({ slug }: { slug: string }) {
  const [state, setState] = useState<"idle" | "loading" | "done" | "error">("idle");
  const [text, setText] = useState("");

  const run = async () => {
    setState("loading");
    setText("");
    track("lab_resumen_ia", { slug });
    try {
      await pedirWi({ mode: "resumen", slug }, setText);
      setState("done");
    } catch {
      setState("error");
    }
  };

  return (
    <div className="rounded-[20px] border border-white/[0.08] bg-[#0e0e0d] p-4">
      {state === "idle" && (
        <button
          type="button"
          onClick={run}
          className="flex w-full items-center gap-3 text-left"
        >
          <span className="grid size-10 shrink-0 place-items-center">
            <VoiceRing type="ring" state="idle" size={36} emotion="calm" level={() => 0.2} aria-hidden />
          </span>
          <span>
            <span className="block text-sm font-medium">Resume este artículo con IA</span>
            <span className="block text-xs text-white/45">wi te lo cuenta en cuatro líneas</span>
          </span>
        </button>
      )}
      {state !== "idle" && (
        <div>
          <div className="flex items-center gap-3">
            <VoiceRing
              type="ring"
              state={state === "loading" ? "processing" : "speaking"}
              size={36}
              emotion="calm"
              level={() => (state === "loading" ? 0.5 : 0.3)}
              aria-hidden
            />
            <span className="font-mono text-[11px] tracking-[0.18em] text-accent uppercase">
              wi · {state === "loading" ? "leyendo…" : "resumen"}
            </span>
          </div>
          <div className="mt-3 text-sm leading-relaxed whitespace-pre-line text-white/75" aria-live="polite">
            {text || (state === "error" ? "No pude leerlo ahora. Intenta de nuevo." : "…")}
          </div>
          {state !== "loading" && (
            <button type="button" onClick={run} className="mt-3 text-xs text-white/45 hover:text-white">
              Volver a resumir
            </button>
          )}
        </div>
      )}
    </div>
  );
}
