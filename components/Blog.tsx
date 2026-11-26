import SectionHeader from "./SectionHeader";
import Reveal from "./Reveal";
import { WaitlistForm } from "./forms";
import { ArrowIcon, Card, Container, Pending, Tag } from "./ui";

/* "Del blog" · The wicode Lab: últimos 3 artículos con Humberto al frente e
   invitación a la comunidad "wicoders". PENDIENTE: artículos reales. */

const ARTICULOS = [
  { cat: "IA aplicada a negocios", min: 6 },
  { cat: "De emprendedor a empresario", min: 4 },
  { cat: "Detrás de cámaras", min: 3 },
];

export default function Blog() {
  return (
    <section id="lab" className="relative scroll-mt-24 border-t border-white/[0.06] py-20 sm:py-24 lg:py-32">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_360px] lg:gap-16">
          <div>
            <SectionHeader
              number="08"
              eyebrow="The wicode Lab"
              title="IA aplicada a negocios, contada por quien la usa todos los días."
              description="El blog de wicode, con Humberto al frente: cómo implementar IA en tu negocio, qué tendencias importan y qué aprendemos detrás de cámaras."
            />

            <div className="mt-12 grid gap-4 sm:grid-cols-3">
              {ARTICULOS.map((a, i) => (
                <Reveal key={a.cat} delay={i * 90}>
                  <Card className="group flex h-full flex-col overflow-hidden">
                    <div className="h-32 border-b border-white/[0.06] bg-[radial-gradient(80%_80%_at_70%_20%,color-mix(in_oklab,var(--accent)_18%,transparent),transparent_70%)]" />
                    <div className="flex flex-1 flex-col p-5">
                      <div className="flex items-center justify-between gap-2">
                        <Tag>{a.cat}</Tag>
                        <Pending />
                      </div>
                      <h3 className="font-display mt-4 text-lg leading-snug font-medium tracking-[-0.02em] text-white/85">
                        Título del artículo: una búsqueda real sobre IA y negocio.
                      </h3>
                      <div className="mt-auto flex items-center justify-between pt-5 text-xs text-white/40">
                        <span>Humberto Huacuja</span>
                        <span>{a.min} min</span>
                      </div>
                    </div>
                  </Card>
                </Reveal>
              ))}
            </div>

            <Reveal className="mt-8" delay={120}>
              <a
                href="#lab"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-white/70 transition-colors hover:text-white"
              >
                Ir al blog
                <ArrowIcon className="size-4" />
              </a>
            </Reveal>
          </div>

          {/* Comunidad wicoders */}
          <Reveal delay={160} className="lg:pt-24">
            <div className="rounded-[28px] border border-white/[0.1] bg-[#100f0e] p-7 sm:p-8">
              <div className="flex items-center gap-3">
                <span className="grid size-12 place-items-center rounded-full bg-white text-[#0a0a09] font-display text-lg font-medium">
                  HH
                </span>
                <div>
                  <p className="font-medium">Humberto Huacuja</p>
                  <p className="text-xs text-white/45">Fundador y CEO · autor principal</p>
                </div>
              </div>
              <h3 className="font-display mt-6 text-2xl font-medium tracking-[-0.025em]">
                Únete a los <span className="text-accent">wicoders</span>
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-white/55">
                La comunidad del blog. Recibes los artículos nuevos, los
                recomiendas y dejas los tuyos. Sin spam, sin plantillas.
              </p>
              <div className="mt-6">
                <WaitlistForm
                  cta="Unirme"
                  withName={false}
                  doneTitle="Bienvenido a los wicoders."
                />
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
