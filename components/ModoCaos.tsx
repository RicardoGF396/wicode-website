"use client";

import { useEffect, useSyncExternalStore } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

/* Modo caos / modo orden (brief §9.3). Un interruptor en el menú cambia
   todo el sitio: en modo caos la página se ve como un negocio sin sistema
   (textos chuecos, post-its, pestañas de Excel, notificaciones de WhatsApp);
   en modo orden (el normal) todo vuelve a su lugar con una animación.

   El estado vive en <html data-modo="caos"> para que el CSS de globals.css
   tuerza el contenido sin tocar cada sección, y en sessionStorage para que
   se mantenga al navegar entre páginas. Esc regresa al orden. */

type Modo = "caos" | "orden";
const KEY = "wicode-modo";
const EVENT = "wicode:modo";

function leer(): Modo {
  return document.documentElement.dataset.modo === "caos" ? "caos" : "orden";
}

export function setModo(m: Modo) {
  const html = document.documentElement;
  /* Las transiciones solo se encienden durante el cambio, para no afectar
     otras animaciones del sitio. */
  html.dataset.modoTrans = "";
  window.clearTimeout(Number(html.dataset.modoTimer));
  html.dataset.modoTimer = String(window.setTimeout(() => delete html.dataset.modoTrans, 1100));
  if (m === "caos") html.dataset.modo = "caos";
  else delete html.dataset.modo;
  try {
    sessionStorage.setItem(KEY, m);
  } catch {
    /* sin almacenamiento: el modo dura solo en esta página */
  }
  window.dispatchEvent(new Event(EVENT));
}

function subscribe(cb: () => void) {
  window.addEventListener(EVENT, cb);
  return () => window.removeEventListener(EVENT, cb);
}

export function useModo(): Modo {
  return useSyncExternalStore(subscribe, leer, () => "orden");
}

/* ---------- Interruptor (va en el menú) ---------- */

export function ModoToggle({ className = "" }: { className?: string }) {
  const modo = useModo();
  const caos = modo === "caos";
  return (
    <button
      type="button"
      role="switch"
      aria-checked={caos}
      aria-label="Modo caos"
      title={caos ? "Volver al modo orden (Esc)" : "Ver tu negocio sin sistema"}
      onClick={() => setModo(caos ? "orden" : "caos")}
      className={`relative grid h-8 shrink-0 grid-cols-2 items-center rounded-full whitespace-nowrap lg:max-xl:h-7 lg:max-xl:w-12 bg-white/[0.06] p-0.5 font-mono text-[11px] tracking-[0.06em] ring-1 ring-white/10 transition-colors hover:bg-white/[0.1] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${className}`}
    >
      <span
        aria-hidden
        className={`absolute inset-y-0.5 left-0.5 w-[calc(50%-2px)] rounded-full transition-[translate,background-color] duration-300 ease-[cubic-bezier(.22,1,.36,1)] ${
          caos ? "translate-x-0 bg-[#f3e58a]" : "translate-x-full bg-white"
        }`}
      />
      <span aria-hidden className={`relative z-10 px-2.5 transition-colors lg:max-xl:hidden ${caos ? "text-[#3a3300]" : "text-white/55"}`}>
        caos
      </span>
      <span aria-hidden className={`relative z-10 px-2.5 transition-colors lg:max-xl:hidden ${caos ? "text-white/55" : "text-[#0c0c0d]"}`}>
        orden
      </span>
    </button>
  );
}

/* ---------- Capa de caos (va en el layout) ---------- */

type Pieza = {
  t: string;
  k: "nota" | "xls" | "wa";
  /** Posición en % de la ventana. */
  x: number;
  y: number;
  r: number;
  de?: string;
  movil?: boolean;
};

const PIEZAS: Pieza[] = [
  { t: "¿quién tiene el Excel bueno?", k: "nota", x: 6, y: 30, r: -7, movil: true },
  { t: "NO BORRAR!!", k: "nota", x: 80, y: 62, r: 9 },
  { t: "cobrar a Robles · $12,400", k: "nota", x: 10, y: 74, r: 5, movil: true },
  { t: "pedido en servilleta 🧻", k: "nota", x: 44, y: 84, r: -4 },
  { t: "inventario_v3_FINAL(2).xlsx", k: "xls", x: 26, y: 50, r: 3, movil: true },
  { t: "Copia de Hoja1 (3)", k: "xls", x: 64, y: 40, r: -6 },
  { t: "¿ya salió el pedido de Toño?", k: "wa", de: "Memo · ruta", x: 74, y: 22, r: 2, movil: true },
  { t: "falta la factura de octubre", k: "wa", de: "Contabilidad", x: 70, y: 32, r: -3 },
  { t: "38 mensajes sin leer", k: "wa", de: "Grupo Ventas 🔥", x: 4, y: 52, r: 4 },
];

