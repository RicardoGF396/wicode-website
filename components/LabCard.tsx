import { LabCoverFor } from "./LabCovers";
import { Tag } from "./ui";
import { fechaLarga, getAutor, minutosLectura, type Articulo } from "@/lib/lab";

export default function LabCard({ a, large = false }: { a: Articulo; large?: boolean }) {
  const autor = getAutor(a.autor);
  return (
    <article className="group h-full">
      <a href={`/lab/${a.slug}`} className="block h-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent">
        <LabCoverFor cover={a.cover} />
        <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-2">
          <Tag>{a.categoria}</Tag>
          <span className="text-xs text-white/40">{minutosLectura(a)} min de lectura</span>
          <span className="font-mono text-[11px] text-white/35">{fechaLarga(a.fecha)}</span>
        </div>
        <h3
          className={`font-display mt-3 font-medium tracking-[-0.02em] text-white/90 transition-colors group-hover:text-white ${
            large ? "max-w-[22ch] text-[clamp(1.6rem,3vw,2.4rem)] leading-[1.1]" : "max-w-[26ch] text-[1.2rem] leading-snug"
          }`}
        >
          {a.titulo}
        </h3>
        {large && <p className="mt-3 max-w-[48ch] leading-relaxed text-white/55">{a.bajada}</p>}
        <p className="mt-2 text-xs text-white/40">{autor?.nombre}</p>
      </a>
    </article>
  );
}
