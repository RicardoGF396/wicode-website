import SectionHeader from "./SectionHeader";
import Reveal from "./Reveal";
import { ArrowIcon, Card, Container, Pending, Tag } from "./ui";

/* "Casos": 3 casos destacados con reto y resultado.
   PENDIENTE (pregunta abierta del brief): qué 3 casos y con qué datos
   autorizados. Si el cliente no autoriza cifras, se cuenta sin cifras. */

const CASOS = [
  { tipo: "sistema web", slot: "01" },
  { tipo: "app móvil", slot: "02" },
  { tipo: "sitio web", slot: "03" },
];

export default function Casos() {
  return (
    <section id="casos" className="relative scroll-mt-24 border-t border-white/[0.06] py-20 sm:py-24 lg:py-32">
      <Container>
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeader
            number="06"
            eyebrow="Casos"
            title="Del boceto al sistema final."
            description="Cada caso cuenta el reto, lo que hicimos y el resultado. Sin cifras inventadas: solo las que el cliente autoriza."
          />
          <Reveal delay={100}>
            <a
              href="#agenda"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-white/70 transition-colors hover:text-white"
            >
              Ver todos los casos
              <ArrowIcon className="size-4" />
            </a>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-3 lg:gap-5">
          {CASOS.map((c, i) => (
            <Reveal key={c.slot} delay={i * 90}>
              <Card className="flex h-full flex-col overflow-hidden">
                {/* visual: del boceto al sistema */}
                <div className="relative h-44 border-b border-white/[0.06] bg-[#0f0f0e] p-5">
                  <div className="absolute inset-x-5 top-5 grid grid-cols-6 gap-1.5 opacity-70">
                    {Array.from({ length: 18 }).map((_, k) => (
                      <span
                        key={k}
                        className={`h-2 rounded-sm ${
                          k % 5 === 0 ? "bg-accent/60" : "bg-white/[0.08]"
                        }`}
                      />
                    ))}
                  </div>
                  <div className="absolute right-5 bottom-5 left-5 rounded-xl border border-white/[0.08] bg-[#161615] p-3">
                    <div className="h-2 w-1/2 rounded-full bg-white/20" />
                    <div className="mt-2 h-2 w-3/4 rounded-full bg-white/[0.08]" />
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center justify-between gap-3">
                    <Tag>{c.tipo}</Tag>
                    <Pending />
                  </div>
                  <h3 className="font-display mt-4 text-xl font-medium tracking-[-0.02em] text-white/85">
                    Caso {c.slot} · cliente por autorizar
                  </h3>
                  <dl className="mt-4 flex flex-col gap-3 text-sm">
                    <div>
                      <dt className="text-xs text-white/40">reto</dt>
                      <dd className="mt-1 text-white/55">Lo que no funcionaba y qué le costaba al negocio.</dd>
                    </div>
                    <div>
                      <dt className="text-xs text-white/40">resultado</dt>
                      <dd className="mt-1 text-white/55">Qué cambió en la operación, con cifras solo si están autorizadas.</dd>
                    </div>
                  </dl>
                  <p className="mt-auto pt-5 text-[11px] leading-relaxed text-white/30">
                    pendiente · datos con Ventas
                  </p>
                </div>
              </Card>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
