import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import { ProcesoColumna } from "@/components/Proceso";
import Cierre from "@/components/Cierre";
import Link from "next/link";
import SectionHeader from "@/components/SectionHeader";
import Faq from "@/components/Faq";
import { Container } from "@/components/ui";
import { whatsappHref } from "@/lib/site";

export const metadata: Metadata = {
  title: "Cómo trabajamos — wicode",
  description:
    "Tres citas antes de escribir código, un alcance firmado y soporte con tiempos por escrito. Así ponemos orden sin construir de más.",
};

/* Íconos de trazo (24×24) para cada regla; se dibujan dentro de un círculo. */
const ICONOS = {
  equipo: (
    <>
      <circle cx="9" cy="8" r="3.2" />
      <path d="M3.5 19c.6-3.2 2.8-5 5.5-5s4.9 1.8 5.5 5" />
      <path d="M15.5 5.2a3 3 0 0 1 0 5.6M17.5 14.3c1.7.6 2.8 2.2 3.1 4.7" />
    </>
  ),
  modulos: (
    <>
      <rect x="3.5" y="3.5" width="7" height="7" rx="1.8" />
      <rect x="13.5" y="3.5" width="7" height="7" rx="1.8" />
      <rect x="3.5" y="13.5" width="7" height="7" rx="1.8" />
      <path d="M17 14v6M14 17h6" />
    </>
  ),
  alcance: (
    <>
      <path d="M14 3.5H7.5a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h9a2 2 0 0 0 2-2V8z" />
      <path d="M14 3.5V8h4.5M9 13l2 2 4-4" />
    </>
  ),
  prototipo: (
    <>
      <rect x="3" y="4" width="18" height="13" rx="2" />
      <path d="M3 8h18M8 21h8M12 17v4" />
      <path d="M7.5 12h4M7.5 14h2.5" />
    </>
  ),
  acompanamiento: (
    <>
      <path d="M2.5 9 12 4.5 21.5 9 12 13.5z" />
      <path d="M6.5 11v4.2c0 1.6 2.5 3.3 5.5 3.3s5.5-1.7 5.5-3.3V11M21.5 9v5" />
    </>
  ),
  soporte: (
    <>
      <path d="M4 13v-1a8 8 0 0 1 16 0v1" />
      <rect x="3" y="13" width="4" height="6" rx="1.6" />
      <rect x="17" y="13" width="4" height="6" rx="1.6" />
      <path d="M19 19c0 1.4-1.6 2-4 2h-2" />
    </>
  ),
};

const REGLAS: { t: string; d: string; icono: keyof typeof ICONOS }[] = [
  { t: "Levantamos con quien opera", d: "No solo con el dueño: con mostrador, almacén y ruta. Ahí está el proceso real.", icono: "equipo" },
  { t: "Construimos por módulos", d: "Primero el que más duele. Cada módulo entra a producción cuando funciona, no al final.", icono: "modulos" },
  { t: "Lo que no está en el alcance, se cotiza", d: "Sin sorpresas: errores se corrigen, cambios se cotizan y se agendan.", icono: "alcance" },
  { t: "Prototipo antes de programar", d: "Tu equipo ve las pantallas y las corrige antes de que cuesten.", icono: "prototipo" },
  { t: "Capacitación y acompañamiento", d: "Arrancamos contigo y nos quedamos las primeras semanas.", icono: "acompanamiento" },
  { t: "Un solo canal de soporte", d: "Folios, horario y tiempos de respuesta por escrito. Nada de celulares personales.", icono: "soporte" },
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
      <ProcesoColumna />
      {/* ---- Reglas de la casa ---- */}
      <section className="border-t border-white/[0.06] py-20 sm:py-24 lg:py-28">
        <Container>
          <SectionHeader
            align="center"
            className="mx-auto"
            title="Reglas de la casa"
            description="Lo que cumplimos en cada proyecto, sin importar el tamaño. Así evitamos sorpresas de los dos lados."
          />
          <ul className="mt-12 grid gap-4 md:grid-cols-2 lg:mt-14 lg:grid-cols-3 lg:gap-5">
            {REGLAS.map((r) => (
              <li key={r.t} className="rounded-[24px] border border-white/[0.08] bg-[#121211] p-6 sm:p-7">
                <span className="grid size-12 place-items-center rounded-full bg-accent/12 text-accent ring-1 ring-accent/25">
                  <svg
                    viewBox="0 0 24 24"
                    className="size-[22px]"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden
                  >
                    {ICONOS[r.icono]}
                  </svg>
                </span>
                <p className="mt-5 text-lg font-medium">{r.t}</p>
                <p className="mt-2 text-[15px] leading-relaxed text-white/55">{r.d}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* ---- Preguntas frecuentes ---- */}
      <section className="border-t border-white/[0.06] py-20 sm:py-24 lg:py-28">
        <Container>
          <Faq
            items={FAQ}
            description="Lo que más nos preguntan antes de la primera cita. Si tu duda no está aquí, escríbenos."
            footer={
              <>
                ¿No está tu pregunta?{" "}
                <a href={whatsappHref} className="font-medium text-white underline decoration-white/30 underline-offset-4 hover:decoration-white">
                  Escríbenos por WhatsApp
                </a>{" "}
                o{" "}
                <Link href="/diagnostico" className="font-medium text-white underline decoration-white/30 underline-offset-4 hover:decoration-white">
                  agenda tu diagnóstico
                </Link>
                .
              </>
            }
          />
        </Container>
      </section>
      <Cierre />
    </main>
  );
}
