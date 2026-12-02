import SectionHeader from "./SectionHeader";
import Reveal from "./Reveal";
import { WaitlistForm } from "./forms";
import { ArrowIcon, Container, Tag, btnGhost } from "./ui";
import { LabCoverFor } from "./LabCovers";
import { ARTICULOS_RECIENTES, getAutor, minutosLectura } from "@/lib/lab";

/* "The wicode Lab": últimas entradas del blog al estilo "Latest updates"
   (encabezado con botón a la derecha; tarjetas que son casi solo portada,
   con etiqueta, lectura y título debajo), en modo oscuro. Debajo, la
   invitación a la comunidad "wicoders". PENDIENTE: artículos reales. */

export default function Blog() {
  return (
    <section id="lab" className="relative scroll-mt-24 border-t border-white/[0.06] py-20 sm:py-24 lg:py-32">
      <Container>
        {/* Encabezado: titular a la izquierda, botón a la derecha */}
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeader
            number="08"
            eyebrow="The wicode Lab"
            title="Lo último del Lab."
            description="IA aplicada a negocios, contada por quien la usa todos los días. Con Humberto al frente: qué implementar, qué tendencias importan y qué aprendemos detrás de cámaras."
          />
          <Reveal delay={100} className="shrink-0">
            <a href="/lab" className={btnGhost}>
              Todos los artículos
              <ArrowIcon className="size-4" />
            </a>
          </Reveal>
        </div>

        {/* Tarjetas: portada grande, meta y título debajo */}
        <div className="mt-12 grid gap-x-7 gap-y-12 md:grid-cols-3 lg:mt-14">
          {ARTICULOS_RECIENTES.slice(0, 3).map((a, i) => (
            <Reveal key={a.slug} delay={i * 90}>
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

        {/* Comunidad wicoders */}
        <Reveal className="mt-16 lg:mt-20" delay={120}>
          <div className="relative isolate mx-auto max-w-[760px] overflow-hidden rounded-[28px] border border-white/[0.1] bg-[#0f0f0e] px-6 py-12 text-center sm:px-10 sm:py-14">
            {/* fondo: glow de acento arriba al centro + viñeta sutil */}
            <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
              <div className="absolute top-0 left-1/2 h-[380px] w-[680px] max-w-[130%] -translate-x-1/2 -translate-y-1/3 rounded-full bg-[radial-gradient(circle,rgba(92,157,255,0.26),transparent_60%)] blur-[18px]" />
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_-10%,transparent_55%,rgba(0,0,0,0.5))]" />
            </div>

            {/* autor */}
            <span className="font-display mx-auto grid size-14 place-items-center rounded-full bg-white text-lg font-medium text-[#0a0a09] ring-4 ring-white/[0.06]">
              HH
            </span>
            <p className="mt-4 font-medium text-white/90">Humberto Huacuja</p>
            <p className="text-xs text-white/45">Fundador y CEO · autor principal</p>

            <h3 className="font-display mx-auto mt-6 max-w-[16ch] text-[clamp(1.9rem,4.2vw,2.75rem)] leading-[1.08] font-medium tracking-[-0.03em] text-balance">
              Únete a los <span className="text-accent">wicoders</span>
            </h3>
            <p className="mx-auto mt-3 max-w-[46ch] leading-relaxed text-white/55 text-balance">
              La comunidad del blog. Recibes los artículos nuevos, los
              recomiendas y dejas los tuyos. Sin spam, sin plantillas.
            </p>

            <div className="mx-auto mt-8 max-w-[440px]">
              <WaitlistForm
                cta="Unirme"
                withName={false}
                doneTitle="Bienvenido a los wicoders."
              />
            </div>
            <p className="mt-3 text-xs text-white/35">
              Un correo solo cuando hay algo que vale la pena. Cancela cuando quieras.
            </p>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
