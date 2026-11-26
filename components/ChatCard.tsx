"use client";

import { useEffect, useRef, useState } from "react";

/* Escena 2 de "El problema": tarjeta de chat estilo iMessage (ref. "iMessage
   Style Chat"). Los mensajes entran uno por uno al aparecer, el estado pasa
   de "Entregado" a "Leído" y al final alguien escribe la respuesta. */

type Msg = {
  side: "in" | "out";
  text?: string;
  file?: { name: string; size: string };
  reaction?: string;
};

const SCRIPT: Msg[] = [
  { side: "in", text: "Les paso la cotización actualizada del cliente" },
  { side: "in", file: { name: "cotizacion_v2.pdf", size: "128 KB" } },
  { side: "in", file: { name: "cotizacion_FINAL.pdf", size: "131 KB" }, text: "ahora sí con el descuento" },
  { side: "out", file: { name: "cotizacion_FINAL_ahora_si.pdf", size: "129 KB" } },
  { side: "in", text: "¿cuál es la buena? el cliente ya firmó una 🙏", reaction: "❓" },
  { side: "out", text: "la de $79,200… creo", reaction: "😬" },
];
const REPLY: Msg = { side: "in", text: "esa no era 😅" };
const STEP = 520;

function grouping(i: number, list: Msg[]) {
  const prev = list[i - 1]?.side === list[i].side;
  const next = list[i + 1]?.side === list[i].side;
  if (!prev && !next) return "single";
  if (!prev) return "first";
  if (!next) return "last";
  return "middle";
}

function radius(side: Msg["side"], g: string) {
  const s = side === "in" ? ["rounded-tl-[6px]", "rounded-bl-[6px]"] : ["rounded-tr-[6px]", "rounded-br-[6px]"];
  if (g === "single") return "";
  if (g === "first") return s[1];
  if (g === "last") return s[0];
  return `${s[0]} ${s[1]}`;
}

function Bubble({ m, g, on, delay }: { m: Msg; g: string; on: boolean; delay: number }) {
  const out = m.side === "out";
  return (
    <div
      className={`flex ${out ? "justify-end" : "justify-start"} ${on ? "bubble-in" : "opacity-0"} ${m.reaction ? "mt-2" : ""}`}
      style={on ? { animationDelay: `${delay}ms` } : undefined}
    >
      <div className="relative max-w-[84%]">
        <div
          className={`rounded-[18px] px-3 py-[7px] text-[13px] leading-snug ${radius(m.side, g)} ${
            out ? "bg-accent text-white" : "bg-white/[0.09] text-white/95"
          }`}
        >
          {m.file && (
            <div className="flex items-center gap-2.5">
              <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-white/15 text-[9px] font-bold tracking-wide">
                PDF
              </span>
              <div className="min-w-0">
                <p className="truncate font-medium">{m.file.name}</p>
                <p className="text-[11px] opacity-60">PDF · {m.file.size}</p>
              </div>
            </div>
          )}
          {m.file && m.text && <p className="mt-1.5 opacity-85">{m.text}</p>}
          {!m.file && m.text}
        </div>
        {m.reaction && (
          <span
            className={`absolute -top-3 rounded-full bg-[#2c2c2e] px-1.5 py-0.5 text-[11px] leading-none ring-2 ring-[#0f0f0e] ${
              out ? "-left-2" : "-right-2"
            }`}
          >
            {m.reaction}
          </span>
        )}
      </div>
    </div>
  );
}

export default function ChatCard() {
  const ref = useRef<HTMLElement>(null);
  const [on, setOn] = useState(false);
  const [status, setStatus] = useState<"Entregado" | "Leído">("Entregado");
  const [typing, setTyping] = useState(false);
  const [reply, setReply] = useState(false);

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

  /* después del último mensaje: Entregado → Leído → escribiendo… → respuesta */
  useEffect(() => {
    if (!on) return;
    const end = 150 + SCRIPT.length * STEP;
    const t1 = window.setTimeout(() => setStatus("Leído"), end + 700);
    const t2 = window.setTimeout(() => setTyping(true), end + 1400);
    const t3 = window.setTimeout(() => {
      setTyping(false);
      setReply(true);
    }, end + 3200);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, [on]);

  return (
    <section
      ref={ref}
      className="overflow-hidden rounded-[22px] border border-white/[0.08] bg-[#0f0f0e]"
      aria-label="Conversación del grupo de Ventas"
    >
      {/* cabecera */}
      <header className="flex items-center gap-3 px-4 py-3">
        <span className="grid size-9 place-items-center rounded-full bg-gradient-to-b from-[#8e8e93] to-[#636366] text-[13px] font-semibold text-white">
          V
        </span>
        <div className="min-w-0 leading-tight">
          <p className="truncate text-[14px] font-medium text-white">Ventas · grupo</p>
          <p className="text-[11px] text-white/45">iMessage · 4 personas</p>
        </div>
        <span className="ml-auto grid size-8 place-items-center rounded-full bg-white/[0.06] text-white/70">
          <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <path d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 0 0 2.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 0 1-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 0 0-1.091-.852H4.5A2.25 2.25 0 0 0 2.25 4.5v2.25Z" />
          </svg>
        </span>
      </header>
      <div className="h-px bg-white/[0.07]" />

      {/* hilo */}
      <div className="flex flex-col gap-[3px] px-3.5 pt-3 pb-2" aria-live="polite">
        <p className="mb-1.5 text-center text-[10px] text-white/35">Hoy 11:42</p>
        {SCRIPT.map((m, i) => (
          <Bubble key={i} m={m} g={grouping(i, SCRIPT)} on={on} delay={150 + i * STEP} />
        ))}
        <p
          className={`pr-1 text-right text-[10px] text-white/40 ${on ? "bubble-in" : "opacity-0"}`}
          style={on ? { animationDelay: `${150 + SCRIPT.length * STEP}ms` } : undefined}
        >
          <span key={status} className="swap-in inline-block">
            {status}
          </span>
        </p>
        {typing && (
          <div className="bubble-in flex justify-start">
            <div className="flex items-center gap-1 rounded-[18px] bg-white/[0.09] px-3.5 py-2.5">
              {[0, 1, 2].map((i) => (
                <span
                  key={i}
                  className="typing-dot block size-1.5 rounded-full bg-white/70"
                  style={{ animationDelay: `${i * 160}ms` }}
                />
              ))}
            </div>
          </div>
        )}
        {reply && <Bubble m={REPLY} g="single" on delay={0} />}
      </div>

      {/* composer */}
      <div className="px-3.5 pt-1 pb-3.5">
        <div className="flex items-center justify-between rounded-full border border-white/15 py-1 pr-1 pl-3.5 text-[13px] text-white/35">
          iMessage
          <span className="grid size-6 place-items-center rounded-full bg-accent/40 text-white">
            <svg viewBox="0 0 24 24" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <path d="M4.5 10.5 12 3m0 0 7.5 7.5M12 3v18" />
            </svg>
          </span>
        </div>
      </div>
    </section>
  );
}
