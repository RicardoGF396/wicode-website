import type { ReactNode } from "react";
import { Container } from "./ui";

/* Cabecera de página interior: número editorial en mono, etiqueta, titular
   grande y bajada. Opcional: algo a la derecha (prompt, CTA). */
export default function PageHeader({
  number,
  eyebrow,
  title,
  description,
  aside,
  children,
}: {
  number?: string;
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  aside?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <Container className="pt-10 pb-12 sm:pt-14 sm:pb-16">
      <div className="grid gap-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:items-end">
        <div>
          {/* {(number || eyebrow) && (
            <p className="flex items-center gap-3 text-[15px] font-medium text-white/45">
              {number && <span className="font-mono text-xs tracking-[0.18em] text-accent">{number}</span>}
              {eyebrow}
            </p>
          )} */}
          <h1 className="font-display mt-4 max-w-[18ch] text-[clamp(2.4rem,5.6vw,4.4rem)] leading-[1.02] font-medium tracking-[-0.04em] text-balance">
            {title}
          </h1>
          {description && (
            <p className="mt-5 max-w-[38rem] text-[clamp(1rem,1.3vw,1.125rem)] leading-relaxed text-white/55 text-balance">
              {description}
            </p>
          )}
          {children}
        </div>
        {aside && <div className="lg:justify-self-end">{aside}</div>}
      </div>
    </Container>
  );
}
