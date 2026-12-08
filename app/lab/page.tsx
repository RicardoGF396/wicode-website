import type { Metadata } from "next";
import { Suspense } from "react";
import Navbar from "@/components/Navbar";
import LabCard from "@/components/LabCard";
import Link from "next/link";
import Cierre from "@/components/Cierre";
import { WaitlistForm } from "@/components/forms";
import { Container } from "@/components/ui";
import { ARTICULOS_RECIENTES, CATEGORIAS, getAutor } from "@/lib/lab";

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
      {/* ---- Hero centrado ---- */}
      <section className="relative overflow-hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.10)_1px,transparent_1px)] [background-size:22px_22px] [mask-image:radial-gradient(55%_65%_at_50%_60%,black,transparent)]"
        />
        <Container className="relative flex flex-col items-center pt-16 pb-12 text-center sm:pt-24 sm:pb-14 lg:pt-28">
          <p className="text-[15px] font-medium text-white/45">The wicode Lab</p>
          <h1 className="font-display mt-3 max-w-[16ch] text-[clamp(2.6rem,6.4vw,5rem)] leading-[1.02] font-medium tracking-[-0.04em] text-balance text-white">
            Lo que aprendemos poniendo orden.
          </h1>
          <p className="mt-5 max-w-[40rem] text-[clamp(1rem,1.3vw,1.15rem)] leading-relaxed text-balance text-white/55">
            <span className="text-white">IA aplicada a negocios</span>, contada por quien la usa todos los días. Qué
            implementar, qué tendencias importan y qué pasa <span className="text-white">detrás de cámaras</span>.
          </p>
        </Container>
      </section>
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
  // Sin filtro: el destacado (o el más reciente). Con filtro: el primero de los resultados.
  const destacado = filtrando
    ? (filtrados[0] ?? null)
    : (ARTICULOS_RECIENTES.find((a) => a.destacado) ?? ARTICULOS_RECIENTES[0]);
  const resto = destacado ? filtrados.filter((a) => a.slug !== destacado.slug) : filtrados;
  const autorFiltro = autor ? getAutor(autor) : undefined;
  const href = (c: string, au: string) => {
    const q = new URLSearchParams();
    if (c) q.set("cat", c);
    if (au) q.set("autor", au);
    const s = q.toString();
    return s ? `/lab?${s}` : "/lab";
  };

  return (
    <Container className="pb-20">
      {/* ---- Categorías (pestañas) ---- */}
      <nav aria-label="Categorías" className="border-y border-white/[0.08]">
        <ul className="-mx-1 flex gap-1 overflow-x-auto py-1 [scrollbar-width:none] sm:gap-2 [&::-webkit-scrollbar]:hidden">
          {[{ c: "", t: "Todo" }, ...CATEGORIAS.map((c) => ({ c, t: c }))].map(({ c, t }) => {
            const on = cat === c;
            return (
              <li key={t} className="shrink-0">
                <Link
                  href={href(c, autor)}
                  aria-current={on ? "page" : undefined}
                  className={`inline-flex h-12 items-center rounded-lg px-3 text-[15px] whitespace-nowrap transition-colors ${
                    on ? "font-medium text-white" : "text-white/50 hover:text-white"
                  }`}
                >
                  {t}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {autorFiltro && (
        <p className="mt-6 text-sm text-white/55">
          Artículos de <span className="text-white">{autorFiltro.nombre}</span> ·{" "}
          <Link href={href(cat, "")} className="text-accent hover:underline">
            Ver todos
          </Link>
        </p>
      )}

      {/* ---- Destacado ---- */}
      {destacado && (
        <div className="mt-10 sm:mt-12">
          <LabCard a={destacado} destacado />
        </div>
      )}

      {/* ---- Cuadrícula ---- */}
      {resto.length ? (
        <div className="mt-8 grid gap-6 sm:mt-10 md:grid-cols-2 lg:grid-cols-3 lg:gap-7">
          {resto.map((a) => (
            <LabCard key={a.slug} a={a} />
          ))}
        </div>
      ) : (
        !destacado && (
          <p className="mt-12 text-center text-white/50">
            Todavía no hay artículos con ese filtro{autorFiltro && ` de ${autorFiltro.nombre}`}. Pronto.
          </p>
        )
      )}

      {/* suscripción */}
      <div className="mt-24 rounded-[28px] border border-white/[0.1] bg-[#0f0f0e] px-6 py-12 text-center sm:px-10">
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
