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
const DURACION: Record<Fase, number> = { escucha: 3600, procesa: 2400, responde: 4600 };

/* ruido suave (value noise): valores al azar en cada entero, unidos con una
   curva, para que la "voz" suba y baje sin el vaivén mecánico de un seno */
const azar = (n: number) => {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};
const ruido = (t: number) => {
  const i = Math.floor(t);
  const f = t - i;
  const k = f * f * (3 - 2 * f);
  return azar(i) * (1 - k) + azar(i + 1) * k;
};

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

  /* nivel de "voz": sílabas (~2 por segundo) dentro de frases que van y
     vienen, con pausas cortas, como alguien hablando con calma. El cliente
     habla un poco más fuerte que la respuesta de wi. */
  const nivel = () => {
    const f = faseRef.current;
    if (f === "procesa") return 0.12;
    const s = (performance.now() - desde.current) / 1000;
    const silabas = ruido(s * 2.2 + 7);
    const frase = Math.min(1, Math.max(0, ruido(s * 0.45 + 3) * 1.6 - 0.25));
    const entrada = Math.min(1, s / 0.8); // arranca suave al cambiar de turno
    const voz = (0.35 + silabas * 0.65) * frase * entrada;
    return (f === "escucha" ? 0.42 : 0.3) * voz;
  };

  /* "procesando": el brillo se junta en un haz que va y viene por el borde
     (la versión gratuita de voice-glow no trae `processing`; se arma con `motion`) */
  const movimiento = (): VoiceBeamMotion => {
    const meta = faseRef.current === "procesa" ? 1 : 0;
    junta.current += (meta - junta.current) * 0.035;
    const t = (performance.now() - desde.current) / 1000;
    return { gather: junta.current, offset: Math.sin(t * 1.4) * 0.6, stretch: 0.25, heldLevel: 0.4 };
  };

  const pregunta = GUION[paso * 2];
  const respuesta = GUION[paso * 2 + 1];
  const estado = fase === "escucha" ? "Escuchando…" : fase === "procesa" ? "Buscando en tu sistema…" : "wi responde";

  const telefono = (
    <div className="w-[236px] shrink-0 rounded-[44px] border border-white/[0.14] bg-[#151514] p-[7px] shadow-[0_30px_80px_-20px_rgba(0,0,0,0.8)]">
      <VoiceBeam type="mobile" level={nivel} motion={movimiento} colorVariant="ocean" theme="dark" strength={0.85} attack={0.55} release={1.4} flow={18}>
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
