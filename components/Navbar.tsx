"use client";

import { useState } from "react";
import WicodeLogo from "./WicodeLogo";
import { ModoToggle } from "./ModoCaos";
import { site } from "@/lib/site";

const LINKS = [
  { label: "Servicios", href: "/servicios" },
  { label: "Casos", href: "/casos" },
  { label: "Cómo trabajamos", href: "/como-trabajamos" },
  { label: "Nosotros", href: "/nosotros" },
  { label: "The wicode Lab", href: "/lab" },
  { label: "Centro de atención", href: "/centro-de-atencion" },
];

/* Barra flotante. En pantallas grandes muestra los enlaces; en medianas y
   chicas, un botón "Menú" despliega la lista. El CTA siempre va a /diagnostico. */
export default function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="pointer-events-none sticky top-0 z-50 flex justify-center px-3 pt-4 sm:pt-5 lg:pt-6">
      {/* El contenedor guarda el alto de la barra (h-13); la tarjeta va encima
          en absoluto para que el menú móvil crezca sobre el contenido en vez
          de empujar el hero hacia abajo. */}
      <div className="relative h-13 w-full max-w-[420px] lg:w-auto lg:max-w-none">
      <div className="animate-appear pointer-events-auto absolute inset-x-0 top-0 rounded-[26px] bg-nav text-white shadow-[0_10px_30px_-12px_rgb(0_0_0/0.45)] ring-1 ring-white/[0.07] [--appear-y:-14px] lg:static">
        <nav aria-label="Principal" className="flex h-13 items-center pr-1.5 pl-4 lg:pl-5">
          <a
            href="/"
            aria-label="wicode, inicio"
            className="inline-flex items-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
          >
            <WicodeLogo className="h-[18px] w-auto" />
          </a>

          <ul className="ml-6 hidden h-9 items-center gap-0.5 lg:flex xl:ml-8 xl:gap-1">
            {LINKS.map((l) => (
              <li key={l.label}>
                <a
                  href={l.href}
                  className="flex h-9 items-center rounded-full px-3 text-sm leading-none whitespace-nowrap text-white/70 transition-colors duration-200 hover:bg-white/[0.07] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring xl:px-3.5"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="ml-auto flex items-center gap-1 pl-3 lg:pl-5">
            <ModoToggle className="mr-1.5 max-sm:hidden" />
            <a
              href="/calculadora"
              className="hidden h-10 items-center rounded-full px-3.5 text-sm leading-none font-medium text-white/80 transition-colors duration-200 hover:text-white xl:flex"
            >
              Calculadora
            </a>
            <a
              href={site.agendaUrl}
              className="flex h-10 items-center rounded-full bg-white px-4.5 text-sm leading-none font-medium whitespace-nowrap text-[#0c0c0d] transition-[background-color,scale] duration-200 hover:bg-white/85 active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              Agenda tu cita
            </a>
            <button
              type="button"
              aria-expanded={open}
              aria-controls="menu-movil"
              onClick={() => setOpen((v) => !v)}
              className="grid size-10 place-items-center rounded-full text-white/80 hover:bg-white/[0.07] hover:text-white lg:hidden"
              aria-label={open ? "Cerrar menú" : "Abrir menú"}
            >
              <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden>
                {open ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
              </svg>
            </button>
          </div>
        </nav>

        {open && (
          <ul id="menu-movil" className="swap-in flex flex-col gap-0.5 border-t border-white/[0.08] p-2 lg:hidden">
            {[...LINKS, { label: "Calculadora", href: "/calculadora" }].map((l) => (
              <li key={l.label}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="flex h-11 items-center rounded-2xl px-3.5 text-[15px] text-white/80 hover:bg-white/[0.07] hover:text-white"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        )}
      </div>
      </div>
    </header>
  );
}
