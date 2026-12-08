import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import CasosGaleria from "@/components/CasosGaleria";
import CasoVideo from "@/components/CasoVideo";
import SectionHeader from "@/components/SectionHeader";
import Cierre from "@/components/Cierre";
import { ArrowIcon, Container, btnPrimary } from "@/components/ui";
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

      {/* ---- Hero centrado ---- */}
      <section className="relative overflow-hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.10)_1px,transparent_1px)] [background-size:22px_22px] [mask-image:radial-gradient(55%_65%_at_72%_62%,black,transparent)]"
        />
        <Container className="relative flex flex-col items-center pt-16 pb-14 text-center sm:pt-24 sm:pb-16 lg:pt-28">
          <h1 className="font-display max-w-[16ch] text-[clamp(2.6rem,6.4vw,5rem)] leading-[1.02] font-medium tracking-[-0.04em] text-balance text-white">
            Del boceto al sistema.
          </h1>
          <p className="mt-5 max-w-[40rem] text-[clamp(1rem,1.3vw,1.15rem)] leading-relaxed text-balance text-white/55">
            Qué tenían, qué construimos y qué cambió. <span className="text-white">Doce proyectos en producción</span>, de
            rastros a farmacias, cada uno <span className="text-white">a la medida</span>.
          </p>
          <Link href="/diagnostico" className={`${btnPrimary} mt-8`}>
            Agenda tu diagnóstico
            <ArrowIcon className="size-4" />
          </Link>
        </Container>
      </section>

      {/* ---- Filtros + cuadrícula (a todo el ancho, mismo margen que el navbar) ---- */}
      <div className="px-3 pb-8 sm:px-5">
        <CasosGaleria casos={[...CASOS_DESTACADOS, ...CASOS_RESTO]} />
      </div>

      {/* ---- En video ---- */}
      <section className="mt-16 border-t border-white/[0.06] py-20 sm:py-24">
        <Container>
          <SectionHeader title="En video" description="Formato corto, directo al grano: así quedó funcionando cada proyecto." />
          <div className="mx-auto mt-12 grid max-w-[760px] grid-cols-2 gap-4">
            {VIDEOS.map((v) => (
              <CasoVideo key={v.src} {...v} />
            ))}
          </div>
          <p className="mt-8 text-center">
            <a
              href="https://www.tiktok.com/@wicode_mx"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-white/70 transition-colors hover:text-white"
            >
              Ver más en TikTok
              <ArrowIcon className="size-4" />
            </a>
          </p>
        </Container>
      </section>
      <Cierre />
    </main>
  );
}
