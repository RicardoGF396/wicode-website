import type { ReactNode } from "react";

/* Piezas pequeñas compartidas por las secciones (estilo Arclight, modo negro) */

export function Container({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`mx-auto w-full max-w-[1240px] px-5 lg:px-10 ${className}`}>
      {children}
    </div>
  );
}

export function Card({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`relative rounded-[24px] border border-white/[0.08] bg-[#121211] transition-[border-color,transform] duration-300 hover:border-white/[0.14] ${className}`}
    >
      {children}
    </div>
  );
}

/* Etiqueta monoespaciada tipo código: <tu_negocio> */
export function Tag({
  children,
  tone = "muted",
  className = "",
}: {
  children: ReactNode;
  tone?: "muted" | "accent";
  className?: string;
}) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs leading-none font-medium ring-1 ${
        tone === "accent"
          ? "bg-accent/10 text-accent ring-accent/25"
          : "bg-white/[0.05] text-white/60 ring-white/10"
      } ${className}`}
    >
      {children}
    </span>
  );
}

/* Marca contenido que espera datos reales (casos, reseñas, cifras…) */
export function Pending({ children = "por confirmar" }: { children?: ReactNode }) {
  return (
    <Tag tone="accent">{children}</Tag>
  );
}

/* Consentimiento en cada formulario (brief §11: aviso de privacidad y
   consentimiento donde pedimos datos). */
export function AvisoPrivacidad({ className = "" }: { className?: string }) {
  return (
    <p className={`text-xs text-white/40 ${className}`}>
      Al enviar aceptas el{" "}
      <a href="/aviso-de-privacidad" className="underline decoration-white/25 underline-offset-2 hover:text-white/70">
        Aviso de privacidad
      </a>
      .
    </p>
  );
}

export function ArrowIcon({ className = "size-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden>
      <path
        d="M5 12h14m-6-6 6 6-6 6"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function CheckIcon({ className = "size-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden>
      <path
        d="m5 12.5 4.5 4.5L19 7.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export const btnPrimary =
  "group inline-flex h-12 items-center justify-center gap-2 rounded-full bg-white px-6 text-[15px] leading-none font-medium text-[#0c0c0d] shadow-[0_10px_30px_-12px_rgb(0_0_0/0.6)] transition-[background-color,scale] duration-200 hover:bg-white/85 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

export const btnGhost =
  "inline-flex h-12 items-center justify-center gap-2 rounded-full border border-white/20 px-6 text-[15px] leading-none font-medium text-white/90 transition-colors duration-200 hover:border-white/40 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

export const field =
  "w-full rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-[15px] text-white placeholder:text-white/35 transition-colors focus:border-accent/60 focus:bg-white/[0.06] focus:outline-none";
