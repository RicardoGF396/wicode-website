import Reveal from "./Reveal";
import WicodeLogo from "./WicodeLogo";
import Year from "./Year";
import AgendaCTA from "./AgendaCTA";
import { Container } from "./ui";
import { site } from "@/lib/site";

/* Cierre: bloque grande de contacto + "Let's do it better" + logo a todo lo
   ancho + pie con legales y redes. */

const NAV = [
  { label: "Calculadora", href: "/calculadora" },
  { label: "Servicios", href: "/servicios" },
  { label: "Cómo trabajamos", href: "/como-trabajamos" },
  { label: "Casos", href: "/casos" },
  { label: "Nosotros", href: "/nosotros" },
  { label: "The wicode Lab", href: "/lab" },
  { label: "Centro de atención", href: "/centro-de-atencion" },
  { label: "Membresía", href: "/membresia" },
  { label: "Glosario", href: "/glosario" },
];

export default function Cierre() {
  return (
    <footer className="relative border-t border-white/[0.06]">
      {/* ---- Contacto / agenda (CTA) ---- */}
      <AgendaCTA />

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
            {/* solo las redes que ya tienen enlace (lib/site.ts) */}
            {(
              [
                ["Instagram", site.social.instagram],
                ["Facebook", site.social.facebook],
                ["LinkedIn", site.social.linkedin],
              ] as const
            )
              .filter(([, href]) => href.startsWith("http"))
              .map(([label, href]) => (
                <a key={label} href={href} target="_blank" rel="noreferrer noopener" className="transition-colors hover:text-white">
                  {label}
                </a>
              ))}
          </div>
        </div>
        <div className="mt-4 flex flex-col gap-2 text-xs text-white/35 md:flex-row md:items-center md:justify-between">
          <p>
            © <Year /> wicode. Todos los derechos reservados.
          </p>
          <div className="flex gap-4">
            <a href="/aviso-de-privacidad" className="transition-colors hover:text-white/70">Aviso de privacidad</a>
            <a href="/terminos" className="transition-colors hover:text-white/70">Términos</a>
          </div>
        </div>
      </Container>
    </footer>
  );
}
