"use client";

import { VoiceRing } from "voice-ring";

/* Tarjeta "Soporte": un anillo de voz decorativo (voice-ring) en lugar del
   asistente anterior. No pide micrófono —en una landing sería intrusivo—; se
   anima solo con un nivel sintético que respira despacio. El bloque ocupa la
   misma altura (aspect-video) que los videos de las otras tarjetas, para que
   los títulos queden alineados, y lleva debajo un texto con brillo que barre
   de izquierda a derecha. */

export default function SoporteRing() {
  return (
    <div className="flex aspect-video w-full flex-col items-center justify-center gap-2">
      <VoiceRing
        type="ring"
        state="speaking"
        size={200}
        emotion="calm"
        level={() => 0.32 + 0.26 * (Math.sin(Date.now() / 650) * 0.5 + 0.5)}
        aria-hidden
      />
      <span className="shimmer-text text-sm font-medium">
        Siempre en línea, listos para responder
      </span>
    </div>
  );
}
