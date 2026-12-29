"use client";

import { usePathname } from "next/navigation";
import Wi from "./Wi";
import { ArrowIcon } from "./ui";
import { site, whatsappHref } from "@/lib/site";

/* Botonera flotante de todo el sitio.
   - Celular: una sola barra fija abajo con "Agenda tu cita" y WhatsApp
     (antes WhatsApp y wi se encendían juntos y tapaban el contenido). wi vive
     dentro del Diagnóstico, al que lleva "Agenda tu cita".
   - Escritorio: dos cápsulas abajo a la derecha, WhatsApp y wi.
   En /diagnostico no aparece: ahí wi ya está arriba y el humano se ofrece en
   la cabecera. */
export default function FloatingDock() {
  const pathname = usePathname();
  if (pathname?.startsWith("/diagnostico")) return null;
  const external = Boolean(site.whatsapp);
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-0 z-50 flex items-center gap-2 border-t border-white/[0.08] bg-background/90 px-3 py-3 backdrop-blur-md sm:inset-x-auto sm:right-6 sm:bottom-6 sm:flex-col sm:items-end sm:border-0 sm:bg-transparent sm:p-0 sm:backdrop-blur-none">
      <a
        href={site.agendaUrl}
        className="pointer-events-auto inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-full bg-white px-5 text-[15px] font-medium text-[#0c0c0d] transition-colors hover:bg-white/85 sm:hidden"
      >
        Agenda tu cita
        <ArrowIcon className="size-4" />
      </a>
      <a
        href={whatsappHref}
        target={external ? "_blank" : undefined}
        rel={external ? "noreferrer noopener" : undefined}
        aria-label="Escríbenos por WhatsApp"
        className="group pointer-events-auto inline-flex h-12 shrink-0 items-center gap-2.5 rounded-full bg-nav pr-4 pl-1.5 text-sm font-medium text-white shadow-[0_14px_40px_-14px_rgb(0_0_0/0.7)] ring-1 ring-white/10 transition-[transform,background-color] hover:-translate-y-0.5 hover:bg-[#2a2a28]"
      >
        <span className="grid size-9 place-items-center rounded-full bg-[#25D366] text-[#062b14]">
          <svg viewBox="0 0 24 24" className="size-5" fill="currentColor" aria-hidden>
            <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22c5.46 0 9.91-4.45 9.91-9.91S17.5 2 12.04 2Zm0 18.15c-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.22 8.22 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.25-8.24 4.54 0 8.24 3.7 8.24 8.24 0 4.55-3.7 8.24-8.24 8.24Zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.12-.16.25-.64.81-.78.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.02-.38.11-.5.11-.11.25-.29.37-.43.12-.14.16-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.22.25-.86.84-.86 2.05 0 1.21.88 2.38 1 2.55.12.16 1.74 2.65 4.2 3.72.59.25 1.05.41 1.41.52.59.19 1.13.16 1.56.1.47-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.14-1.18-.06-.1-.22-.16-.47-.28Z" />
          </svg>
        </span>
        WhatsApp
      </a>
      <Wi className="pointer-events-auto hidden sm:block" />
    </div>
  );
}
