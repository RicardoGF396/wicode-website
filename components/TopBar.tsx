import Link from "next/link";

/* Barra de anuncio con glow azul sangrando desde arriba (CSS puro) */
export default function TopBar() {
  return (
    <div className="relative z-50 w-full overflow-hidden border-b border-white/[0.06] bg-background/70 backdrop-blur">
      <Link href="/#calc">
        {/* Glows azules desenfocados que bañan la barra desde arriba */}
        <div aria-hidden className="pointer-events-none absolute inset-0">
          <div className="absolute -top-6 left-[12%] h-14 w-56 rounded-full bg-accent/80 blur-[40px]" />
          <div className="absolute -top-7 left-1/2 h-16 w-[28rem] -translate-x-1/2 rounded-full bg-[#4d7bff]/70 blur-[48px]" />
          <div className="absolute -top-6 right-[13%] h-14 w-56 rounded-full bg-[#76acff]/65 blur-[40px]" />
          <div className="absolute -top-8 left-[38%] h-12 w-40 rounded-full bg-[#9a7bff]/45 blur-[42px]" />
        </div>
        {/* Línea superior con destello */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/70 to-transparent"
        />

        <div className="relative mx-auto flex min-h-10 max-w-7xl flex-wrap items-center justify-center gap-x-2.5 gap-y-1 px-4 py-2 text-center text-[13px] leading-none sm:text-sm">
          <span className="text-white/65">
            <span className="mr-1.5">✨</span>
            Calcula cuánto te cuesta el{" "}
            <span className="font-medium text-white">desorden</span> de tu
            negocio
          </span>
        </div>
      </Link>
    </div>
  );
}
