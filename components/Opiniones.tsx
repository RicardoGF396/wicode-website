"use client";

import { useEffect, useRef, useState } from "react";
import Reveal from "./Reveal";
import { Container } from "./ui";

/* "Opiniones": testimonios con un testimonio grande activo a la izquierda y la
   lista de autores seleccionables a la derecha. Alrededor de la foto del autor
   activo, un anillo se va llenando (7 s) y, al completarse, avanza al siguiente.
   Al hacer clic en un autor, se selecciona y el anillo reinicia.

   Avatares tomados de Untitled UI (https://www.untitledui.com/avatars),
   de uso libre comercial. Testimonios y cifras son de ejemplo para el
   prototipo (ver aviso al pie y el banner global del sitio). */

type Opinion = {
  quote: string;
  name: string;
  role: string;
  avatar: string;
};

const AV = "https://www.untitledui.com/images/avatars/";

const OPINIONES: Opinion[] = [
  {
    quote:
      "Antes el inventario vivía en la cabeza de uno y en el Excel de otro. Ahora vendemos con el número real del anaquel y dejamos de prometer lo que no hay.",
    name: "María Fernanda Ríos",
    role: "Dueña · Ferretería del Norte",
    avatar: AV + "natali-craig",
  },
  {
    quote:
      "Cuando un cliente llama por su pedido, en segundos veo si ya se entregó. Se acabó el “déjame checo con el chofer y te marco”.",
    name: "Jorge Medina",
    role: "Gerente de operaciones · Distribuidora Medina",
    avatar: AV + "orlando-diggs",
  },
  {
    quote:
      "Dejé de rehacer el reporte de ventas tres veces. Hay un solo número y todos en la oficina vemos exactamente el mismo.",
    name: "Luisa Ortega",
    role: "Administradora · Taller Gómez",
    avatar: AV + "amelie-laurent",
  },
  {
    quote:
      "Las cotizaciones ya no se pierden en WhatsApp. Cada una tiene su versión y su estatus, y el margen deja de ser una sorpresa al facturar.",
    name: "Andrés Peña",
    role: "Director · Despacho Peña",
    avatar: AV + "koray-okumus",
  },
];

const STATS: { value: string; label: string }[] = [
  { value: "+40", label: "negocios que ya ordenaron su operación" },
  { value: "1", label: "sistema para inventario, ventas y pedidos" },
  { value: "0", label: "dobles capturas entre áreas" },
  { value: "24/7", label: "tu información, siempre en la nube" },
];

const DURATION = 7000; // ms que tarda el anillo en llenarse
const R = 24.5;
const C = 2 * Math.PI * R; // ≈ 153.94

