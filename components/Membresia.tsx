import type { CSSProperties } from "react";
import SectionHeader from "./SectionHeader";
import Reveal from "./Reveal";
import ReflectiveCard from "./ReflectiveCard";
import { WaitlistForm } from "./forms";
import { CheckIcon, Container, Tag } from "./ui";

/* 9.7 Membresía wicode · Fase 1: adelanto con lista de espera.
   Izquierda: titular, qué incluye y el registro (solo correo).
   Derecha: la "tarjeta de miembro", una ReflectiveCard (reactbits.dev):
   placa metálica con reflejos en WebGL que se inclina con el puntero.
   PENDIENTE: nombre público y precio de lanzamiento (no se muestra ninguno). */

const PARA_QUIEN = [
  "Cómo llevar tu marketing con método y con IA",
  "Cómo conectar tus sistemas sin volver a capturar",
  "Cómo hacer campañas con IA que sí se miden",
  "La misma metodología que usamos en wicode, paso a paso",
];

/* Ajuste de la tarjeta a la paleta del sitio (negro cálido en vez del
   gris violáceo del tema por defecto). */
const CARD_THEME = {
  "--rc-base": "#151514",
  "--rc-tile": "linear-gradient(180deg, #2a2a28 0%, #1c1c1b 100%)",
} as CSSProperties;

export default function Membresia() {
  return (
    <section id="membresia" className="relative scroll-mt-24 border-t border-white/[0.06] py-20 sm:py-24 lg:py-32">
      <Container>
        <div className="relative overflow-hidden rounded-[32px] border border-white/[0.1] bg-[#100f0e] p-7 sm:p-10 lg:p-14">
          <div className="grid gap-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:items-center lg:gap-16">
            {/* Izquierda: texto + registro */}
            <div>
              <div className="mb-6 flex items-center gap-2">
                <Tag tone="accent">Próximamente</Tag>
              </div>
              <SectionHeader
                align="left"
                eyebrow="Membresía wicode"
                title="Orden por dentro, con IA, como lo hacemos en wicode."
                description="Una membresía para que tu empresa ponga orden sin contratar un equipo nuevo: marketing, sistemas conectados y campañas con IA, con una metodología clara."
              />
              <ul className="mt-8 flex flex-col gap-3">
                {PARA_QUIEN.map((p) => (
                  <li key={p} className="flex items-start gap-2.5 text-[15px] text-white/75">
                    <CheckIcon className="mt-1 size-4 shrink-0 text-accent" />
                    {p}
                  </li>
                ))}
              </ul>

              <Reveal delay={100} className="mt-10 max-w-[34rem]">
                <p className="text-sm text-white/45">
                  Lista de espera · solo tu correo
                </p>
                <div className="mt-3">
                  <WaitlistForm
                    list="membresia"
                    cta="Apuntarme"
                    withName={false}
                    doneTitle="Estás en la lista."
                  />
                </div>
                <p className="mt-3 text-xs text-white/35">
                  Te avisamos cuando abramos y te contamos el precio de
                  lanzamiento antes que a nadie.
                </p>
              </Reveal>
            </div>

            {/* Derecha: tarjeta de miembro */}
            <Reveal delay={160} className="flex justify-center lg:justify-end">
              <div className="w-full max-w-[380px]">
                <ReflectiveCard
                  width="100%"
                  height={460}
                  radius={28}
                  theme="dark"
                  style={CARD_THEME}
                  badge="wicode"
                  status="Lista de espera"
                  statusColor="#5c9dff"
                  name="Membresía wicode"
                  role="Acceso a la fase 2"
                  idLabel="No. de miembro"
                  idValue="WC · 0001"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
