import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import PageHeader from "@/components/PageHeader";
import Avatar from "@/components/Avatar";
import Prompt from "@/components/Prompt";
import Cierre from "@/components/Cierre";
import { ArrowIcon, Container, Pending } from "@/components/ui";
import { AREAS, EQUIPO } from "@/lib/equipo";

export const metadata: Metadata = {
  title: "Nosotros — wicode",
  description:
    "Somos wicode: el equipo de León que pone orden en negocios que crecieron con Excel y WhatsApp. Historia, equipo y liderazgo.",
};

const HISTORIA = [
  { n: "01", t: "Empezamos arreglando Excel ajenos", d: "Los primeros clientes llegaron con hojas que ya no cerraban. Entendimos que el problema no era el Excel: era que el negocio había crecido más rápido que su orden." },
  { n: "02", t: "Del Excel al sistema", d: "Aprendimos a levantar el proceso con quien lo opera, a construir por módulos y a firmar el alcance antes de programar. Esa forma de trabajar es hoy nuestras tres citas." },
  { n: "03", t: "Doce negocios en producción", d: "Rastros, distribuidoras, transportistas, farmacias, aseguradoras. Cada sistema distinto; el método, el mismo." },
];

export default function NosotrosPage() {
  const lideres = EQUIPO.filter((p) => p.lider);
  return (
    <main className="min-h-svh">
      <Navbar />
      <PageHeader
        number="07"
        eyebrow="Nosotros"
        title="wi somos nosotros."
        description="El equipo que pone orden para que tu negocio crezca. Desde León, Guanajuato, para operaciones de todo el país."
        aside={
          <div className="rounded-[20px] border border-white/[0.08] bg-[#0e0e0d] p-5 lg:w-[380px]">
            <Prompt lines={["› wi: wicode, y también nosotros", "› crecer sin ordenar es crecer el caos", "✓ let's do it better"]} />
          </div>
        }
      />

      <Container className="pb-20">
        {/* historia */}
        <ol className="grid gap-4 border-t border-white/[0.06] pt-10 md:grid-cols-3 lg:gap-5">
          {HISTORIA.map((h) => (
            <li key={h.n} className="rounded-[24px] border border-white/[0.08] bg-[#121211] p-6">
              <p className="font-mono text-xs tracking-[0.18em] text-accent">{h.n}</p>
              <p className="mt-3 text-lg font-medium">{h.t}</p>
              <p className="mt-2 text-[15px] leading-relaxed text-white/55">{h.d}</p>
            </li>
          ))}
        </ol>
        <p className="mt-4 text-xs text-white/35">
          Historia y fechas <Pending>texto final de Marketing</Pending>
        </p>

        {/* wi = nosotros */}
        <section className="mt-16 grid gap-8 rounded-[28px] border border-white/[0.08] bg-[#0e0e0d] p-6 sm:p-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-center">
          <div>
            <p className="font-mono text-xs tracking-[0.18em] text-accent">wi</p>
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

        {/* liderazgo */}
        <p className="mt-16 flex items-center gap-3 text-[15px] font-medium text-white/45">
          <span className="font-mono text-xs tracking-[0.18em] text-accent">07.2</span>Liderazgo
        </p>
        <div className="mt-6 grid gap-4 md:grid-cols-3 lg:gap-5">
          {lideres.map((p) => (
            <a
              key={p.slug}
              href={`/nosotros/${p.slug}`}
              className="group rounded-[24px] border border-white/[0.08] bg-[#121211] p-6 transition-colors hover:border-white/[0.16]"
            >
              <Avatar iniciales={p.iniciales} foto={p.foto} nombre={p.nombre} />
              <p className="mt-5 text-lg font-medium">{p.nombre}</p>
              <p className="text-sm text-white/50">{p.rol}</p>
              <span className="mt-4 inline-flex items-center gap-1.5 text-sm text-white/70 group-hover:text-white">
                Ver perfil
                <ArrowIcon className="size-4 transition-transform group-hover:translate-x-0.5" />
              </span>
            </a>
          ))}
        </div>

        {/* equipo por área */}
        <p className="mt-16 flex items-center gap-3 text-[15px] font-medium text-white/45">
          <span className="font-mono text-xs tracking-[0.18em] text-accent">07.3</span>El equipo, por área
        </p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-5 lg:gap-5">
          {AREAS.map((a) => (
            <div key={a.nombre} className="rounded-[24px] border border-white/[0.08] bg-[#121211] p-5">
              <div className="flex -space-x-2">
                {[0, 1, 2].map((i) => (
                  <span key={i} aria-hidden className="size-8 rounded-full bg-[linear-gradient(135deg,#1b2a4a,#0f1626)] ring-2 ring-[#121211]" />
                ))}
              </div>
              <p className="mt-4 font-medium">{a.nombre}</p>
              <p className="mt-1.5 text-sm leading-relaxed text-white/50">{a.que}</p>
              <p className="mt-3 font-mono text-[11px] text-white/35">
                {a.personas ?? "—"} personas · <Pending>fotos en diciembre</Pending>
              </p>
            </div>
          ))}
        </div>
        <p className="mt-8 text-sm text-white/45">
          Razón social: Desarrolladora JHJ, S.A.P.I. de C.V. · León, Guanajuato · admin@wicode.com.mx
        </p>
      </Container>
      <Cierre />
    </main>
  );
}
