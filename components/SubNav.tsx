import WicodeLogo from "./WicodeLogo";
import { site } from "@/lib/site";

/* Barra reducida para páginas interiores (gracias, legales, centro de
   atención): logo, volver y un solo CTA. */
export default function SubNav({ cta = true }: { cta?: boolean }) {
  return (
    <header className="sticky top-0 z-40 border-b border-white/[0.06] bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 w-full max-w-[1240px] items-center justify-between px-5 lg:px-10">
        <a href="/" aria-label="wicode, inicio" className="inline-flex items-center">
          <WicodeLogo className="h-[18px] w-auto" />
        </a>
        <div className="flex items-center gap-2">
          <a href="/" className="hidden h-10 items-center rounded-full px-3.5 text-sm text-white/70 hover:text-white sm:flex">
            Volver al inicio
          </a>
          {cta && (
            <a
              href={site.agendaUrl}
              className="flex h-10 items-center rounded-full bg-white px-4.5 text-sm leading-none font-medium text-[#0c0c0d] transition-colors hover:bg-white/85"
            >
              Haz tu diagnóstico
            </a>
          )}
        </div>
      </div>
    </header>
  );
}
