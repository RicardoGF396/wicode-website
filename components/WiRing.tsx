"use client";

import { VoiceRing, type VoiceOrbState } from "voice-ring";

/* El asistente wi: anillo de voz (voice-ring) en la parte superior de la
   pantalla, con lo que "dice" debajo. Los estados siguen la conversación:
   listening mientras el visitante elige, processing al armar el mapa,
   speaking al presentar el resultado. Sin micrófono: el nivel es sintético. */

export default function WiRing({
  state = "listening",
  say,
  size = 112,
}: {
  state?: VoiceOrbState;
  say: string;
  size?: number;
}) {
  const level =
    state === "speaking"
      ? () => 0.35 + 0.3 * (Math.sin(Date.now() / 420) * 0.5 + 0.5)
      : state === "processing"
        ? () => 0.5
        : () => 0.14 + 0.08 * (Math.sin(Date.now() / 900) * 0.5 + 0.5);

  return (
    <div className="flex flex-col items-center text-center">
      <div className="relative grid place-items-center" style={{ width: size, height: size }}>
        <VoiceRing type="ring" state={state} size={size} emotion="calm" level={level} aria-hidden />
      </div>
      <p className="mt-1 font-mono text-[11px] tracking-[0.18em] text-accent/80 uppercase">wi</p>
      <p
        key={say}
        className="swap-in mt-2 max-w-[34rem] text-[15px] leading-snug text-white/70 text-balance sm:text-base"
        aria-live="polite"
      >
        {say}
      </p>
    </div>
  );
}
