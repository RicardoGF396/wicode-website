import Prompt from "./Prompt";
import LandingForm from "./LandingForm";
import CasoCard from "./CasoCard";
import WicodeLogo from "./WicodeLogo";
import { CheckIcon, Container, Tag } from "./ui";
import { site, whatsappHref } from "@/lib/site";
import type { Caso } from "@/lib/casos";

/* Landing de pauta: menú reducido (logo + WhatsApp), un solo CTA (el
   formulario), y la secuencia dolor → proceso → caso → formulario. */

export type LandingData = {
  path: string;
  eyebrow: string;
  title: string;
  description: string;
  prompt: string[];
  dolores: { t: string; d: string }[];
  proceso: { n: string; t: string; d: string }[];
  caso: Caso;
  formTitle: string;
  formCta: string;
};

export default function Landing({ data }: { data: LandingData }) {
  return (
    <main className="min-h-svh">
      <header className="sticky top-0 z-40 border-b border-white/[0.06] bg-background/85 backdrop-blur-md">
        <div className="mx-auto flex h-16 w-full max-w-[1240px] items-center justify-between px-5 lg:px-10">
          <a href="/" aria-label="wicode, inicio" className="inline-flex items-center">
            <WicodeLogo className="h-[18px] w-auto" />
          </a>
          <a
            href={whatsappHref}
            target={site.whatsapp ? "_blank" : undefined}
            rel={site.whatsapp ? "noreferrer noopener" : undefined}
            className="inline-flex h-10 items-center gap-2 rounded-full border border-white/10 px-3.5 text-sm text-white/70 hover:border-white/25 hover:text-white"
          >
            <span className="size-2 rounded-full bg-[#25D366]" aria-hidden />
            Hablar con una persona
          </a>
        </div>
      </header>

      {/* ---- dolor + formulario ---- */}
      <Container className="pt-10 pb-16 sm:pt-14 sm:pb-20">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:items-start lg:gap-16">
          <div>
            <Tag tone="accent">{data.eyebrow}</Tag>
            <h1 className="font-display mt-5 text-[clamp(2.4rem,5.4vw,4.2rem)] leading-[1.02] font-medium tracking-[-0.04em] text-balance">
              {data.title}
            </h1>
            <p className="mt-5 max-w-[36rem] text-lg leading-relaxed text-white/55">{data.description}</p>
            <div className="mt-8 rounded-[20px] border border-white/[0.08] bg-[#0e0e0d] p-5">
              <Prompt lines={data.prompt} />
            </div>
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {data.dolores.map((d) => (
                <li key={d.t} className="rounded-2xl border border-white/[0.08] bg-[#121211] p-4">
                  <p className="font-medium">{d.t}</p>
                  <p className="mt-1 text-sm text-white/50">{d.d}</p>
                </li>
              ))}
            </ul>
          </div>
          <div id="form" className="rounded-[28px] border border-white/[0.1] bg-[#100f0e] p-6 shadow-[0_40px_90px_-50px_rgba(0,0,0,0.95)] sm:p-8 lg:sticky lg:top-24">
            <p className="font-medium">{data.formTitle}</p>
            <p className="mt-1 text-sm text-white/50">Te respondemos en 1 día hábil con los siguientes pasos.</p>
            <div className="mt-6">
              <LandingForm landing={data.path} cta={data.formCta} />
            </div>
          </div>
        </div>
      </Container>

      {/* ---- proceso ---- */}
      <section className="border-t border-white/[0.06] py-16 sm:py-20">
        <Container>
          <p className="flex items-center gap-3 text-[15px] font-medium text-white/45">
            <span className="font-mono text-xs tracking-[0.18em] text-accent">02</span>Cómo trabajamos
          </p>
          <h2 className="font-display mt-3 max-w-[22ch] text-[clamp(1.8rem,3.6vw,2.8rem)] leading-[1.05] font-medium tracking-[-0.03em]">
            Tres citas antes de escribir una línea de código.
          </h2>
          <ol className="mt-10 grid gap-4 md:grid-cols-3 lg:gap-5">
            {data.proceso.map((p) => (
              <li key={p.n} className="rounded-[24px] border border-white/[0.08] bg-[#121211] p-6">
                <p className="font-mono text-xs tracking-[0.18em] text-accent">{p.n}</p>
                <p className="mt-3 text-lg font-medium">{p.t}</p>
                <p className="mt-2 text-[15px] leading-relaxed text-white/55">{p.d}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* ---- caso ---- */}
      <section className="border-t border-white/[0.06] py-16 sm:py-20">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-center">
            <div>
              <p className="flex items-center gap-3 text-[15px] font-medium text-white/45">
                <span className="font-mono text-xs tracking-[0.18em] text-accent">03</span>Un caso
              </p>
              <h2 className="font-display mt-3 text-[clamp(1.8rem,3.6vw,2.8rem)] leading-[1.05] font-medium tracking-[-0.03em]">
                {data.caso.cliente}: {data.caso.resumen}
              </h2>
              <ul className="mt-6 flex flex-col gap-2.5">
                {data.caso.modulos.slice(0, 5).map((m) => (
                  <li key={m} className="flex items-start gap-2.5 text-[15px] text-white/75">
                    <CheckIcon className="mt-1 size-4 shrink-0 text-accent" />
                    {m}
                  </li>
                ))}
              </ul>
            </div>
            <CasoCard caso={data.caso} large />
          </div>
        </Container>
      </section>

      {/* ---- cierre: vuelve al único CTA ---- */}
      <section className="border-t border-white/[0.06] py-16 sm:py-20">
        <Container className="text-center">
          <h2 className="font-display text-[clamp(1.8rem,3.6vw,2.8rem)] leading-[1.05] font-medium tracking-[-0.03em]">
            ¿Hablamos de tu caos?
          </h2>
          <p className="mx-auto mt-3 max-w-[34rem] text-white/55">
            Déjanos tus datos arriba y te decimos por dónde empezar. O escríbenos por WhatsApp.
          </p>
          <a
            href="#form"
            className="mt-6 inline-flex h-12 items-center justify-center gap-2 rounded-full bg-white px-6 text-[15px] font-medium text-[#0c0c0d] hover:bg-white/85"
          >
            {data.formCta}
          </a>
          <p className="mt-10 text-xs text-white/35">
            © wicode · <a href="/aviso-de-privacidad" className="hover:text-white/60">Aviso de privacidad</a>
          </p>
        </Container>
      </section>
    </main>
  );
}
