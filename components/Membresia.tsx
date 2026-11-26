import SectionHeader from "./SectionHeader";
import Reveal from "./Reveal";
import { WaitlistForm } from "./forms";
import { CheckIcon, Container, Tag } from "./ui";

/* 9.7 Membresía wicode · Fase 1: adelanto con lista de espera.
   PENDIENTE: nombre público y precio de lanzamiento (no se muestra ninguno). */

const PARA_QUIEN = [
  "Cómo llevar tu marketing con método y con IA",
  "Cómo conectar tus sistemas sin volver a capturar",
  "Cómo hacer campañas con IA que sí se miden",
  "La misma metodología que usamos en wicode, paso a paso",
];

export default function Membresia() {
  return (
    <section id="membresia" className="relative scroll-mt-24 border-t border-white/[0.06] py-20 sm:py-24 lg:py-32">
      <Container>
        <div className="relative overflow-hidden rounded-[32px] border border-white/[0.1] bg-[#100f0e] p-7 sm:p-10 lg:p-14">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-16">
            <div>
              <div className="mb-6 flex items-center gap-2">
                <Tag tone="accent">próximamente</Tag>
                <Tag>fase 2</Tag>
              </div>
              <SectionHeader
                number="09"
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
            </div>

            <Reveal delay={140} className="lg:self-end">
              <div className="rounded-[24px] border border-white/[0.1] bg-[#121211] p-6 sm:p-8">
                <p className="text-sm text-white/45">
                  lista de espera
                </p>
                <h3 className="font-display mt-3 text-2xl font-medium tracking-[-0.025em]">
                  Sé de los primeros en entrar.
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-white/55">
                  Te avisamos cuando abramos y te contamos el precio de
                  lanzamiento antes que a nadie.
                </p>
                <div className="mt-6">
                  <WaitlistForm cta="Apuntarme" />
                </div>
                <p className="mt-4 text-xs text-white/30">
                  precio de lanzamiento por definir
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
