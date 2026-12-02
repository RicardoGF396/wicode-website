import type { Metadata } from "next";
import { Suspense } from "react";
import Navbar from "@/components/Navbar";
import PageHeader from "@/components/PageHeader";
import LabCard from "@/components/LabCard";
import Prompt from "@/components/Prompt";
import Cierre from "@/components/Cierre";
import { WaitlistForm } from "@/components/forms";
import { Container } from "@/components/ui";
import { ARTICULOS_RECIENTES, CATEGORIAS, getAutor } from "@/lib/lab";
import { EQUIPO } from "@/lib/equipo";

export const metadata: Metadata = {
  title: "The wicode Lab — IA aplicada a negocios",
  description:
    "IA aplicada a negocios, tendencias, de emprendedor a empresario, casos y detrás de cámaras. Escrito por quien lo usa todos los días.",
};

type SP = Promise<Record<string, string | string[] | undefined>>;

export default function LabPage({ searchParams }: { searchParams: SP }) {
  return (
    <main className="min-h-svh">
      <Navbar />
      <PageHeader
        number="08"
        eyebrow="The wicode Lab"
        title="Lo que aprendemos poniendo orden."
        description="IA aplicada a negocios, contada por quien la usa todos los días. Qué implementar, qué tendencias importan y qué pasa detrás de cámaras."
        aside={
          <div className="rounded-[20px] border border-white/[0.08] bg-[#0e0e0d] p-5 lg:w-[380px]">
            <Prompt lines={["› 2 artículos al mes", "› sin plantillas, sin humo", "✓ con Humberto al frente"]} />
          </div>
        }
      />
      <Suspense fallback={<Container className="min-h-[50svh]"> </Container>}>
        <Lista searchParams={searchParams} />
      </Suspense>
      <Cierre />
    </main>
  );
}

async function Lista({ searchParams }: { searchParams: SP }) {
  const sp = await searchParams;
  const cat = typeof sp.cat === "string" ? sp.cat : "";
  const autor = typeof sp.autor === "string" ? sp.autor : "";
  const filtrados = ARTICULOS_RECIENTES.filter((a) => (!cat || a.categoria === cat) && (!autor || a.autor === autor));
  const filtrando = Boolean(cat || autor);
  const destacado = filtrando ? null : (ARTICULOS_RECIENTES.find((a) => a.destacado) ?? ARTICULOS_RECIENTES[0]);
  const resto = destacado ? filtrados.filter((a) => a.slug !== destacado.slug) : filtrados;
  const autores = EQUIPO.filter((p) => ARTICULOS_RECIENTES.some((a) => a.autor === p.slug));
  const href = (c: string, au: string) => {
    const q = new URLSearchParams();
    if (c) q.set("cat", c);
    if (au) q.set("autor", au);
    const s = q.toString();
    return s ? `/lab?${s}` : "/lab";
  };
  const chip = (on: boolean) =>
    `inline-flex h-9 items-center rounded-full px-3.5 text-sm ring-1 transition-colors ${
      on ? "bg-white text-[#0c0c0d] ring-white" : "text-white/70 ring-white/12 hover:text-white hover:ring-white/30"
    }`;

  return (
    <Container className="pb-20">
      {/* filtros */}
      <div className="flex flex-col gap-3 border-t border-white/[0.06] pt-8">
        <div className="flex flex-wrap items-center gap-2">
          <span className="mr-1 font-mono text-[11px] tracking-[0.18em] text-white/35 uppercase">categoría</span>
          <a href={href("", autor)} className={chip(!cat)}>
            Todas
          </a>
          {CATEGORIAS.map((c) => (
            <a key={c} href={href(c, autor)} className={chip(cat === c)}>
              {c}
            </a>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <span className="mr-1 font-mono text-[11px] tracking-[0.18em] text-white/35 uppercase">autor</span>
          <a href={href(cat, "")} className={chip(!autor)}>
            Todos
          </a>
          {autores.map((p) => (
            <a key={p.slug} href={href(cat, p.slug)} className={chip(autor === p.slug)}>
              {p.nombre}
            </a>
          ))}
        </div>
      </div>

      {/* destacado */}
      {destacado && (
        <div className="mt-10 grid gap-8 rounded-[28px] border border-white/[0.08] bg-[#0e0e0d] p-5 sm:p-7 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-center">
          <LabCard a={destacado} large />
          <div className="hidden lg:block" aria-hidden />
        </div>
      )}

      {/* lista */}
      {resto.length ? (
        <div className="mt-12 grid gap-x-7 gap-y-12 md:grid-cols-3">
          {resto.map((a) => (
            <LabCard key={a.slug} a={a} />
          ))}
        </div>
      ) : (
        <p className="mt-12 text-white/50">
          Todavía no hay artículos con ese filtro{autor && ` de ${getAutor(autor)?.nombre}`}. Pronto.
        </p>
      )}

      {/* suscripción */}
      <div className="mt-20 rounded-[28px] border border-white/[0.1] bg-[#0f0f0e] px-6 py-12 text-center sm:px-10">
        <h2 className="font-display mx-auto max-w-[16ch] text-[clamp(1.9rem,4.2vw,2.75rem)] leading-[1.08] font-medium tracking-[-0.03em]">
          Únete a los <span className="text-accent">wicoders</span>
        </h2>
        <p className="mx-auto mt-3 max-w-[46ch] text-white/55">
          Los artículos nuevos a tu correo, dos al mes. Sin spam, sin plantillas.
        </p>
        <div className="mx-auto mt-8 max-w-[440px]">
          <WaitlistForm cta="Unirme" withName={false} doneTitle="Bienvenido a los wicoders." />
        </div>
      </div>
    </Container>
  );
}
