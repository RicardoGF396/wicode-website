import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import Avatar from "@/components/Avatar";
import Cierre from "@/components/Cierre";
import { ArrowIcon, Container, Pending, Tag, btnGhost, btnPrimary } from "@/components/ui";
import { EQUIPO, getPersona } from "@/lib/equipo";
import { site } from "@/lib/site";

export function generateStaticParams() {
  return EQUIPO.map((p) => ({ persona: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ persona: string }> }): Promise<Metadata> {
  const p = getPersona((await params).persona);
  if (!p) return {};
  return { title: `${p.nombre} · ${p.rol} — wicode`, description: p.fuerte ?? `${p.nombre}, ${p.rol} en wicode.` };
}

/* Perfil: foto, rol, en qué es buena, qué le apasiona, artículos del Lab. */
export default function PersonaPage({ params }: { params: Promise<{ persona: string }> }) {
  return (
    <main className="min-h-svh">
      <Navbar />
      <Suspense fallback={<Container className="min-h-[60svh] pt-14"> </Container>}>
        <PersonaBody params={params} />
      </Suspense>
      <Cierre />
    </main>
  );
}

async function PersonaBody({ params }: { params: Promise<{ persona: string }> }) {
  const p = getPersona((await params).persona);
  if (!p) notFound();
  const esHumberto = p.slug === "humberto-huacuja";
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: p.nombre,
    jobTitle: p.rol,
    worksFor: { "@type": "Organization", name: "wicode", url: "https://wicode.com.mx" },
    ...(p.linkedin ? { sameAs: [p.linkedin] } : {}),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Container className="pt-10 pb-20 sm:pt-14">
        <a href="/nosotros" className="text-sm text-white/50 hover:text-white">
          ← Nosotros
        </a>
        <div className="mt-8 grid gap-10 lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-16">
          <div>
            <Avatar iniciales={p.iniciales} foto={p.foto} nombre={p.nombre} size="lg" />
            {!p.foto && (
              <p className="mt-3">
                <Pending>foto en diciembre</Pending>
              </p>
            )}
          </div>
          <div>
            <Tag tone="accent">{p.area}</Tag>
            <h1 className="font-display mt-4 text-[clamp(2.2rem,5vw,3.8rem)] leading-[1.03] font-medium tracking-[-0.035em]">
              {p.nombre}
            </h1>
            <p className="mt-2 text-lg text-white/60">{p.rol}</p>

            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              <div className="rounded-[24px] border border-white/[0.08] bg-[#121211] p-6">
                <p className="font-mono text-[11px] tracking-[0.18em] text-white/40 uppercase">en qué es buena</p>
                <p className="mt-3 leading-relaxed text-white/80">
                  {p.fuerte ?? <Pending>texto de Marketing</Pending>}
                </p>
              </div>
              <div className="rounded-[24px] border border-white/[0.08] bg-[#121211] p-6">
                <p className="font-mono text-[11px] tracking-[0.18em] text-white/40 uppercase">qué le apasiona</p>
                <p className="mt-3 leading-relaxed text-white/80">
                  {p.pasion ?? <Pending>texto de Marketing</Pending>}
                </p>
              </div>
            </div>

            {esHumberto && (
              <div className="mt-6 rounded-[24px] border border-accent/25 bg-accent/[0.06] p-6">
                <p className="font-mono text-[11px] tracking-[0.18em] text-accent uppercase">tesis</p>
                <p className="font-display mt-3 text-2xl font-medium tracking-tight">
                  “Crecer sin ordenar es crecer el caos.”
                </p>
                <p className="mt-2 text-sm text-white/55">
                  Charlas 2027, prensa y artículos más leídos <Pending>por confirmar</Pending>
                </p>
              </div>
            )}

            <p className="mt-10 flex items-center gap-3 text-[15px] font-medium text-white/45">
              <span className="font-mono text-xs tracking-[0.18em] text-accent">lab</span>Artículos
            </p>
            {p.articulos.length ? null : (
              <p className="mt-3 text-sm text-white/50">
                Sus artículos aparecen aquí cuando se publiquen en{" "}
                <a href="/#lab" className="text-white/80 underline decoration-white/25">
                  The wicode Lab
                </a>
                .
              </p>
            )}

            <div className="mt-10 flex flex-wrap gap-3">
              <a href={site.agendaUrl} className={btnPrimary}>
                Haz tu diagnóstico
                <ArrowIcon className="size-4 transition-transform group-hover:translate-x-0.5" />
              </a>
              {p.linkedin ? (
                <a href={p.linkedin} target="_blank" rel="noreferrer noopener" className={btnGhost}>
                  LinkedIn
                </a>
              ) : (
                <span className={`${btnGhost} cursor-default opacity-50`}>LinkedIn · por confirmar</span>
              )}
            </div>
          </div>
        </div>
      </Container>
    </>
  );
}
