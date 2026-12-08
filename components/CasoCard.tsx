import CasoCover from "./CasoCover";
import { ArrowIcon, Tag } from "./ui";
import type { Caso } from "@/lib/casos";

/* Tarjeta de caso para listados (home y /casos). */
export default function CasoCard({ caso, large = false }: { caso: Caso; large?: boolean }) {
  return (
    <a
      href={`/casos/${caso.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-[24px] border border-white/[0.08] bg-[#121211] transition-colors hover:border-white/[0.16] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
    >
      <div className="overflow-hidden border-b border-white/[0.06] bg-[#0e0e0d]">
        {caso.imagen ? (
          // eslint-disable-next-line @next/next/no-img-element -- portadas estáticas en /public/casos
          <img
            src={caso.imagen}
            alt={caso.cliente}
            loading="lazy"
            decoding="async"
            className="block aspect-[1120/659] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
        ) : (
          <CasoCover caso={caso} compact={!large} />
        )}
      </div>
      <div className={`flex flex-1 flex-col ${large ? "p-6 sm:p-7" : "p-5"}`}>
        <div className="flex flex-wrap items-center gap-2">
          <Tag>{caso.tipo}</Tag>
          <span className="font-mono text-[11px] text-white/35">{caso.sector}</span>
        </div>
        <h3 className={`font-display mt-3 font-medium tracking-[-0.02em] ${large ? "text-2xl sm:text-[1.7rem]" : "text-xl"}`}>
          {caso.cliente}
        </h3>
        <p className="mt-2 text-[15px] leading-relaxed text-white/55">{caso.resumen}</p>
        <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-medium text-white/70 transition-colors group-hover:text-white">
          Ver el caso
          <ArrowIcon className="size-4 transition-transform group-hover:translate-x-0.5" />
        </span>
      </div>
    </a>
  );
}
