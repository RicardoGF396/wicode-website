import Reveal from "./Reveal";
import WicodeLogo from "./WicodeLogo";
import Year from "./Year";
import { ContactForm } from "./forms";
import { Container, Tag } from "./ui";
import { site, whatsappHref } from "@/lib/site";

/* Cierre: bloque grande de contacto + "Let's do it better" + logo a todo lo
   ancho + pie con legales y redes. */

const NAV = [
  { label: "Calculadora", href: "#calc" },
  { label: "Servicios", href: "#servicios" },
  { label: "Cómo trabajamos", href: "#como" },
  { label: "Casos", href: "#casos" },
  { label: "The wicode Lab", href: "#lab" },
  { label: "Membresía", href: "#membresia" },
];

export default function Cierre() {
  return (
    <footer className="relative border-t border-white/[0.06]">
      {/* ---- Contacto / agenda ---- */}
      <section id="agenda" className="scroll-mt-24 py-20 sm:py-24 lg:py-32">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-16">
            <Reveal>
              <p className="text-[15px] font-medium text-white/45">Agenda tu cita 1</p>
              <h2 className="font-display mt-4 text-[clamp(2.4rem,5.5vw,4.5rem)] leading-[1.02] font-medium tracking-[-0.04em] text-balance">
                ¿Hablamos de tu caos?
              </h2>
              <p className="mt-5 max-w-[34rem] text-lg leading-relaxed text-white/55">
                Cuéntanos qué te quita el sueño. En una llamada te decimos por
                dónde empezar y qué no hace falta construir.
              </p>

              <div className="mt-8 flex flex-col gap-3">
                <a
                  href={whatsappHref}
                  target={site.whatsapp ? "_blank" : undefined}
                  rel={site.whatsapp ? "noreferrer noopener" : undefined}
                  className="group flex items-center justify-between rounded-2xl border border-white/[0.08] bg-[#121211] px-5 py-4 transition-colors hover:border-white/[0.16]"
                >
                  <div>
                    <p className="font-medium">WhatsApp Business</p>
                    <p className="text-sm text-white/45">
                      {site.whatsapp ? "Respondemos en horario de oficina" : "número por confirmar"}
                    </p>
                  </div>
                  <span className="grid size-9 place-items-center rounded-full bg-[#25D366] text-[#062b14]">
                    <svg viewBox="0 0 24 24" className="size-4" aria-hidden>
                      <path d="M5 12h14m-6-6 6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                </a>
                <div className="rounded-2xl border border-white/[0.08] bg-[#121211] px-5 py-4">
                  <p className="font-medium">Oficina</p>
                  <p className="text-sm text-white/45">{site.address}</p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={120}>
              <div className="rounded-[28px] border border-white/[0.1] bg-[#100f0e] p-6 sm:p-8">
                <div className="mb-6 flex items-center justify-between">
                  <p className="font-medium">Escríbenos</p>
                  <Tag>respuesta en 1 día hábil</Tag>
                </div>
                <ContactForm />
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* ---- Let's do it better + logo a todo lo ancho ---- */}
      <div className="border-t border-white/[0.06]">
        <Container className="pt-16 pb-6 sm:pt-20">
          <Reveal>
            <p className="font-display text-center text-[clamp(1.8rem,4vw,3.4rem)] leading-none font-medium tracking-[-0.04em] text-white/90">
              Let&apos;s do it better<span className="text-accent">.</span>
            </p>
          </Reveal>
          <Reveal delay={120} className="mt-10 sm:mt-14">
            <WicodeLogo className="h-auto w-full text-white" />
          </Reveal>
        </Container>
      </div>

      {/* ---- Pie ---- */}
      <Container className="pt-6 pb-10">
        <div className="flex flex-col gap-6 border-t border-white/[0.06] pt-6 text-sm md:flex-row md:items-center md:justify-between">
          <nav aria-label="Pie" className="flex flex-wrap gap-x-5 gap-y-2 text-white/55">
            {NAV.map((l) => (
              <a key={l.href} href={l.href} className="transition-colors hover:text-white">
                {l.label}
              </a>
            ))}
          </nav>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-white/55">
            <a href={site.social.instagram} className="transition-colors hover:text-white">Instagram</a>
            <a href={site.social.facebook} className="transition-colors hover:text-white">Facebook</a>
            <a href={site.social.linkedin} className="transition-colors hover:text-white">LinkedIn</a>
          </div>
        </div>
        <div className="mt-4 flex flex-col gap-2 text-xs text-white/35 md:flex-row md:items-center md:justify-between">
          <p>
            © <Year /> wicode. Todos los derechos reservados.
          </p>
          <div className="flex gap-4">
            <a href="#" className="transition-colors hover:text-white/70">Aviso de privacidad</a>
            <a href="#" className="transition-colors hover:text-white/70">Términos</a>
          </div>
        </div>
      </Container>
    </footer>
  );
}
