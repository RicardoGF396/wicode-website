import WicodeLogo from "./WicodeLogo";
import { site } from "@/lib/site";

const LINKS = [
  { label: "Servicios", href: "#servicios" },
  { label: "Casos", href: "#casos" },
  { label: "Cómo trabajamos", href: "#como" },
  { label: "The wicode Lab", href: "#lab" },
];

export default function Navbar() {
  return (
    <header className="pointer-events-none sticky top-0 z-50 flex justify-center px-3 pt-4 sm:pt-5 lg:pt-6">
      <div className="animate-appear pointer-events-auto w-full max-w-[420px] rounded-[26px] bg-nav text-white shadow-[0_10px_30px_-12px_rgb(0_0_0/0.45)] ring-1 ring-white/[0.07] [--appear-y:-14px] md:w-auto md:max-w-none">
        <nav
          aria-label="Principal"
          className="flex h-13 items-center pr-1.5 pl-4 md:pl-5"
        >
          {/* Logo */}
          <a
            href="#top"
            aria-label="wicode, inicio"
            className="inline-flex items-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
          >
            <WicodeLogo className="h-[18px] w-auto" />
          </a>

          {/* Links */}
          <ul className="ml-6 hidden h-9 items-center gap-1 md:flex lg:ml-8">
            {LINKS.map((l) => (
              <li key={l.label}>
                <a
                  href={l.href}
                  className="flex h-9 items-center rounded-full px-3.5 text-sm leading-none whitespace-nowrap text-white/70 transition-colors duration-200 hover:bg-white/[0.07] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>

          {/* Acciones */}
          <div className="ml-auto flex items-center gap-1 pl-3 md:pl-6">
            <a
              href="#calc"
              className="hidden h-10 items-center rounded-full px-3.5 text-sm leading-none font-medium text-white/80 transition-colors duration-200 hover:text-white sm:flex"
            >
              Calculadora
            </a>
            <a
              href={site.agendaUrl}
              className="flex h-10 items-center rounded-full bg-white px-4.5 text-sm leading-none font-medium whitespace-nowrap text-[#0c0c0d] transition-[background-color,scale] duration-200 hover:bg-white/85 active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              Agenda tu cita
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}
