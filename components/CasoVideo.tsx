"use client";

import { useRef, useState } from "react";

/* Tarjeta de video vertical (formato TikTok/Reel) para la sección Casos.
   - Botón de play con efecto glassmorphism (vidrio esmerilado) al centro.
   - Abajo: categoría + título sobre un degradado de negro (abajo) a
     transparente (arriba).
   Portada: TikTok ya no expone la miniatura por su API, así que por defecto se
   usa el PRIMER FRAME del propio video como portada (fragmento #t=0.1). Si
   quieres una portada específica, pasa una imagen en `poster`.
   Mientras no exista el .mp4 en public/videos/, la tarjeta muestra un fondo
   decorativo; al agregar el archivo, se reproduce con un clic. */

type Props = {
  title: string;
  categoria: string;
  src?: string;
  poster?: string;
};

function PlayIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
      <path d="M8 5.14v13.72a1 1 0 0 0 1.52.86l11.14-6.86a1 1 0 0 0 0-1.72L9.52 4.28A1 1 0 0 0 8 5.14z" />
    </svg>
  );
}

function PauseIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
      <rect x="6" y="5" width="4" height="14" rx="1.2" />
      <rect x="14" y="5" width="4" height="14" rx="1.2" />
    </svg>
  );
}

export default function CasoVideo({ title, categoria, src, poster }: Props) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  const toggle = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) v.play().catch(() => {});
    else v.pause();
  };

  // Sin `poster`, se usa el primer frame del video como portada: el fragmento
  // #t=0.1 hace que el navegador decodifique y pinte ese frame.
  const displaySrc = src ? (poster ? src : `${src}#t=0.1`) : undefined;

  return (
    <div className="group relative aspect-[9/16] overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0f0f0e]">
      {/* fondo decorativo (se ve cuando aún no hay video cargado) */}
      <div
        aria-hidden
        className="absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,rgba(92,157,255,0.12),transparent_62%)]"
      />

      {src && (
        <video
          ref={videoRef}
          src={displaySrc}
          poster={poster}
          playsInline
          preload="metadata"
          onClick={toggle}
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          onEnded={() => setPlaying(false)}
          className="absolute inset-0 h-full w-full cursor-pointer object-cover"
        />
      )}

      {/* botón play — glassmorphism */}
      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? "Pausar video" : "Reproducir video"}
        className={`absolute top-1/2 left-1/2 grid size-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-white shadow-[0_8px_32px_-8px_rgba(0,0,0,0.55)] backdrop-blur-md transition-all duration-300 hover:scale-105 hover:bg-white/20 ${
          playing ? "opacity-0 group-hover:opacity-100" : "opacity-100"
        }`}
      >
        {playing ? (
          <PauseIcon className="size-6" />
        ) : (
          <PlayIcon className="size-6" />
        )}
      </button>

      {/* degradado negro→transparente (abajo→arriba) con categoría y título */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/45 to-transparent p-5 pt-20">
        <p className="text-[11px] font-medium tracking-wide text-accent uppercase">
          {categoria}
        </p>
        <h3 className="font-display mt-1 text-lg leading-snug font-medium tracking-[-0.02em] text-white text-balance">
          {title}
        </h3>
      </div>
    </div>
  );
}
