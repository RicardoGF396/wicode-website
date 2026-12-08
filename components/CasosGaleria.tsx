"use client";

import { useEffect, useState } from "react";
import CasoTile from "./CasoTile";
import { TIPOS_CASO, tiposDe, type Caso, type TipoCaso } from "@/lib/casos";

/* Índice de /casos: filtros centrados y una cuadrícula uniforme de tarjetas
   (1, 2 o 3 columnas). El filtro vive en ?tipo= para compartir el enlace. */

export default function CasosGaleria({ casos }: { casos: Caso[] }) {
  const [tipo, setTipo] = useState<TipoCaso | null>(null);

  useEffect(() => {
    const t = new URLSearchParams(window.location.search).get("tipo");
    // eslint-disable-next-line react-hooks/set-state-in-effect -- lectura única de la URL al montar
    if (TIPOS_CASO.some((x) => x.id === t)) setTipo(t as TipoCaso);
  }, []);

  function elegir(t: TipoCaso | null) {
    setTipo(t);
    const url = new URL(window.location.href);
    if (t) url.searchParams.set("tipo", t);
    else url.searchParams.delete("tipo");
    window.history.replaceState(null, "", url);
  }

  const cuenta = (t: TipoCaso) => casos.filter((c) => tiposDe(c).includes(t)).length;
  const visibles = tipo ? casos.filter((c) => tiposDe(c).includes(tipo)) : casos;

  const chip = (activo: boolean) =>
    `inline-flex h-10 items-center gap-2 rounded-full px-4 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
      activo
        ? "bg-white text-[#0c0c0d]"
        : "bg-white/[0.05] text-white/70 ring-1 ring-white/10 hover:bg-white/[0.09] hover:text-white"
    }`;

  return (
    <>
      <div role="group" aria-label="Filtrar casos por tipo" className="flex flex-wrap justify-center gap-2">
        <button type="button" aria-pressed={tipo === null} onClick={() => elegir(null)} className={chip(tipo === null)}>
          Todos
          <span className="text-xs opacity-55">{casos.length}</span>
        </button>
        {TIPOS_CASO.map((t) => (
          <button
            key={t.id}
            type="button"
            aria-pressed={tipo === t.id}
            onClick={() => elegir(t.id)}
            className={chip(tipo === t.id)}
          >
            {t.label}
            <span className="text-xs opacity-55">{cuenta(t.id)}</span>
          </button>
        ))}
      </div>

      <div aria-live="polite" className="mt-10 grid gap-x-3 gap-y-6 sm:mt-12 sm:grid-cols-2 lg:grid-cols-3">
        {visibles.map((c) => (
          <CasoTile key={c.slug} caso={c} />
        ))}
      </div>
    </>
  );
}
