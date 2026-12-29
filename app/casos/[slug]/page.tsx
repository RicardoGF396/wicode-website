import type { Metadata } from "next";
import SectionHeader from "@/components/SectionHeader";
import { Suspense, type ReactElement } from "react";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import CasoCover from "@/components/CasoCover";
import CasoCard from "@/components/CasoCard";
import Cierre from "@/components/Cierre";
import { ArrowIcon, CheckIcon, Container, Tag, btnPrimary } from "@/components/ui";
import { CASOS, getCaso } from "@/lib/casos";
import { site } from "@/lib/site";

export function generateStaticParams() {
  return CASOS.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const caso = getCaso((await params).slug);
  if (!caso) return {};
  return {
    title: `${caso.cliente} · ${caso.tipo} — wicode`,
    description: caso.resumen,
  };
}

/* Estructura pedida por Marketing: reto → del boceto al sistema → resultado → tecnologías. */
export default function CasoPage({ params }: { params: Promise<{ slug: string }> }) {
  return (
    <main className="min-h-svh">
      <Navbar />
      <Suspense fallback={<Container className="min-h-[60svh] pt-14"> </Container>}>
        <CasoBody params={params} />
      </Suspense>
      <Cierre />
    </main>
  );
}

async function CasoBody({ params }: { params: Promise<{ slug: string }> }) {
  const caso = getCaso((await params).slug);
  if (!caso) notFound();
  const relacionados = CASOS.filter((c) => c.slug !== caso.slug && (c.sector === caso.sector || c.tipo.split(" · ")[0] === caso.tipo.split(" · ")[0])).slice(0, 3);
  const otros = relacionados.length ? relacionados : CASOS.filter((c) => c.slug !== caso.slug).slice(0, 3);
  const plataformas: Record<string, string> = { web: "Web", app: "App móvil", tablet: "Tablet", dashboard: "Dashboard" };

  const Bloque = ({ n, t, children }: { n: string; t: string; children: React.ReactNode }) => (
    <section className="grid gap-6 border-t border-white/[0.06] py-12 lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-12">
      <p className="flex items-start gap-3 text-[15px] font-medium text-white/45">
        {/* <span className="font-mono text-xs tracking-[0.18em] text-accent">{n}</span> */}
        {t}
      </p>
      <div>{children}</div>
    </section>
  );

  return (
    <>
      <Container className="pt-10 sm:pt-14">
        <a href="/casos" className="inline-flex items-center gap-1.5 text-sm text-white/50 hover:text-white">
          ← Todos los casos
        </a>
        <div className="mt-6 flex flex-wrap items-center gap-2">
          <Tag tone="accent">{caso.tipo}</Tag>
          <Tag>{caso.sector}</Tag>
          {caso.plataformas.map((p) => (
            <span key={p} className="font-mono text-[11px] text-white/40">
              {plataformas[p]}
            </span>
          ))}
        </div>
        <h1 className="font-display mt-5 max-w-[20ch] text-[clamp(2.4rem,5.6vw,4.4rem)] leading-[1.02] font-medium tracking-[-0.04em]">
          {caso.cliente}
        </h1>
        <p className="mt-5 max-w-[40rem] text-lg leading-relaxed text-white/55">{caso.resumen}</p>

        <div className="mt-10 overflow-hidden rounded-[28px] border border-white/[0.08] bg-[#0e0e0d]">
          {caso.imagen ? (
            // eslint-disable-next-line @next/next/no-img-element -- portadas estáticas en /public/casos
            <img src={caso.imagen} alt={caso.cliente} className="block aspect-[1120/659] w-full object-cover" />
          ) : (
            <CasoCover caso={caso} />
          )}
        </div>

        {/* Solo se muestran los bloques con dato real; la numeración se ajusta sola. */}
        <div className="mt-6">
          {[
            (caso.reto ?? caso.antes) && {
              t: "El reto",
              body: <p className="max-w-[40rem] text-lg leading-relaxed text-white/80">{caso.reto ?? caso.antes}</p>,
            },
            {
              t: "Del boceto al sistema",
              body: (
                <>
                  <p className="max-w-[40rem] leading-relaxed text-white/70">{caso.descripcion}</p>
                  <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
                    {caso.modulos.map((m) => (
                      <li key={m} className="flex items-start gap-2.5 rounded-2xl border border-white/[0.08] bg-[#121211] px-4 py-3 text-[15px]">
                        <CheckIcon className="mt-1 size-4 shrink-0 text-accent" />
                        {m}
                      </li>
                    ))}
                  </ul>
                </>
              ),
            },
            caso.resultado && {
              t: "El resultado",
              body: <p className="max-w-[40rem] text-lg leading-relaxed text-white/80">{caso.resultado}</p>,
            },
            caso.tecnologias.length > 0 && {
              t: "Tecnologías",
              body: (
                <div className="flex flex-wrap gap-2">
                  {caso.tecnologias.map((t) => (
                    <Tag key={t}>{t}</Tag>
                  ))}
                </div>
              ),
            },
          ]
            .filter((b): b is { t: string; body: ReactElement } => Boolean(b))
            .map((b, i) => (
              <Bloque key={b.t} n={String(i + 1).padStart(2, "0")} t={b.t}>
                {b.body}
              </Bloque>
            ))}
        </div>

        <div className="mt-6 rounded-[28px] border border-white/[0.1] bg-[#100f0e] p-6 sm:p-8">
          <h2 className="font-display text-2xl font-medium tracking-tight">¿Tu operación se parece?</h2>
          <p className="mt-2 max-w-[34rem] text-[15px] text-white/55">
            Haz el diagnóstico: en dos minutos tienes tu Mapa de orden y, si quieres, la cita 1 sin costo.
          </p>
          <a href={site.agendaUrl} className={`${btnPrimary} mt-6`}>
            Haz tu diagnóstico
            <ArrowIcon className="size-4 transition-transform group-hover:translate-x-0.5" />
          </a>
        </div>

        <SectionHeader className="mt-24" title="Casos relacionados" description="Otros negocios que pusieron orden con un sistema a la medida." />
        <div className="mt-10 mb-16 grid gap-4 md:grid-cols-3 lg:gap-5">
          {otros.map((c) => (
            <CasoCard key={c.slug} caso={c} />
          ))}
        </div>
      </Container>
    </>
  );
}
