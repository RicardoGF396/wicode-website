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
        <div className="flex flex-col items-center gap-6 text-center">
          <SectionHeader
            eyebrow="Casos"
            title="Negocios que ya trabajan con su sistema."
            description="Del boceto al sistema: qué tenían, qué construimos y qué cambió."
          />
          <Reveal delay={100}>
            <a href="/casos" className="inline-flex items-center gap-1.5 text-sm font-medium text-white/70 transition-colors hover:text-white">
              Ver todos los casos
              <ArrowIcon className="size-4" />
            </a>
          </Reveal>
        </div>
        {/* celular: carrusel horizontal; escritorio: tres columnas */}
        <div className="-mx-5 mt-12 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2 [scrollbar-width:none] md:mx-0 md:grid md:grid-cols-3 md:overflow-visible md:px-0 md:pb-0 lg:gap-5 [&::-webkit-scrollbar]:hidden">
          {CASOS_HOME.map((c, i) => (
            <Reveal key={c.slug} delay={i * 90} className="h-full w-[84%] shrink-0 snap-start md:w-auto">
              <CasoCard caso={c} />
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
