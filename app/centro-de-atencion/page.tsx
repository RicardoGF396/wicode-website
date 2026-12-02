import type { Metadata } from "next";
import SubNav from "@/components/SubNav";
import SoporteForm from "@/components/SoporteForm";
import { ArrowIcon, Container, Pending, Tag, btnPrimary } from "@/components/ui";
import { site, whatsappHref } from "@/lib/site";

export const metadata: Metadata = {
  title: "Centro de atención — wicode",
  description:
    "Para clientes de wicode: reporta un error, pide un cambio o resuelve una duda. Un solo canal, tiempos de respuesta por escrito.",
};

/* Centro de atención v1: WhatsApp central, formulario que clasifica, horario
   (placeholder) y preguntas frecuentes. El portal de cliente es Fase 2. */

const FAQ = [
  {
    q: "¿Qué cubre el alcance firmado?",
    a: "Lo que quedó por escrito en la cita 3: módulos, pantallas y reglas acordadas. Lo que no está ahí es un cambio, y los cambios se cotizan antes de hacerse.",
  },
  {
    q: "¿Cuál es la diferencia entre un error y un cambio?",
    a: "Error: el sistema no hace lo que dice el alcance. Se corrige sin costo. Cambio: quieres que haga algo nuevo o distinto. Se cotiza, se aprueba y se agenda.",
  },
  {
    q: "¿Cómo funciona la bolsa de horas?",
    a: "Es un paquete de horas para mejoras continuas. Cada cambio pequeño se descuenta de ahí sin cotizar uno por uno; te reportamos el saldo cada mes.",
  },
  {
    q: "¿Qué pasa cuando reporto algo?",
    a: "Recibes un folio. Lo clasificamos, te confirmamos el tiempo de respuesta y te avisamos por el mismo canal cuando esté resuelto.",
  },
  {
    q: "¿Dónde veo el estado de mi proyecto?",
    a: "Hoy, con tu gestor de proyecto. El portal de cliente con el estado en línea está en la fase 2 del sitio.",
  },
];

export default function CentroAtencionPage() {
  const waText = encodeURIComponent("Hola, soy cliente de wicode y necesito ayuda con mi sistema.");
  return (
    <main className="min-h-svh">
      <SubNav cta={false} />
      <Container className="py-14 sm:py-20">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
          <div>
            <Tag tone="accent">Para clientes actuales</Tag>
            <h1 className="font-display mt-5 text-[clamp(2.2rem,4.8vw,3.8rem)] leading-[1.03] font-medium tracking-[-0.035em] text-balance">
              Centro de atención.
            </h1>
            <p className="mt-5 max-w-[32rem] text-lg leading-relaxed text-white/55">
              Un solo canal para que lo que construimos siga funcionando. Nada de celulares personales: aquí
              queda registrado y con tiempo de respuesta.
            </p>

            <a
              href={site.whatsapp ? `${whatsappHref}?text=${waText}` : whatsappHref}
              target={site.whatsapp ? "_blank" : undefined}
              rel={site.whatsapp ? "noreferrer noopener" : undefined}
              className="group mt-8 flex items-center gap-4 rounded-[24px] border border-white/[0.1] bg-[#121211] p-5 transition-colors hover:border-white/20"
            >
              <span className="grid size-12 shrink-0 place-items-center rounded-full bg-[#25D366]/15 text-[#25D366]">
                <svg viewBox="0 0 24 24" className="size-6" fill="currentColor" aria-hidden>
                  <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22c5.46 0 9.91-4.45 9.91-9.91S17.5 2 12.04 2Zm0 18.15c-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.22 8.22 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.25-8.24 4.54 0 8.24 3.7 8.24 8.24 0 4.55-3.7 8.24-8.24 8.24Z" />
                </svg>
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-sm text-white/45">WhatsApp de atención</span>
                <span className="block font-medium">{site.whatsappDisplay}</span>
              </span>
              <ArrowIcon className="size-4 text-white/30 transition-transform group-hover:translate-x-0.5" />
            </a>

            <div className="mt-6 rounded-[24px] border border-white/[0.08] bg-[#0e0e0d] p-5 font-mono text-[13px] leading-7 text-white/70">
              <p className="text-white/40">horario y tiempos de respuesta</p>
              <p>› lunes a viernes · 9:00 a 18:00 <Pending>por confirmar</Pending></p>
              <p>› error que detiene la operación · respuesta en 2 h</p>
              <p>› error sin paro · 1 día hábil</p>
              <p>› cambio · cotización en 3 días hábiles</p>
              <p>› duda · mismo día</p>
            </div>

            <p className="mt-6 text-sm text-white/45">
              ¿Aún no eres cliente?{" "}
              <a href={site.agendaUrl} className="text-white/80 underline decoration-white/25 hover:text-white">
                Haz tu diagnóstico
              </a>
              .
            </p>
          </div>

          <div>
            <div className="rounded-[28px] border border-white/[0.1] bg-[#100f0e] p-6 sm:p-8">
              <p className="font-medium">Envía tu solicitud</p>
              <p className="mt-1 text-sm text-white/50">Elige el tipo y cuéntanos. Recibes un folio al instante.</p>
              <div className="mt-6">
                <SoporteForm />
              </div>
            </div>

            <h2 className="font-display mt-12 text-2xl font-medium tracking-tight">Preguntas frecuentes</h2>
            <div className="mt-4 divide-y divide-white/[0.08] rounded-[24px] border border-white/[0.08] bg-[#121211]">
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
            <p className="mt-4 text-xs text-white/35">
              Portal de cliente con el estado de tu proyecto: fase 2 <Pending>próximamente</Pending>
            </p>
          </div>
        </div>
      </Container>
    </main>
  );
}
