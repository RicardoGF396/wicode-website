import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import PageHeader from "@/components/PageHeader";
import Proceso from "@/components/Proceso";
import Prompt from "@/components/Prompt";
import Cierre from "@/components/Cierre";
import { CheckIcon, Container } from "@/components/ui";

export const metadata: Metadata = {
  title: "Cómo trabajamos — wicode",
  description:
    "Tres citas antes de escribir código, un alcance firmado y soporte con tiempos por escrito. Así ponemos orden sin construir de más.",
};

const REGLAS = [
  { t: "Levantamos con quien opera", d: "No solo con el dueño: con mostrador, almacén y ruta. Ahí está el proceso real." },
  { t: "Construimos por módulos", d: "Primero el que más duele. Cada módulo entra a producción cuando funciona, no al final." },
  { t: "Lo que no está en el alcance, se cotiza", d: "Sin sorpresas: errores se corrigen, cambios se cotizan y se agendan." },
  { t: "Prototipo antes de programar", d: "Tu equipo ve las pantallas y las corrige antes de que cuesten." },
  { t: "Capacitación y acompañamiento", d: "Arrancamos contigo y nos quedamos las primeras semanas." },
  { t: "Un solo canal de soporte", d: "Folios, horario y tiempos de respuesta por escrito. Nada de celulares personales." },
];

const FAQ = [
  { q: "¿Cuánto tarda un proyecto?", a: "Depende de los módulos. En la cita 2 te damos el orden de construcción y en la 3 lo firmamos por escrito. No prometemos fechas antes de entender el proceso." },
  { q: "¿Y si ya tenemos un sistema?", a: "Lo revisamos. A veces conviene conectarlo, a veces reemplazar solo una parte. El diagnóstico lo dice." },
  { q: "¿Trabajan fuera de León?", a: "Sí. El levantamiento puede ser presencial o en videollamada; el sistema se opera desde donde estés." },
  { q: "¿Qué pasa después de entregar?", a: "Soporte con tiempos de respuesta y una bolsa de horas para mejoras. Lo ves en el Centro de atención." },
];

export default function ComoTrabajamosPage() {
  return (
    <main className="min-h-svh">
      <Navbar />
      <PageHeader
        number="05"
        eyebrow="Cómo trabajamos"
        title="Tres citas antes de escribir una línea de código."
        description="Diagnóstico, propuesta y alcance firmado. Después, prototipo con tu equipo, entrega por módulos y soporte por escrito."
        aside={
          <div className="rounded-[20px] border border-white/[0.08] bg-[#0e0e0d] p-5 lg:w-[380px]">
            <Prompt lines={["› cita 1 · diagnóstico · 30 min", "› cita 2 · propuesta por módulos", "✓ cita 3 · alcance firmado"]} />
          </div>
        }
      />
      <Proceso />
      <section className="border-t border-white/[0.06] py-16 sm:py-20">
        <Container>
          <p className="flex items-center gap-3 text-[15px] font-medium text-white/45">
            <span className="font-mono text-xs tracking-[0.18em] text-accent">05.2</span>Reglas de la casa
          </p>
          <ul className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-5">
            {REGLAS.map((r) => (
              <li key={r.t} className="rounded-[24px] border border-white/[0.08] bg-[#121211] p-6">
                <CheckIcon className="size-5 text-accent" />
                <p className="mt-3 text-lg font-medium">{r.t}</p>
                <p className="mt-2 text-[15px] leading-relaxed text-white/55">{r.d}</p>
              </li>
            ))}
          </ul>

          <p className="mt-16 flex items-center gap-3 text-[15px] font-medium text-white/45">
            <span className="font-mono text-xs tracking-[0.18em] text-accent">05.3</span>Preguntas frecuentes
          </p>
          <div className="mt-6 max-w-[760px] divide-y divide-white/[0.08] rounded-[24px] border border-white/[0.08] bg-[#121211]">
            {FAQ.map((f) => (
              <details key={f.q} className="group px-5 py-4">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-medium">
                  {f.q}
                  <span className="grid size-6 shrink-0 place-items-center rounded-full ring-1 ring-white/15 transition-transform group-open:rotate-45">
                    <svg viewBox="0 0 24 24" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
                      <path d="M12 5v14M5 12h14" />
                    </svg>
                  </span>
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-white/60">{f.a}</p>
              </details>
            ))}
          </div>
        </Container>
      </section>
      <Cierre />
    </main>
  );
}
