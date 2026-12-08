import type { Metadata } from "next";
import Image from "next/image";
import HeavyEffect from "@/components/HeavyEffect";
import ColorBends from "@/components/ColorBends";
import WiOrbe from "@/components/WiOrbe";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import SectionHeader from "@/components/SectionHeader";
import PipelineHistoria from "@/components/PipelineHistoria";
import Cierre from "@/components/Cierre";
import { Container, Pending } from "@/components/ui";
import { EQUIPO } from "@/lib/equipo";

export const metadata: Metadata = {
  title: "Nosotros — wicode",
  description:
    "Somos wicode: el equipo de León que pone orden en negocios que crecieron con Excel y WhatsApp. Historia, equipo y liderazgo.",
};

export default function NosotrosPage() {
  return (
    <main className="min-h-svh">
      <Navbar />

      {/* ---- Hero: titular centrado sobre ondas de seda ---- */}
      <section className="relative isolate flex min-h-[78svh] items-center overflow-hidden">
        <div aria-hidden className="absolute inset-0 -z-10">
          <HeavyEffect className="absolute inset-0" keepMounted>
            <ColorBends colors={["#2f6fe0", "#14307a", "#3a2fb0"]} rotation={30} speed={0.25} noise={0.06} intensity={1.25} />
          </HeavyEffect>
        </div>
        {/* velo para que el texto se lea y se funda con la página */}
        <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(60%_55%_at_50%_50%,rgb(7_7_9/0.55),transparent_75%)]" />
        <div aria-hidden className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-b from-transparent to-background" />
        <Container className="flex flex-col items-center py-24 text-center sm:py-28">
          <WiOrbe size={168} className="-mb-2" />
          <p className="mt-2 text-[15px] font-medium text-white/60">Nosotros</p>
          <h1 className="font-display mt-3 max-w-[14ch] text-[clamp(2.8rem,7vw,5.6rem)] leading-[0.98] font-medium tracking-[-0.045em] text-balance text-white">
            <span className="text-accent">wi</span> somos nosotros.
          </h1>
          <p className="mt-6 max-w-[38rem] text-[clamp(1rem,1.3vw,1.15rem)] leading-relaxed text-balance text-white/70">
            El equipo que pone orden para que tu negocio crezca. Desde <span className="text-white">León, Guanajuato</span>,
            para operaciones de <span className="text-white">todo el país</span>.
          </p>
        </Container>
      </section>

      {/* ---- Historia como pipeline ---- */}
      <PipelineHistoria />

      <Container className="pb-20">
        <p className="-mt-14 text-xs text-white/35 sm:-mt-16 lg:-mt-20">
          Historia y fechas <Pending>texto final de Marketing</Pending>
        </p>

        {/* wi = nosotros */}
        <section className="mt-16 grid gap-8 rounded-[28px] border border-white/[0.08] bg-[#0e0e0d] p-6 sm:p-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-center">
          <div>
            <p className="text-[15px] font-medium text-accent">wi</p>
            <h2 className="font-display mt-3 text-[clamp(1.8rem,3.6vw,2.8rem)] leading-[1.05] font-medium tracking-[-0.03em]">
              El asistente se llama wi porque wi somos nosotros.
            </h2>
            <p className="mt-4 max-w-[34rem] leading-relaxed text-white/55">
              Cuando hablas con wi en el sitio, hablas con la forma de pensar del equipo: primero entender el proceso, después
              construir. Y siempre con una persona a un mensaje de distancia.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-3 font-mono text-[13px] leading-6 text-white/60">
            {["› levantar con quien opera", "› construir por módulos", "› firmar antes de programar", "› medir desde el día uno"].map((l) => (
              <p key={l} className="rounded-2xl border border-white/[0.08] bg-[#121211] px-4 py-3">
                {l}
              </p>
            ))}
          </div>
        </section>

        {/* ---- El equipo: foto, nombre y cargo ---- */}
        <SectionHeader
          className="mt-24"
          title="El equipo"
          description="Las personas que levantan tu proceso, construyen tu sistema y responden por él."
        />
        <ul className="mt-12 grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:grid-cols-4 lg:gap-x-6 lg:gap-y-10">
          {EQUIPO.map((p) => (
            <li key={p.slug}>
              <Link href={`/nosotros/${p.slug}`} className="group block">
                <div className="relative aspect-[4/5] overflow-hidden rounded-[20px] bg-[linear-gradient(160deg,#1b2a4a,#0f1626)] ring-1 ring-white/[0.08]">
                  {p.foto ? (
                    <Image
                      src={p.foto}
                      alt={p.nombre}
                      fill
                      sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
                      className="object-cover grayscale transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                  ) : (
                    <span aria-hidden className="absolute inset-0 grid place-items-center font-display text-4xl font-medium text-accent/80">
                      {p.iniciales}
                    </span>
                  )}
                </div>
                <p className="mt-3.5 font-medium text-white">{p.nombre}</p>
                <p className="mt-0.5 text-sm text-white/50">{p.rol}</p>
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-10 text-sm text-white/45">
          Razón social: Desarrolladora JHJ, S.A.P.I. de C.V. · León, Guanajuato · admin@wicode.com.mx
        </p>
      </Container>
      <Cierre />
    </main>
  );
}
