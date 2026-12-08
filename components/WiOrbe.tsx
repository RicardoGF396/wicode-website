"use client";

import { VoiceRing, type VoiceOrbState } from "voice-ring";

/* wi, el anillo que representa a wicode (el mismo del Diagnóstico), sin
   texto: solo el anillo respirando. Nivel sintético, sin micrófono. */
export default function WiOrbe({
  size = 96,
  state = "listening",
  className = "",
}: {
  size?: number;
  state?: VoiceOrbState;
  className?: string;
}) {
  const level = () => 0.14 + 0.08 * (Math.sin(Date.now() / 900) * 0.5 + 0.5);
  return (
    <span className={`relative grid shrink-0 place-items-center ${className}`} style={{ width: size, height: size }}>
      <VoiceRing type="ring" state={state} size={size} emotion="calm" level={level} aria-hidden />
    </span>
  );
}
