import type { Metadata } from "next";
import SectionHeader from "@/components/SectionHeader";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import Avatar from "@/components/Avatar";
import ArticleBody from "@/components/ArticleBody";
import IndiceArticulo from "@/components/IndiceArticulo";
import Link from "next/link";
import ResumenIA from "@/components/ResumenIA";
import LabCard from "@/components/LabCard";
import Cierre from "@/components/Cierre";
import { LabCoverFor } from "@/components/LabCovers";
import { WaitlistForm } from "@/components/forms";
import { ArrowIcon, Container, btnPrimary } from "@/components/ui";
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
    openGraph: { type: "article", title: a.titulo, description: a.bajada, publishedTime: a.fecha, siteName: "wicode", locale: "es_MX" },
    /* los borradores de muestra no se indexan hasta que Marketing mande el texto final (quitar `draft`) */
    robots: a.draft ? { index: false, follow: true } : undefined,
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

function Compartir({ href }: { href: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer noopener"
      className="inline-flex h-10 items-center gap-2 self-start rounded-full border border-white/15 px-4 text-sm text-white/75 hover:border-white/35 hover:text-white"
    >
      <svg viewBox="0 0 24 24" className="size-4" fill="currentColor" aria-hidden>
        <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.13 1.45-2.13 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45z" />
      </svg>
      Compartir en LinkedIn
    </a>
  );
}

async function Cuerpo({ params }: { params: Promise<{ slug: string }> }) {
  const a = getArticulo((await params).slug);
  if (!a) notFound();
  const autor = getAutor(a.autor);
  const toc = indice(a);
  const minutos = minutosLectura(a);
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
        <Link href="/lab" className="text-sm text-white/50 hover:text-white">
          ← The wicode Lab
        </Link>

        <div className="mt-8 grid gap-10 lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-14 xl:gap-20">
          {/* ---- Índice lateral fijo (escritorio) ---- */}
          <aside className="hidden lg:block">
            <div className="sticky top-28 flex flex-col gap-8">
              {toc.length > 0 && <IndiceArticulo items={toc} total={minutos} />}
              <Compartir href={linkedin} />
            </div>
          </aside>

          <article className="min-w-0 max-w-[860px]">
            <script
              type="application/ld+json"
              dangerouslySetInnerHTML={{
                __html: JSON.stringify({
                  "@context": "https://schema.org",
                  "@type": "BlogPosting",
                  headline: a.titulo,
                  description: a.bajada,
                  datePublished: a.fecha,
                  inLanguage: "es-MX",
                  mainEntityOfPage: url,
                  image: `${url}/opengraph-image`,
                  author: autor ? { "@type": "Person", name: autor.nombre, url: `${siteUrl}/nosotros/${autor.slug}` } : undefined,
                  publisher: { "@id": `${siteUrl}/#organizacion` },
                }),
              }}
            />
            {/* ---- Encabezado ---- */}
            <header>
              <h1 className="font-display max-w-[18ch] text-[clamp(2.2rem,4.6vw,3.6rem)] leading-[1.04] font-medium tracking-[-0.035em] text-balance text-white">
                {a.titulo}
              </h1>
              <p className="mt-5 max-w-[42rem] text-lg leading-relaxed text-pretty text-white/60">{a.bajada}</p>
              {autor && (
                <div className="mt-8 flex items-center gap-3.5">
                  <Link
                    href={`/nosotros/${autor.slug}`}
                    className="shrink-0 [&>div]:size-12 [&>div]:rounded-full [&>div]:text-sm [&>img]:size-12 [&>img]:rounded-full"
                  >
                    <Avatar iniciales={autor.iniciales} foto={autor.foto} nombre={autor.nombre} />
                  </Link>
                  <div className="text-sm leading-snug">
                    <p className="text-white/55">
                      <Link href={`/nosotros/${autor.slug}`} className="font-medium text-white hover:underline">
                        {autor.nombre}
                      </Link>
                      , {autor.rol}
                    </p>
                    <p className="mt-0.5 text-white/45">
                      {a.categoria} · {fechaLarga(a.fecha)} · {minutos} min de lectura
                    </p>
                  </div>
                </div>
              )}
            </header>

            {/* ---- Portada ---- */}
            <figure className="mt-12 sm:mt-14">
              {a.imagen ? (
                // eslint-disable-next-line @next/next/no-img-element -- portada estática en /public/lab
                <img
                  src={a.imagen}
                  alt={a.pie ?? ""}
                  className="aspect-[4/3] w-full rounded-[20px] object-cover sm:aspect-[2/1]"
                />
              ) : (
                <div className="[&>div]:aspect-[4/3] [&>div]:rounded-[20px] sm:[&>div]:aspect-[2/1]">
                  <LabCoverFor cover={a.cover} />
                </div>
              )}
              {a.pie && <figcaption className="mt-3 text-sm text-white/45">{a.pie}</figcaption>}
            </figure>

            <div className="max-w-[680px]">
              <div className="mt-10">
                <ResumenIA slug={a.slug} />
              </div>

              {/* ---- Cuerpo ---- */}
              <div id="articulo-cuerpo" className="mt-4">
                <ArticleBody articulo={a}>
                  <Suscripcion compact />
                </ArticleBody>
              </div>

              {/* CTA final */}
              <div className="mt-16 rounded-[28px] border border-white/[0.1] bg-[#100f0e] p-6 sm:p-8">
                <p className="text-sm font-medium text-accent">Siguiente paso</p>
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
              <div className="mt-6 lg:hidden">
                <Compartir href={linkedin} />
              </div>
            </div>
          </article>
        </div>

        <SectionHeader className="mt-24" title="Relacionados" description="Más del Lab sobre el mismo tema." />
        <div className="mt-10 mb-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-7">
          {relacionados(a).map((r) => (
            <LabCard key={r.slug} a={r} />
          ))}
        </div>
      </Container>
    </>
  );
}
