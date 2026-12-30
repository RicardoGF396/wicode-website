"use client";

import { useEffect, useRef, useState } from "react";
import { VoiceBeam, type VoiceBeamMotion } from "voice-glow";
import WiOrbe from "./WiOrbe";

/* IA para empresas: un teléfono con un asistente de voz. El brillo de
   voice-glow (type="mobile") vive en el borde inferior de la pantalla y se
   mueve con un nivel sintético: no pide micrófono. Ciclo: el cliente
   pregunta → la IA procesa (el brillo se junta en un haz) → responde.
   Si el sistema pide menos movimiento, se queda quieto en la primera pregunta.
   `recorte="inferior"` muestra solo la mitad de abajo del teléfono, para las
   tarjetas de la home (alto de video 16:9). */

const GUION = [
  { quien: "cliente", texto: "¿Ya llegó la factura de Papelera del Bajío?" },
  { quien: "ia", texto: "Sí, llegó hoy. Ya la capturé en el sistema con proveedor, total y fecha." },
  { quien: "cliente", texto: "¿Tenemos 200 cajas de 40×30 para mañana?" },
  { quien: "ia", texto: "Hay 340 en almacén. ¿Te aparto las 200 para el pedido?" },
] as const;

type Fase = "escucha" | "procesa" | "responde";
const DURACION: Record<Fase, number> = { escucha: 2600, procesa: 1500, responde: 3200 };

export default function IaTelefono({ recorte = "completo" }: { recorte?: "completo" | "inferior" }) {
  const [paso, setPaso] = useState(0); // par de mensajes (pregunta + respuesta)
  const [fase, setFase] = useState<Fase>("escucha");
  const faseRef = useRef<Fase>("escucha");
  const desde = useRef(0); // cuándo empezó la fase actual
  const junta = useRef(0); // 0 brillo de voz … 1 haz juntado

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let t: number;
    const siguiente = (f: Fase) => {
      faseRef.current = f;
      desde.current = performance.now();
      setFase(f);
      t = window.setTimeout(() => {
        if (f === "escucha") siguiente("procesa");
        else if (f === "procesa") siguiente("responde");
        else {
          setPaso((p) => (p + 1) % (GUION.length / 2));
          siguiente("escucha");
        }
      }, DURACION[f]);
    };
    siguiente("escucha");
    return () => window.clearTimeout(t);
  }, []);

  /* nivel de "voz": más vivo cuando habla el cliente, más parejo cuando responde */
  const nivel = () => {
    const f = faseRef.current;
    if (f === "procesa") return 0.25;
    const s = Date.now() / 1000;
    const onda = Math.abs(Math.sin(s * 5.3) * 0.6 + Math.sin(s * 8.9) * 0.4);
    return f === "escucha" ? 0.25 + onda * 0.6 : 0.2 + onda * 0.35;
  };

  /* "procesando": el brillo se junta en un haz que va y viene por el borde
     (la versión gratuita de voice-glow no trae `processing`; se arma con `motion`) */
  const movimiento = (): VoiceBeamMotion => {
    const meta = faseRef.current === "procesa" ? 1 : 0;
    junta.current += (meta - junta.current) * 0.08;
    const t = (performance.now() - desde.current) / 1000;
    return { gather: junta.current, offset: Math.sin(t * 3.2) * 0.75, stretch: 0.3, heldLevel: 0.55 };
  };

  const pregunta = GUION[paso * 2];
  const respuesta = GUION[paso * 2 + 1];
  const estado = fase === "escucha" ? "Escuchando…" : fase === "procesa" ? "Buscando en tu sistema…" : "wi responde";

  const telefono = (
    <div className="w-[236px] shrink-0 rounded-[44px] border border-white/[0.14] bg-[#151514] p-[7px] shadow-[0_30px_80px_-20px_rgba(0,0,0,0.8)]">
      <VoiceBeam type="mobile" level={nivel} motion={movimiento} colorVariant="ocean" theme="dark" strength={0.9}>
        <div className="relative flex h-[470px] flex-col overflow-hidden rounded-[37px] bg-[#0a0a09]">
          {/* isla */}
          <div className="mx-auto mt-2.5 h-[22px] w-[76px] rounded-full bg-black" />
          <div className="flex flex-col items-center pt-7">
            <WiOrbe size={84} state={fase === "procesa" ? "processing" : fase === "escucha" ? "listening" : "speaking"} />
            <p className="mt-3 text-[13px] font-medium text-white/80">wi · asistente</p>
            <p className="shimmer-text mt-1 text-[11px]">{estado}</p>
          </div>
          <div className="mt-auto flex flex-col gap-2 px-3.5 pb-16 text-[12.5px] leading-snug">
            <p key={`p${paso}`} className="animate-appear ml-auto max-w-[85%] rounded-2xl rounded-br-md bg-white/[0.09] px-3 py-2 text-white/85">
              {pregunta.texto}
            </p>
            {fase === "responde" && (
              <p key={`r${paso}`} className="animate-appear max-w-[88%] rounded-2xl rounded-bl-md bg-accent/[0.16] px-3 py-2 text-white/90">
                {respuesta.texto}
              </p>
            )}
          </div>
        </div>
      </VoiceBeam>
    </div>
  );

  if (recorte === "inferior") {
    return (
      <div
        className="flex aspect-video w-full items-end justify-center overflow-hidden"
        style={{ maskImage: "linear-gradient(to bottom, transparent 0%, black 28%)" }}
        aria-hidden
      >
        <div className="translate-y-[2px]">{telefono}</div>
      </div>
    );
  }
  return (
    <div className="flex w-full justify-center py-2" aria-hidden>
      {telefono}
    </div>
  );
}
