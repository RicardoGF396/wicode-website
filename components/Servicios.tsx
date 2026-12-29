import SectionHeader from "./SectionHeader";
import CardStack from "./CardStack";
import SoporteRing from "./SoporteRing";
import WiOrbe from "./WiOrbe";
import LazyVideo from "./LazyVideo";
import { ArrowIcon, Card, Container } from "./ui";
import { SERVICIOS } from "@/lib/servicios";

/* "Qué hacemos" en la home: los mismos cinco servicios de /servicios, cada uno
   con título, una línea y enlace. Las listas de "incluye" viven en /servicios. */

function Media({ slug, video }: { slug: string; video?: string }) {
  if (video) {
    return (
      <LazyVideo
        className="aspect-video w-full rounded-xl object-cover ring-1 ring-white/10"
        src={video}
        poster={video.replace(/^\/(.+)\.mp4$/, "/posters/$1.jpg")}
      />
    );
  }
  if (slug === "soporte") return <SoporteRing />;
  if (slug === "ia-para-empresas") {
    return (
      <div className="flex aspect-video w-full flex-col items-center justify-center gap-3">
        <WiOrbe size={150} state="processing" />
        <span className="shimmer-text text-sm font-medium">Facturas, pedidos y WhatsApp, sin capturar a mano</span>
      </div>
    );
  }
  return null;
}

export default function Servicios() {
  return (
    <section id="servicios" className="relative scroll-mt-24 overflow-x-clip border-t border-white/[0.06] py-20 sm:py-24 lg:py-32">
      <Container className="relative z-10">
        <SectionHeader
          eyebrow="Qué hacemos"
          align="center"
          className="mx-auto"
          title="Cinco formas de poner orden."
          description="Todas parten de entender cómo opera tu negocio hoy. Después construimos solo lo que hace falta."
        />

        <CardStack
          className="mt-12 lg:mt-14"
          items={SERVICIOS.map((s) => {
            const href = s.landing ?? `/servicios#${s.slug}`;
            const wide = Boolean(s.secundario);
            return {
              key: s.slug,
              wide,
              node: (
                <Card
                  className={`group h-full px-6 pt-6 pb-6 sm:px-8 sm:pt-4 sm:pb-8 ${
                    wide ? "flex flex-col md:grid md:grid-cols-2 md:items-center md:gap-8" : "flex flex-col"
                  }`}
                >
                  {/* en celular, sin video: título, una línea y enlace */}
                  <div className="hidden sm:block">
                    <Media slug={s.slug} video={s.video} />
                  </div>
                  <div className={wide ? "md:pt-1" : ""}>
                    <h3 className="font-display text-2xl font-medium tracking-[-0.025em] sm:mt-6 sm:text-[1.7rem]">
                      {s.titulo}
                    </h3>
                    <p className="mt-3 leading-relaxed text-white/55">{s.bajada}</p>
                    <a
                      href={href}
                      className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-white/70 transition-colors hover:text-white"
                    >
                      Conoce más
                      <ArrowIcon className="size-4 transition-transform group-hover:translate-x-0.5" />
                    </a>
                  </div>
                </Card>
              ),
            };
          })}
        />

        <div className="mt-10 flex justify-center">
          <a href="/servicios" className="inline-flex items-center gap-1.5 text-sm font-medium text-white/70 transition-colors hover:text-white">
            Qué incluye cada servicio
            <ArrowIcon className="size-4" />
          </a>
        </div>
      </Container>
    </section>
  );
}
