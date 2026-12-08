import Link from "next/link";
import CasoCover from "./CasoCover";
import type { Caso } from "@/lib/casos";

/* Tarjeta de la cuadrícula de /casos: la imagen es la protagonista y debajo
   solo va el nombre del proyecto. Todas miden igual: la imagen ocupa un marco
   16:9 (recortada con object-cover); sin imagen, se muestra la portada
   generada (CasoCover). */
export default function CasoTile({ caso }: { caso: Caso }) {
  return (
    <Link
      href={`/casos/${caso.slug}`}
      className="group block rounded-[16px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
    >
      <div className="relative aspect-[1120/659] overflow-hidden rounded-[16px] bg-[#0e0e0d] ring-1 ring-white/[0.08] transition-shadow duration-300 group-hover:ring-white/[0.2]">
        {caso.imagen ? (
          // eslint-disable-next-line @next/next/no-img-element -- capturas estáticas en /public/casos
          <img
            src={caso.imagen}
            alt={caso.cliente}
            loading="lazy"
            decoding="async"
            className="absolute inset-0 size-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="absolute inset-0 grid place-items-center bg-[radial-gradient(rgba(255,255,255,0.06)_1px,transparent_1px)] [background-size:24px_24px]">
            <div className="w-full transition-transform duration-500 group-hover:scale-[1.03]">
              <CasoCover caso={caso} compact />
            </div>
          </div>
        )}
      </div>
      <h3 className="mt-2.5 px-1 text-base font-medium text-white/80 transition-colors group-hover:text-white">
        {caso.cliente}
      </h3>
    </Link>
  );
}
