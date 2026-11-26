"use client";

import { useEffect, useRef, useState } from "react";
import { createAvatar } from "@dicebear/core";
import { avataaars } from "@dicebear/collection";

/* Escena 3 de "El problema": notificaciones push estilo iPhone. Tres mensajes
   de WhatsApp de clientes reclamando por entregas, sin que nadie en la oficina
   pueda responder. Los avatares se generan con DiceBear (librería de avatares),
   deterministas por "seed" para que no haya desajuste entre servidor y cliente. */

const avatarFor = (seed: string) =>
  createAvatar(avataaars, {
    seed,
    radius: 50,
    backgroundColor: ["b6e3f4", "c0aede", "d1d4f9", "ffd5dc", "ffdfbf", "d1f4d9"],
  }).toDataUri();

type Noti = { name: string; msg: string; time: string; seed: string };

const NOTIS: Noti[] = [
  {
    name: "Constructora Mía",
    msg: "¿Por qué no ha llegado mi pedido? Quedaron de entregarlo antes del mediodía. 😠",
    time: "ahora",
    seed: "Constructora Mia",
  },
  {
    name: "Taller Gómez",
    msg: "El pedido ya llegó, pero con más de 3 horas de retraso. Así no se puede.",
    time: "hace 4 min",
    seed: "Taller Gomez",
  },
  {
    name: "Plaza Centro",
    msg: "Me entregaron el pedido incompleto, faltaron 2 cajas. ¿Con quién lo resuelvo?",
    time: "hace 11 min",
    seed: "Plaza Centro",
  },
];

const AVATARS = NOTIS.map((n) => avatarFor(n.seed));

function WhatsAppGlyph({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} fill="currentColor" aria-hidden>
      <path d="M16 .4C7.4.4.4 7.4.4 16c0 2.8.7 5.4 2 7.8L.3 31.6l8-2.1c2.3 1.2 4.9 1.9 7.7 1.9 8.6 0 15.6-7 15.6-15.6S24.6.4 16 .4zm0 28.5c-2.5 0-4.8-.7-6.9-1.8l-.5-.3-4.7 1.2 1.3-4.6-.3-.5a12.8 12.8 0 0 1-2-6.9C3.1 9 8.9 3.2 16 3.2S28.9 9 28.9 16 23.1 28.9 16 28.9zm7.1-9.6c-.4-.2-2.3-1.1-2.6-1.3-.3-.1-.6-.2-.9.2-.2.4-.9 1.3-1.1 1.5-.2.2-.4.3-.8.1-.4-.2-1.6-.6-3.1-1.9-1.1-1-1.9-2.3-2.1-2.7-.2-.4 0-.6.2-.8.2-.2.4-.4.5-.7.2-.2.2-.4.4-.7.1-.3 0-.5 0-.7-.1-.2-.8-2-1.1-2.7-.3-.7-.6-.6-.8-.6h-.7c-.2 0-.6.1-.9.4-.3.4-1.2 1.2-1.2 2.9s1.2 3.4 1.4 3.6c.2.2 2.5 3.8 6 5.3.8.4 1.5.6 2 .8.8.3 1.6.2 2.2.1.7-.1 2.3-.9 2.6-1.9.3-.9.3-1.6.2-1.8-.1-.1-.3-.2-.7-.4z" />
    </svg>
  );
}

export default function PushNotifications() {
  const ref = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setOn(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            setOn(true);
            io.disconnect();
          }
        }
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className="flex flex-col gap-2.5" aria-label="Notificaciones de WhatsApp de clientes">
      {NOTIS.map((n, i) => (
        <div
          key={n.name}
          className={`flex items-start gap-3 rounded-[22px] border border-white/10 bg-white/[0.07] px-3.5 py-3 shadow-[0_10px_30px_-12px_rgb(0_0_0/0.6)] backdrop-blur-xl ${
            on ? "bubble-in" : "opacity-0"
          }`}
          style={on ? { animationDelay: `${i * 260}ms` } : undefined}
        >
          {/* avatar del contacto + distintivo de WhatsApp */}
          <div className="relative shrink-0">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={AVATARS[i]}
              alt=""
              aria-hidden
              className="size-11 rounded-full bg-white/10 object-cover"
            />
            <span className="absolute -right-0.5 -bottom-0.5 grid size-5 place-items-center rounded-full bg-[#25D366] text-white ring-2 ring-[#121211]">
              <WhatsAppGlyph className="size-3" />
            </span>
          </div>

          {/* contenido de la notificación */}
          <div className="min-w-0 flex-1">
            <div className="flex items-baseline justify-between gap-2">
              <p className="truncate text-[14px] font-semibold text-white">{n.name}</p>
              <span className="shrink-0 text-[11px] text-white/45">{n.time}</span>
            </div>
            <p className="mt-0.5 line-clamp-2 text-[13px] leading-snug text-white/70">{n.msg}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