export default function Opiniones() {
  const [active, setActive] = useState(0);
  const [inView, setInView] = useState(false);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);

  const sectionRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<SVGCircleElement>(null);

  /* preferencia de movimiento reducido */
  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(mq.matches);
    update();
    mq.addEventListener?.("change", update);
    return () => mq.removeEventListener?.("change", update);
  }, []);

  /* solo animar cuando la sección está a la vista */
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => setInView(e.isIntersecting)),
      { threshold: 0.3 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  /* anillo que se llena y avanza al siguiente testimonio */
  useEffect(() => {
    if (reduced || !inView || paused) return;
    const el = ringRef.current;
    if (!el || typeof el.animate !== "function") return;

    const anim = el.animate(
      [{ strokeDashoffset: C }, { strokeDashoffset: 0 }],
      { duration: DURATION, easing: "linear", fill: "forwards" },
    );
    const next = () => setActive((a) => (a + 1) % OPINIONES.length);
    anim.addEventListener("finish", next);
    return () => {
      anim.removeEventListener("finish", next);
      anim.cancel();
    };
  }, [active, inView, paused, reduced]);

  const sel = OPINIONES[active];

  return (
    <section
      id="opiniones"
      ref={sectionRef}
      className="relative scroll-mt-24 border-t border-white/[0.06] py-20 sm:py-24 lg:py-32"
    >
      <Container>
        {/* encabezado: titular a la izquierda, bajada a la derecha */}
        <div className="grid gap-6 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-end lg:gap-x-16">
          <Reveal>
            <p className="text-[15px] font-medium text-white/45">Opiniones</p>
            <h2 className="font-display mt-3 text-[clamp(2rem,4.4vw,3.6rem)] leading-[1.05] font-medium tracking-[-0.035em] text-balance">
              Lo que cambia cuando el negocio por fin está en orden.
            </h2>
          </Reveal>
          <Reveal>
            <p className="max-w-[440px] text-[clamp(1rem,1.2vw,1.125rem)] leading-relaxed text-white/55 text-pretty lg:pb-1.5">
              Dueños y encargados de ferreterías, distribuidoras, talleres y
              despachos nos cuentan cómo cambió su día a día al dejar el caos y
              ordenar su operación.
            </p>
          </Reveal>
        </div>

        {/* testimonio activo + lista de autores */}
        <div
          className="mt-14 grid gap-10 sm:mt-20 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-center lg:gap-x-16"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          {/* cita grande (se cruzan con fundido en la misma celda) */}
          <div className="grid min-w-0">
            {OPINIONES.map((o, i) => (
              <blockquote
                key={o.name}
                aria-hidden={i !== active}
                className={`col-start-1 row-start-1 transition-opacity duration-500 ease-out ${
                  i === active ? "opacity-100" : "pointer-events-none opacity-0"
                }`}
              >
                <span
                  aria-hidden
                  className="font-display block text-6xl leading-none text-accent/80"
                >
                  “
                </span>
                <p className="font-display mt-4 text-[clamp(1.4rem,2.6vw,2.15rem)] leading-[1.25] font-medium tracking-[-0.025em] text-balance">
                  {o.quote}
                </p>
              </blockquote>
            ))}
          </div>

          {/* lista de autores seleccionables */}
          <ul className="grid min-w-0 gap-1.5 sm:max-lg:grid-cols-2">
            {OPINIONES.map((o, i) => {
              const isActive = i === active;
              return (
                <li key={o.name} className="min-w-0">
                  <button
                    type="button"
                    onClick={() => setActive(i)}
                    aria-pressed={isActive}
                    className={`flex w-full min-w-0 cursor-pointer items-center gap-4 rounded-full p-2 pr-5 text-left transition-[background-color,opacity] duration-300 sm:pr-7 ${
                      isActive
                        ? "bg-white/[0.06] opacity-100"
                        : "opacity-55 hover:bg-white/[0.03] hover:opacity-90"
                    }`}
                  >
                    <span className="relative size-12 shrink-0">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={o.avatar}
                        alt={o.name}
                        width={48}
                        height={48}
                        loading="lazy"
                        className="size-12 rounded-full bg-white/10 object-cover"
                      />
                      {isActive && (
                        <svg
                          viewBox="0 0 52 52"
                          aria-hidden
                          className="absolute inset-0 -rotate-90"
                        >
                          <circle
                            ref={ringRef}
                            cx="26"
                            cy="26"
                            r={R}
                            fill="none"
                            stroke="var(--color-accent, #5c9dff)"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            strokeDasharray={C}
                            strokeDashoffset={reduced ? 0 : C}
                          />
                        </svg>
                      )}
                    </span>
                    <span className="min-w-0">
                      <span className="block truncate font-medium text-white">
                        {o.name}
                      </span>
                      <span className="block truncate text-sm text-white/45">
                        {o.role}
                      </span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        {/* cifras */}
        <Reveal className="mt-16 grid grid-cols-2 gap-x-6 gap-y-10 border-t border-white/[0.06] pt-12 sm:mt-24 lg:grid-cols-4">
          {STATS.map((s) => (
            <div key={s.label}>
              <p className="font-display text-[clamp(2.25rem,4vw,3.25rem)] leading-none font-medium tracking-[-0.03em]">
                {s.value}
              </p>
              <p className="mt-3 max-w-[22ch] text-sm leading-snug text-white/55">
                {s.label}
              </p>
            </div>
          ))}
        </Reveal>

        <p className="mt-10 text-xs text-white/30">
          Testimonios y cifras de ejemplo para este prototipo.
        </p>
      </Container>

      <span className="sr-only" aria-live="polite">
        {`Testimonio de ${sel.name}, ${sel.role}`}
      </span>
    </section>
  );
}
