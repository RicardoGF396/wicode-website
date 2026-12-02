import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import PageHeader from "@/components/PageHeader";
import CasoCard from "@/components/CasoCard";
import CasoVideo from "@/components/CasoVideo";
import Cierre from "@/components/Cierre";
import Prompt from "@/components/Prompt";
import { Container } from "@/components/ui";
import { CASOS_DESTACADOS, CASOS_RESTO, VIDEOS } from "@/lib/casos";

export const metadata: Metadata = {
  title: "Casos — wicode",
  description:
    "Doce negocios que ya trabajan con su sistema a la medida: YuMen, Carnicerías Chuy, IJP, ISSEG y más. Del boceto al sistema.",
};

export default function CasosPage() {
  return (
    <main className="min-h-svh">
      <Navbar />
      <PageHeader
        number="06"
        eyebrow="Casos"
        title="Del boceto al sistema."
        description="Qué tenían, qué construimos y qué cambió. Doce proyectos en producción, de rastros a farmacias."
        aside={
          <div className="rounded-[20px] border border-white/[0.08] bg-[#0e0e0d] p-5 lg:w-[380px]">
            <Prompt lines={["› 12 proyectos en producción", "› 6 sectores · web, app, tablet", "✓ cada uno, a la medida"]} />
          </div>
        }
      />

      <Container className="pb-16">
        <div className="grid gap-4 md:grid-cols-2 lg:gap-5">
          {CASOS_DESTACADOS.map((c) => (
            <CasoCard key={c.slug} caso={c} large />
          ))}
        </div>

        <p className="mt-16 flex items-center gap-3 text-[15px] font-medium text-white/45">
          <span className="font-mono text-xs tracking-[0.18em] text-accent">06.2</span>Más proyectos
        </p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {CASOS_RESTO.map((c) => (
            <CasoCard key={c.slug} caso={c} />
          ))}
        </div>

        <div className="mt-20 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="flex items-center gap-3 text-[15px] font-medium text-white/45">
              <span className="font-mono text-xs tracking-[0.18em] text-accent">06.3</span>En video
            </p>
            <h2 className="font-display mt-3 text-[clamp(1.6rem,3vw,2.4rem)] leading-[1.05] font-medium tracking-[-0.03em]">
              Formato corto, directo al grano.
            </h2>
          </div>
          <a
            href="https://www.tiktok.com/@wicode_mx"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-medium text-white/70 hover:text-white"
          >
            Ver más en TikTok →
          </a>
        </div>
        <div className="mt-8 grid max-w-[760px] grid-cols-2 gap-4">
          {VIDEOS.map((v) => (
            <CasoVideo key={v.src} {...v} />
          ))}
        </div>
      </Container>
      <Cierre />
    </main>
  );
}
