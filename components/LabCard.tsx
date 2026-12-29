import Link from "next/link";
import Avatar from "./Avatar";
import { LabCoverFor } from "./LabCovers";
import { fechaLarga, getAutor, type Articulo } from "@/lib/lab";

/* Tarjeta de artículo del Lab.
   - normal: imagen arriba (16:10) con la fecha en la esquina; debajo la
     categoría, el título, un extracto y el autor al pie.
   - destacado: imagen a la izquierda y texto a la derecha (en escritorio).
   La imagen sale de `a.imagen`; mientras no haya foto se usa la ilustración. */

function Portada({ a, destacado }: { a: Articulo; destacado: boolean }) {
  return (
    <div className={`relative overflow-hidden bg-[#121211] ${destacado ? "aspect-[16/10] lg:aspect-auto lg:h-full lg:min-h-[400px]" : "aspect-[16/10]"}`}>
      {a.imagen ? (
        // eslint-disable-next-line @next/next/no-img-element -- portadas estáticas en /public/lab
        <img
          src={a.imagen}
          alt={`Portada: ${a.titulo}`}
          loading={destacado ? "eager" : "lazy"}
          decoding="async"
          className="absolute inset-0 size-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
      ) : (
        <div className="absolute inset-0 transition-transform duration-500 group-hover:scale-[1.03] [&>div]:size-full [&>div]:aspect-auto [&>div]:rounded-none [&>div]:border-0">
          <LabCoverFor cover={a.cover} />
        </div>
      )}
      <span className="absolute right-0 bottom-0 bg-[#0c0c0d] px-3.5 py-2 text-[13px] font-medium text-white sm:right-4 sm:bottom-4 sm:rounded-lg">
        {fechaLarga(a.fecha)}
      </span>
    </div>
  );
}

export function Categoria({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex h-7 items-center rounded-md bg-accent px-2.5 text-[13px] font-medium text-[#0c0c0d]">
      {children}
    </span>
  );
}

export default function LabCard({ a, destacado = false }: { a: Articulo; destacado?: boolean }) {
  const autor = getAutor(a.autor);
  return (
    <article className="group h-full">
      <Link
        href={`/lab/${a.slug}`}
        className={`grid h-full overflow-hidden rounded-[22px] border border-white/[0.09] bg-[#0e0e0d] transition-colors hover:border-white/[0.2] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent ${
          destacado ? "lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]" : "grid-rows-[auto_1fr]"
        }`}
      >
        <Portada a={a} destacado={destacado} />
        <div className={`flex flex-col ${destacado ? "p-6 sm:p-8 lg:p-10" : "p-6"}`}>
          <div>
            <Categoria>{a.categoria}</Categoria>
          </div>
          <h3
            className={`font-display mt-4 font-medium text-balance text-white ${
              destacado
                ? "text-[clamp(1.7rem,3vw,2.5rem)] leading-[1.08] tracking-[-0.03em]"
                : "text-[1.3rem] leading-[1.2] tracking-[-0.02em]"
            }`}
          >
            {a.titulo}
          </h3>
          <p
            className={`mt-3 leading-relaxed text-pretty text-white/55 ${
              destacado ? "line-clamp-3 text-base sm:text-[17px]" : "line-clamp-3 text-[15px]"
            }`}
          >
            {a.bajada}
          </p>
          {autor && (
            <div className="mt-auto flex items-center gap-3 pt-7">
              <span className="shrink-0 [&>div]:size-9 [&>div]:rounded-full [&>div]:text-[11px] [&>img]:size-9 [&>img]:rounded-full">
                <Avatar iniciales={autor.iniciales} foto={autor.foto} nombre={autor.nombre} />
              </span>
              <span className="text-sm text-white/80">{autor.nombre}</span>
            </div>
          )}
        </div>
      </Link>
    </article>
  );
}
