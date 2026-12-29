import SectionHeader from "./SectionHeader";
import Reveal from "./Reveal";
import { WaitlistForm } from "./forms";
import { ArrowIcon, Container, Tag, btnGhost } from "./ui";
import { LabCoverFor } from "./LabCovers";
import { ARTICULOS_RECIENTES, getAutor, minutosLectura } from "@/lib/lab";

/* "The wicode Lab": últimas entradas del blog al estilo "Latest updates"
   (encabezado con botón a la derecha; tarjetas que son casi solo portada,
   con etiqueta, lectura y título debajo), en modo oscuro. Debajo, el
   registro a la comunidad "wicoders" en una sola línea. */

export default function Blog() {
  return (
    <section id="lab" className="relative scroll-mt-24 border-t border-white/[0.06] py-20 sm:py-24 lg:py-32">
      <Container>
        {/* Encabezado: titular a la izquierda, botón a la derecha */}
        <div className="flex flex-col items-center gap-6 text-center">
          <SectionHeader
            eyebrow="The wicode Lab"
            title="Lo último del Lab."
            description="IA aplicada a negocios, contada por quien la usa todos los días."
          />
          <Reveal delay={100} className="shrink-0">
            <a href="/lab" className={btnGhost}>
              Todos los artículos
              <ArrowIcon className="size-4" />
            </a>
          </Reveal>
        </div>

        {/* Tarjetas: portada grande, meta y título debajo */}
        {/* celular: carrusel horizontal; escritorio: tres columnas */}
        <div className="-mx-5 mt-12 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-2 [scrollbar-width:none] md:mx-0 md:grid md:grid-cols-3 md:gap-x-7 md:overflow-visible md:px-0 md:pb-0 lg:mt-14 [&::-webkit-scrollbar]:hidden">
          {ARTICULOS_RECIENTES.slice(0, 3).map((a, i) => (
            <Reveal key={a.slug} delay={i * 90} className="w-[80%] shrink-0 snap-start md:w-auto">
              <article className="group">
                <a href={`/lab/${a.slug}`} className="block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent">
                  <LabCoverFor cover={a.cover} />
                  <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-2">
                    <Tag>{a.categoria}</Tag>
                    <span className="text-xs text-white/40">{minutosLectura(a)} min de lectura</span>
                  </div>
                  <h3 className="font-display mt-3 max-w-[26ch] text-[1.2rem] leading-snug font-medium tracking-[-0.02em] text-white/90 transition-colors group-hover:text-white">
                    {a.titulo}
                  </h3>
                  <p className="mt-2 text-xs text-white/40">{getAutor(a.autor)?.nombre}</p>
                </a>
              </article>
            </Reveal>
          ))}
        </div>

        {/* Comunidad wicoders, en una línea */}
        <Reveal className="mt-14 lg:mt-16" delay={120}>
          <div className="mx-auto flex max-w-[880px] flex-col gap-4 rounded-[24px] border border-white/[0.08] bg-[#0f0f0e] p-5 sm:p-6 md:flex-row md:items-center md:gap-6">
            <p className="text-[15px] leading-snug text-white/70 md:flex-1">
              <span className="font-medium text-white">Únete a los <span className="text-accent">wicoders</span>.</span>{" "}
              Los artículos nuevos en tu correo, sin spam.
            </p>
            <div className="md:w-[400px]">
              <WaitlistForm cta="Unirme" withName={false} doneTitle="Bienvenido a los wicoders." />
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
