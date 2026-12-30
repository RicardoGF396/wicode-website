"use client";

import { useEffect, useRef, useState } from "react";
import AgentRelay from "./AgentRelay";

/* Soporte y evolución: cada solicitud del cliente se enruta según el
   vocabulario del Centro de atención (error se corrige, cambio se cotiza,
   duda se guía). Agent Relay de React Bits, que se anima solo: cada pocos
   segundos manda el pulso al siguiente tipo. Si la persona elige uno, se
   queda ahí un rato antes de seguir. Con movimiento reducido no rota. */

const icono = (d: string) => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d={d} />
  </svg>
);

const TIPOS = [
  { id: "error", name: "Error", task: "Se corrige", color: "#ff8a7a", icon: icono("M12 8v5M12 16.5v.5M10.3 3.9 2.6 17.2A2 2 0 0 0 4.3 20h15.4a2 2 0 0 0 1.7-2.8L13.7 3.9a2 2 0 0 0-3.4 0Z") },
  { id: "cambio", name: "Cambio", task: "Se cotiza", color: "#5c9dff", icon: icono("M4 20h4L19 9a2.8 2.8 0 0 0-4-4L4 16v4ZM13.5 6.5l4 4") },
  { id: "duda", name: "Duda", task: "Te guiamos", color: "#46bfa6", icon: icono("M9.1 9a3 3 0 1 1 4.2 2.7c-.8.4-1.3 1.1-1.3 2V14M12 17.5v.5M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20Z") },
];

export default function SoporteRelay({ width = 340 }: { width?: number }) {
  const [i, setI] = useState(0);
  const pausa = useRef(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = window.setInterval(() => {
      if (Date.now() < pausa.current) return;
      setI((n) => (n + 1) % TIPOS.length);
    }, 2600);
    return () => window.clearInterval(t);
  }, []);

  return (
    <div className="flex w-full justify-center" style={{ colorScheme: "dark" }}>
      <AgentRelay
        agents={TIPOS}
        value={TIPOS[i].id}
        defaultValue={TIPOS[0].id}
        onChange={(id: string) => {
          pausa.current = Date.now() + 8000;
          setI(TIPOS.findIndex((t) => t.id === id));
        }}
        label="Tu folio"
        ariaLabel="Tipo de solicitud"
        width={width}
        spacing={10}
        duration={820}
      />
    </div>
  );
}
