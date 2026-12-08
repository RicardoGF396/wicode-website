"use client";

import { useEffect, useRef } from "react";

/* Video decorativo en bucle que solo se reproduce mientras está en pantalla.
   Antes los videos de Servicios corrían siempre, aun fuera de la vista, y
   decodificaban miles de cuadros sin que nadie los viera.
   - preload="none" + portada: no descarga nada hasta acercarse.
   - Con "movimiento reducido" se queda en la portada. */
export default function LazyVideo({
  src,
  poster,
  className = "",
}: {
  src: string;
  poster?: string;
  className?: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          v.play().catch(() => {
            /* el navegador puede bloquear la reproducción; queda la portada */
          });
        } else {
          v.pause();
        }
      },
      { rootMargin: "120px 0px", threshold: 0.1 },
    );
    io.observe(v);
    const onHidden = () => {
      if (document.hidden) v.pause();
    };
    document.addEventListener("visibilitychange", onHidden);
    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", onHidden);
    };
  }, []);

  return (
    <video
      ref={ref}
      className={className}
      src={src}
      poster={poster}
      preload="none"
      loop
      muted
      playsInline
      aria-hidden
    />
  );
}
