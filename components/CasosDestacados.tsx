import SectionHeader from "./SectionHeader";
import Reveal from "./Reveal";
import CasoCard from "./CasoCard";
import { ArrowIcon, Container } from "./ui";
import { CASOS_HOME } from "@/lib/casos";

/* Home · Casos: los 3 destacados que pidió Marketing (YuMen, Carnicerías
   Chuy, IJP) con enlace a /casos. Los videos cortos viven ahora en /casos. */
export default function CasosDestacados() {
  return (
    <section id="casos" className="relative scroll-mt-24 border-t border-white/[0.06] py-20 sm:py-24 lg:py-32">
      <Container>
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeader
            number="06"
            eyebrow="Casos"
            title="Negocios que ya trabajan con su sistema."
            description="Del boceto al sistema: qué tenían, qué construimos y qué cambió. Doce proyectos en producción."
          />
          <Reveal delay={100}>
            <a href="/casos" className="inline-flex items-center gap-1.5 text-sm font-medium text-white/70 transition-colors hover:text-white">
              Ver los 12 casos
              <ArrowIcon className="size-4" />
            </a>
          </Reveal>
        </div>
        <div className="mt-12 grid gap-4 md:grid-cols-3 lg:gap-5">
          {CASOS_HOME.map((c, i) => (
            <Reveal key={c.slug} delay={i * 90} className="h-full">
              <CasoCard caso={c} />
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
