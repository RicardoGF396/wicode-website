import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Prompt from "@/components/Prompt";
import Consola from "@/components/Consola";
import Aurora from "@/components/Aurora";
import HeavyEffect from "@/components/HeavyEffect";
import Beam from "@/components/Beam";
import Cierre from "@/components/Cierre";
import LazyVideo from "@/components/LazyVideo";
import { ArrowIcon, CheckIcon, Container, Tag, btnGhost, btnPrimary } from "@/components/ui";
import { SERVICIOS } from "@/lib/servicios";
import { getCaso } from "@/lib/casos";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Servicios — wicode",
  description:
    "Sistemas a la medida, apps móviles, IA para empresas, soporte y sitios web. Todo parte de entender cómo opera tu negocio hoy.",
};

/* /servicios: filas grandes (ítem 8). Sistemas e IA primero; sitios web al
   final como secundario (auditoría). */
export default function ServiciosPage() {
  return (
    <main className="min-h-svh">
      <Navbar />
      <section className="relative isolate -mt-20 overflow-hidden pt-24 sm:pt-28">
        {/* Fondo: Aurora de React Bits en los azules de wicode. */}
        <div aria-hidden className="absolute inset-0 -z-10">
          <HeavyEffect className="absolute inset-0" keepMounted>
            <Aurora colorStops={["#1d4fd8", "#5c9dff", "#6a3df0"]} amplitude={1.1} blend={0.55} speed={0.6} height={0.5} layers={2} />
          </HeavyEffect>
          <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-b from-transparent to-background" />
        </div>
        <Container className="flex flex-col items-center pt-8 pb-16 text-center sm:pt-12 sm:pb-20">
          <h1 className="font-display max-w-[16ch] text-[clamp(2.6rem,6vw,4.8rem)] leading-[1.02] font-medium tracking-[-0.04em] text-balance">
            Cinco formas de poner orden.
          </h1>
          <p className="mt-5 max-w-[38rem] text-[clamp(1rem,1.3vw,1.125rem)] leading-relaxed text-white/60 text-balance">
            Todas parten del mismo lugar: entender cómo opera tu negocio hoy. Después construimos solo lo que hace falta.
          </p>
          <Consola
            className="mt-10 w-full max-w-[560px] text-left"
            titulo="wi — diagnóstico — zsh"
            comando="wi analiza --negocio tu-empresa"
            lines={["› analizando tu operación…", "› separando lo urgente de lo bonito", "✓ construir solo lo necesario"]}
          />
        </Container>
      </section>
      <Container className="pb-20">
        <div className="flex flex-col divide-y divide-white/[0.06] border-t border-white/[0.06]">
          {SERVICIOS.map((s) => {
            const casos = s.casos.map(getCaso).filter(Boolean);
            return (
              <article
                key={s.slug}
                id={s.slug}
                className={`grid scroll-mt-24 gap-8 py-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-16 ${s.secundario ? "opacity-90" : ""}`}
              >
                <div>
                  {/* <p className="flex items-center gap-3 text-[15px] font-medium text-white/45">
                    <span className="font-mono text-xs tracking-[0.18em] text-accent">{s.n}</span>
                    {s.secundario ? "Secundario" : "Servicio"}
                  </p> */}
                  <h2 className="font-display mt-3 text-[clamp(1.9rem,3.8vw,3rem)] leading-[1.05] font-medium tracking-[-0.03em]">
                    {s.titulo}
                  </h2>
                  <p className="mt-2 text-lg text-white/70">{s.bajada}</p>
                  <p className="mt-4 max-w-[36rem] leading-relaxed text-white/55">{s.desc}</p>
                  <ul className="mt-6 flex flex-col gap-2.5">
                    {s.incluye.map((it) => (
                      <li key={it} className="flex items-start gap-2.5 text-[15px] text-white/75">
                        <CheckIcon className="mt-1 size-4 shrink-0 text-accent" />
                        {it}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-7 flex flex-wrap gap-3">
                    <a href={site.agendaUrl} className={btnPrimary}>
                      Haz tu diagnóstico
                      <ArrowIcon className="size-4 transition-transform group-hover:translate-x-0.5" />
                    </a>
                    {s.landing && (
                      <a href={s.landing} className={btnGhost}>
                        Más sobre {s.titulo.toLowerCase()}
                      </a>
                    )}
                  </div>
                </div>
                <div className="flex flex-col gap-4">
                  {s.video ? (
                    <LazyVideo
                      className="aspect-video w-full rounded-[20px] object-cover ring-1 ring-white/10"
                      src={s.video}
                      poster={s.video.replace(/^\/(.+)\.mp4$/, "/posters/$1.jpg")}
                    />
                  ) : (
                    s.slug === "ia-para-empresas" ? (
                      <Beam size="md" colorVariant="ocean" strength={0.7} theme="dark">
                        <div className="rounded-[20px] border border-white/[0.08] bg-[#0e0e0d] p-5">
                          <Prompt
                            lines={["› leyendo factura_0431.pdf…", "› proveedor, total, fecha → sistema", "✓ capturada sin teclear"]}
                            loop
                          />
                        </div>
                      </Beam>
                    ) : (
                      <div className="rounded-[20px] border border-white/[0.08] bg-[#0e0e0d] p-5">
                        <Prompt lines={["› ticket #2210 · error en pedidos", "› clasificado: error · 2 h", "✓ resuelto y notificado"]} loop />
                      </div>
                    )
                  )}
                  <div className="rounded-[20px] border border-white/[0.08] bg-[#121211] p-5">
                    <p className="font-mono text-[11px] tracking-[0.18em] text-white/40 uppercase">ejemplos</p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {s.ejemplos.map((e) => (
                        <Tag key={e}>{e}</Tag>
                      ))}
                    </div>
                    {casos.length > 0 && (
                      <>
                        <p className="mt-5 font-mono text-[11px] tracking-[0.18em] text-white/40 uppercase">casos</p>
                        <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2">
                          {casos.map((c) => (
                            <a key={c!.slug} href={`/casos/${c!.slug}`} className="text-sm font-medium text-white/75 hover:text-white">
                              {c!.cliente} →
                            </a>
                          ))}
                        </div>
                      </>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </Container>
      <Cierre />
    </main>
  );
}
