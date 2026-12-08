import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import PageHeader from "@/components/PageHeader";
import Prompt from "@/components/Prompt";
import Cierre from "@/components/Cierre";
import { ArrowIcon, Container, btnPrimary } from "@/components/ui";
import { GLOSARIO, getTermino } from "@/lib/glosario";
import { siteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Glosario wicode — alcance, cambio, error y más",
  description:
    "Qué significa alcance, cambio, error, bolsa de horas y el resto del vocabulario wicode, explicado en lenguaje de dueño de negocio.",
  alternates: { canonical: "/glosario" },
};

export default function GlosarioPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "DefinedTermSet",
    name: "Glosario wicode",
    url: `${siteUrl}/glosario`,
    hasDefinedTerm: GLOSARIO.map((t) => ({
      "@type": "DefinedTerm",
      name: t.termino,
      description: t.definicion,
      url: `${siteUrl}/glosario#${t.slug}`,
    })),
  };

  return (
    <main className="min-h-svh">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Navbar />
      <PageHeader
        eyebrow="Glosario"
        title="Hablamos claro desde la cita 1."
        description="El vocabulario que vas a escuchar trabajando con wicode, explicado en lenguaje de dueño. Así sabes qué se corrige, qué se cotiza y qué está firmado."
        aside={
          <div className="rounded-[20px] border border-white/[0.08] bg-[#0e0e0d] p-5 lg:w-[380px]">
            <Prompt lines={["› error → se corrige", "› cambio → se cotiza", "✓ si no está firmado, no es alcance"]} />
          </div>
        }
      />

      <Container className="pb-20">
        {/* índice rápido */}
        <nav aria-label="Términos" className="flex flex-wrap gap-2">
          {GLOSARIO.map((t) => (
            <a
              key={t.slug}
              href={`#${t.slug}`}
              className="inline-flex h-9 items-center rounded-full bg-white/[0.04] px-3.5 text-sm text-white/70 ring-1 ring-white/10 transition-colors hover:bg-white/[0.08] hover:text-white"
            >
              {t.termino}
            </a>
          ))}
        </nav>

        <dl className="mt-12 divide-y divide-white/[0.07] border-y border-white/[0.07]">
          {GLOSARIO.map((t) => (
            <div
              key={t.slug}
              id={t.slug}
              className="grid scroll-mt-28 gap-3 py-8 lg:grid-cols-[minmax(0,0.38fr)_minmax(0,0.62fr)] lg:gap-10"
            >
              <dt className="flex items-start gap-4">
                <span>
                  <span className="font-display block text-2xl font-medium tracking-[-0.02em]">{t.termino}</span>
                  {t.pendiente && (
                    <span className="mt-2 inline-block rounded-full bg-white/[0.05] px-2.5 py-0.5 font-mono text-[11px] text-white/40 ring-1 ring-white/10">
                      por confirmar
                    </span>
                  )}
                </span>
              </dt>
              <dd className="max-w-[44rem]">
                <p className="text-[17px] leading-relaxed text-white/75">{t.definicion}</p>
                {t.ejemplo && (
                  <p className="mt-3 border-l-2 border-accent/50 pl-4 text-[15px] leading-relaxed text-white/50 italic">
                    {t.ejemplo}
                  </p>
                )}
                {t.ver && t.ver.length > 0 && (
                  <p className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-white/40">
                    <span className="font-mono text-xs">ver también</span>
                    {t.ver.map((s) => {
                      const r = getTermino(s);
                      return r ? (
                        <a key={s} href={`#${s}`} className="text-white/65 underline decoration-white/20 underline-offset-4 hover:text-white">
                          {r.termino}
                        </a>
                      ) : null;
                    })}
                  </p>
                )}
              </dd>
            </div>
          ))}
        </dl>

        <div className="mt-14 flex flex-col gap-5 rounded-[24px] border border-white/[0.08] bg-[#100f0e] p-7 sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <div>
            <p className="font-display text-xl font-medium tracking-[-0.02em]">¿Ya sabes qué necesitas ordenar?</p>
            <p className="mt-1 text-sm text-white/50">Haz el Diagnóstico wicode y llega a la cita 1 con tu Mapa de orden.</p>
          </div>
          <a href="/diagnostico" className={`${btnPrimary} shrink-0`}>
            Haz tu diagnóstico
            <ArrowIcon className="size-4" />
          </a>
        </div>
      </Container>
      <Cierre />
    </main>
  );
}
