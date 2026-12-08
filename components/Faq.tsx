import type { ReactNode } from "react";
import SectionHeader from "./SectionHeader";

/* Preguntas frecuentes: titular grande y centrado con bajada, y acordeón de
   tarjetas. La primera pregunta abre por default. Sin JavaScript (<details>). */
export default function Faq({
  items,
  title = "Preguntas frecuentes",
  description,
  footer,
}: {
  items: { q: string; a: ReactNode }[];
  title?: string;
  description?: ReactNode;
  /** Línea debajo del acordeón (p. ej. "¿No está tu pregunta? …"). */
  footer?: ReactNode;
}) {
  return (
    <>
      <SectionHeader title={title} description={description} />
      <div className="mx-auto mt-12 flex max-w-[820px] flex-col gap-3 lg:mt-14">
        {items.map((f, i) => (
          <details
            key={f.q}
            open={i === 0}
            className="group rounded-[22px] border border-white/[0.08] bg-[#121211] transition-colors open:border-white/[0.14] open:bg-[#161615]"
          >
            <summary className="flex cursor-pointer list-none items-center justify-between gap-5 px-5 py-5 text-[17px] font-medium sm:px-7 sm:py-6 sm:text-lg [&::-webkit-details-marker]:hidden">
              {f.q}
              <span className="grid size-9 shrink-0 place-items-center rounded-full bg-white/[0.06] text-white/70 transition-[rotate,background-color,color] duration-300 group-open:rotate-45 group-open:bg-accent group-open:text-[#0c0c0d]">
                <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden>
                  <path d="M12 5v14M5 12h14" />
                </svg>
              </span>
            </summary>
            <div className="-mt-1 max-w-[62ch] px-5 pb-6 text-[15px] leading-relaxed text-white/60 sm:px-7 sm:text-base">
              {f.a}
            </div>
          </details>
        ))}
      </div>
      {footer && <p className="mt-8 text-center text-[15px] text-white/50">{footer}</p>}
    </>
  );
}
