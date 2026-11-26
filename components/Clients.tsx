"use client";

import LogoLoop, { type LogoItem } from "./LogoLoop";

/* Logos de clientes (monocromo #E8EDED, servidos desde /public/logos) */
const CLIENTS: { src: string; name: string }[] = [
  { src: "/logos/logo-stoever-group.svg", name: "Stoever Group" },
  { src: "/logos/logo-taw.svg", name: "TAW" },
  { src: "/logos/logo-aretina.svg", name: "Aretina" },
  { src: "/logos/logo-mas-marcos.svg", name: "Más Marcos" },
  { src: "/logos/logo-killer-diller.svg", name: "Killer Diller" },
  { src: "/logos/logo-beher.svg", name: "Beher" },
  { src: "/logos/logo-lion-sceller.svg", name: "Lion Sceller" },
  { src: "/logos/logo-ademeba-guanajuato.svg", name: "ADEMEBA Guanajuato" },
];

/* Cada logo encuadrado en una caja con alto y ancho máximos para equilibrar
   proporciones muy distintas (unos anchos, otros casi cuadrados). */
const LOGOS: LogoItem[] = CLIENTS.map(({ src, name }) => ({
  node: (
    <span className="inline-flex h-8 items-center justify-center">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={name}
        className="max-h-full w-auto max-w-[130px] object-contain sm:max-w-[150px]"
        draggable={false}
      />
    </span>
  ),
  title: name,
  ariaLabel: name,
}));

export default function Clients() {
  return (
    <section
      id="clientes"
      className="relative z-10 py-14 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-[1240px] px-5 lg:px-10">
        <div className="flex flex-col gap-9 lg:flex-row lg:items-center lg:gap-14">
          {/* Texto izquierdo */}
          <div className="lg:w-[260px] lg:shrink-0">
            <p className="font-display text-3xl leading-[1.05] font-medium tracking-[-0.03em] text-balance sm:text-[2.35rem]">
              <span className="text-accent">+100</span> clientes
            </p>
            <p className="mt-1.5 text-lg leading-snug text-white/55">
              confían en nosotros
            </p>
          </div>

          {/* Carrusel infinito con degradado a los lados */}
          <div className="relative min-w-0 flex-1">
            <LogoLoop
              logos={LOGOS}
              speed={55}
              direction="left"
              logoHeight={32}
              gap={36}
              pauseOnHover
              fadeOut
              fadeOutWidth={0.13}
              scaleOnHover
              muted={0.55}
              draggable={false}
              ariaLabel="Clientes que confían en wicode"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