const ESTILO: Record<Pieza["k"], string> = {
  nota: "rounded-[4px] bg-[#f3e58a] px-3.5 py-3 text-[13px] text-[#3a3300] [font-family:ui-serif,Georgia,serif] shadow-[0_18px_40px_-14px_rgb(0_0_0/0.9)]",
  xls: "rounded-t-lg rounded-b-sm bg-[#1f7a4a] px-3 py-2 font-mono text-[11.5px] text-white shadow-[0_18px_40px_-16px_rgb(0_0_0/0.9)]",
  wa: "w-[230px] rounded-2xl bg-[#1b1f1c] px-3.5 py-2.5 text-[12.5px] text-white/85 ring-1 ring-[#25D366]/35 shadow-[0_18px_40px_-14px_rgb(0_0_0/0.9)]",
};

/* Páginas sin el menú principal (Diagnóstico, landings de pauta, Centro de
   atención, legales, gracias): ahí siempre se ve el orden. */
const SIN_INTERRUPTOR = [
  "/diagnostico",
  "/gracias",
  "/software-a-la-medida",
  "/ia-para-empresas",
  "/centro-de-atencion",
  "/aviso-de-privacidad",
  "/terminos",
];

export function CaosLayer() {
  const pathname = usePathname();
  const modo = useModo();
  const reduce = useReducedMotion();
  const caos = modo === "caos";
  const enInicio = pathname === "/";

  /* Restaura el modo al cambiar de página (dura lo que dure la sesión). */
  const conInterruptor = !SIN_INTERRUPTOR.some((p) => pathname?.startsWith(p));
  useEffect(() => {
    if (!conInterruptor) {
      if (leer() === "caos") setModo("orden");
      return;
    }
    try {
      if (sessionStorage.getItem(KEY) === "caos") setModo("caos");
    } catch {
      /* sin almacenamiento */
    }
  }, [conInterruptor]);

  useEffect(() => {
    if (!caos) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setModo("orden");
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [caos]);

  return (
    <AnimatePresence>
      {caos && (
        <div key="caos" className="pointer-events-none fixed inset-0 z-40 overflow-hidden">
          {/* En el inicio el caos vive dentro del mockup del hero (CaosOrden),
              para no tapar el título ni los botones. */}
          {!enInicio && PIEZAS.map((p, i) => (
            <motion.div
              key={p.t}
              aria-hidden
              className={`absolute ${p.movil ? "" : "hidden sm:block"} ${ESTILO[p.k]}`}
              style={{ left: `min(${p.x}%, calc(100% - ${p.k === "wa" ? 246 : 200}px))`, top: `${p.y}%` }}
              initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.5, rotate: 0, x: "30vw", y: "-20vh" }}
              animate={reduce ? { opacity: 1, rotate: p.r } : { opacity: 1, scale: 1, rotate: p.r, x: 0, y: 0 }}
              exit={
                reduce
                  ? { opacity: 0 }
                  : { opacity: 0, scale: 0.35, rotate: 0, x: `${50 - p.x}vw`, y: `${50 - p.y}vh` }
              }
              transition={
                reduce
                  ? { duration: 0.2 }
                  : { type: "spring", stiffness: 90, damping: 16, delay: i * 0.05 }
              }
            >
              {p.k === "wa" ? (
                <>
                  <span className="flex items-center gap-1.5 text-[11px] font-medium text-[#25D366]">
                    <span className="size-1.5 rounded-full bg-[#25D366]" />
                    {p.de}
                  </span>
                  <span className="mt-0.5 block">{p.t}</span>
                </>
              ) : (
                p.t
              )}
            </motion.div>
          ))}

          {/* Aviso: qué está pasando y cómo salir */}
          <motion.div
            role="status"
            className="pointer-events-auto absolute bottom-[84px] left-1/2 w-[calc(100%-24px)] max-w-[460px] -translate-x-1/2 rounded-2xl border border-[#f3e58a]/30 bg-[#141412]/95 p-4 shadow-[0_30px_70px_-30px_rgb(0_0_0/0.95)] backdrop-blur sm:bottom-[92px]"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: reduce ? 0.15 : 0.35, delay: reduce ? 0 : 0.25 }}
          >
            <p className="font-mono text-[11px] tracking-[0.18em] text-[#f3e58a]">MODO CAOS</p>
            <p className="mt-1 text-[15px] leading-snug text-white/85">
              Así se ve un negocio sin sistema. ¿Te suena?
            </p>
            <div className="mt-3 flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setModo("orden")}
                className="inline-flex h-9 items-center rounded-full bg-white px-4 text-sm font-medium text-[#0c0c0d] transition-colors hover:bg-white/85"
              >
                Poner orden
              </button>
              <a
                href="/diagnostico"
                className="inline-flex h-9 items-center rounded-full px-3 text-sm font-medium text-white/75 ring-1 ring-white/15 transition-colors hover:text-white"
              >
                Haz tu diagnóstico
              </a>
              <span className="ml-auto hidden font-mono text-[11px] text-white/35 sm:inline">Esc para salir</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
