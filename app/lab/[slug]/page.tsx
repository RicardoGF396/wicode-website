import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import Avatar from "@/components/Avatar";
import ArticleBody from "@/components/ArticleBody";
import ResumenIA from "@/components/ResumenIA";
import LabCard from "@/components/LabCard";
import Cierre from "@/components/Cierre";
import { LabCoverFor } from "@/components/LabCovers";
import { WaitlistForm } from "@/components/forms";
import { ArrowIcon, Container, Pending, Tag, btnPrimary } from "@/components/ui";
import { ARTICULOS, fechaLarga, getArticulo, getAutor, indice, minutosLectura, relacionados } from "@/lib/lab";
import { site, siteUrl } from "@/lib/site";

export function generateStaticParams() {
  return ARTICULOS.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const a = getArticulo((await params).slug);
  if (!a) return {};
  return {
    title: `${a.titulo} — The wicode Lab`,
    description: a.bajada,
    openGraph: { type: "article", title: a.titulo, description: a.bajada, publishedTime: a.fecha },
  };
}

export default function ArticuloPage({ params }: { params: Promise<{ slug: string }> }) {
  return (
    <main className="min-h-svh">
      <Navbar />
      <Suspense fallback={<Container className="min-h-[60svh] pt-14"> </Container>}>
        <Cuerpo params={params} />
      </Suspense>
      <Cierre />
    </main>
  );
}

function Suscripcion({ compact = false }: { compact?: boolean }) {
  return (
    <div className={`rounded-[24px] border border-white/[0.1] bg-[#0f0f0e] ${compact ? "p-5" : "p-6 sm:p-8"}`}>
      <p className="font-medium">
        Únete a los <span className="text-accent">wicoders</span>
      </p>
      <p className="mt-1 text-sm text-white/50">Dos artículos al mes. Sin spam.</p>
      <div className="mt-4">
        <WaitlistForm cta="Unirme" withName={false} doneTitle="Bienvenido a los wicoders." />
      </div>
    </div>
  );
}

async function Cuerpo({ params }: { params: Promise<{ slug: string }> }) {
  const a = getArticulo((await params).slug);
  if (!a) notFound();
  const autor = getAutor(a.autor);
  const toc = indice(a);
  const url = `${siteUrl}/lab/${a.slug}`;
  const linkedin = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: a.titulo,
    description: a.bajada,
    datePublished: a.fecha,
    author: { "@type": "Person", name: autor?.nombre, url: `${siteUrl}/nosotros/${a.autor}` },
    publisher: { "@type": "Organization", name: "wicode", url: siteUrl },
    mainEntityOfPage: url,
    articleSection: a.categoria,
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Container className="pt-10 sm:pt-14">
        <a href="/lab" className="text-sm text-white/50 hover:text-white">
          ← The wicode Lab
        </a>
        <header className="mt-6 grid gap-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:items-end">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <Tag tone="accent">{a.categoria}</Tag>
              <span className="text-xs text-white/40">{minutosLectura(a)} min de lectura</span>
              {a.draft && <Pending>borrador de muestra · texto final de Marketing</Pending>}
            </div>
            <h1 className="font-display mt-5 max-w-[20ch] text-[clamp(2.2rem,5vw,3.8rem)] leading-[1.03] font-medium tracking-[-0.035em] text-balance">
              {a.titulo}
            </h1>
            <p className="mt-5 max-w-[40rem] text-lg leading-relaxed text-white/55">{a.bajada}</p>
            {autor && (
              <a href={`/nosotros/${autor.slug}`} className="mt-7 inline-flex items-center gap-3">
                <span className="[&>div]:size-11 [&>div]:rounded-xl [&>div]:text-sm [&>img]:size-11 [&>img]:rounded-xl">
                  <Avatar iniciales={autor.iniciales} foto={autor.foto} nombre={autor.nombre} />
                </span>
                <span>
                  <span className="block text-sm font-medium">{autor.nombre}</span>
                  <span className="block text-xs text-white/45">
                    {autor.rol} · {fechaLarga(a.fecha)}
                  </span>
                </span>
              </a>
            )}
          </div>
          <div className="max-w-[420px] lg:justify-self-end">
            <LabCoverFor cover={a.cover} />
          </div>
        </header>

        <div className="mt-14 grid gap-12 lg:grid-cols-[minmax(0,1fr)_300px] lg:gap-16">
          <div className="max-w-[680px]">
            <ArticleBody articulo={a}>
              <Suscripcion compact />
            </ArticleBody>

            {/* CTA final */}
            <div className="mt-14 rounded-[28px] border border-white/[0.1] bg-[#100f0e] p-6 sm:p-8">
              <p className="font-mono text-xs tracking-[0.18em] text-accent uppercase">siguiente paso</p>
              <h2 className="font-display mt-3 text-2xl font-medium tracking-tight">
                Te enseñamos cómo hacerlo en tu negocio.
              </h2>
              <p className="mt-2 max-w-[34rem] text-[15px] text-white/55">
                Haz el diagnóstico: en dos minutos tienes tu Mapa de orden y, si quieres, la cita 1 sin costo.
              </p>
              <a href={site.agendaUrl} className={`${btnPrimary} mt-6`}>
                Haz tu diagnóstico
                <ArrowIcon className="size-4 transition-transform group-hover:translate-x-0.5" />
              </a>
            </div>
            <div className="mt-6">
              <Suscripcion />
            </div>
          </div>

          {/* aside */}
          <aside className="flex flex-col gap-5 lg:sticky lg:top-24 lg:self-start">
            <ResumenIA slug={a.slug} />
            {toc.length > 0 && (
              <nav aria-label="Índice" className="rounded-[20px] border border-white/[0.08] bg-[#121211] p-4">
                <p className="font-mono text-[11px] tracking-[0.18em] text-white/40 uppercase">índice</p>
                <ol className="mt-3 flex flex-col gap-2">
                  {toc.map((h, i) => (
                    <li key={h.id}>
                      <a href={`#${h.id}`} className="flex gap-2.5 text-sm text-white/65 hover:text-white">
                        <span className="font-mono text-xs text-white/30">{String(i + 1).padStart(2, "0")}</span>
                        {h.text}
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>
            )}
            <a
              href={linkedin}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-white/15 text-sm text-white/80 hover:border-white/35 hover:text-white"
            >
              <svg viewBox="0 0 24 24" className="size-4" fill="currentColor" aria-hidden>
                <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.13 1.45-2.13 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45z" />
              </svg>
              Compartir en LinkedIn
            </a>
          </aside>
        </div>

        <p className="mt-20 flex items-center gap-3 text-[15px] font-medium text-white/45">
          <span className="font-mono text-xs tracking-[0.18em] text-accent">+</span>Relacionados
        </p>
        <div className="mt-6 mb-16 grid gap-x-7 gap-y-12 md:grid-cols-3">
          {relacionados(a).map((r) => (
            <LabCard key={r.slug} a={r} />
          ))}
        </div>
      </Container>
    </>
  );
}
