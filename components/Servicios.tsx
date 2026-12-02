import SectionHeader from "./SectionHeader";
import CardStack from "./CardStack";
import SoporteRing from "./SoporteRing";
import { ArrowIcon, Card, CheckIcon, Container } from "./ui";
import { site } from "@/lib/site";

/* "Qué hacemos": 4 tarjetas numeradas, cada una con lo que incluye. */

const SERVICIOS = [
  {
    n: "01",
    title: "Sistemas a la medida",
    video: "/sistemas-a-la-medida.mp4",
    desc: "El sistema que tu operación necesita, no el que viene en caja. Inventario, ventas, cotizaciones, pedidos y reportes hablando entre sí.",
    incluye: [
      "Levantamiento con tu equipo, no solo contigo",
      "Módulos conectados: inventario, ventas, cotizaciones, reportes",
      "Usuarios, permisos y bitácora de quién hizo qué",
      "Capacitación y acompañamiento al arrancar",
    ],
    icon: (
      <path d="M4 6h16M4 12h16M4 18h10" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    ),
  },
  {
    n: "02",
    title: "Apps móviles",
    video: "/apps-moviles.mp4",
    desc: "Para quien trabaja lejos del escritorio: vendedores, choferes, almacén. La misma información, en el celular, sin dobles capturas.",
    incluye: [
      "iOS y Android",
      "Funciona sin señal y sincroniza después",
      "Conectada a tu sistema, no una isla",
      "Publicación en las tiendas",
    ],
    icon: (
      <>
        <rect x="7" y="3" width="10" height="18" rx="2" fill="none" stroke="currentColor" strokeWidth="1.8" />
        <path d="M11 17h2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      </>
    ),
  },
  {
    n: "03",
    title: "Sitios web",
    video: "/sitios-web.mp4",
    desc: "Tu negocio explicado con claridad y conectado a tus sistemas: catálogo, cotizador o formularios que sí llegan a alguien.",
    incluye: [
      "Diseño a la medida de tu marca",
      "Catálogo, cotizador o agenda integrados",
      "Formularios que caen en tu sistema, no en un correo perdido",
      "Medición desde el día uno",
    ],
    icon: (
      <>
        <rect x="3" y="5" width="18" height="14" rx="2" fill="none" stroke="currentColor" strokeWidth="1.8" />
        <path d="M3 9h18" stroke="currentColor" strokeWidth="1.8" />
      </>
    ),
  },
  {
    n: "04",
    title: "Soporte",
    desc: "Para que lo que construimos siga funcionando mientras tu negocio cambia. Un solo canal y un vocabulario claro.",
    incluye: [
      "Canal único de atención (nada de celulares personales)",
      "Errores: se corrigen. Cambios: se cotizan.",
      "Bolsa de horas para mejoras continuas",
      "Horario y tiempos de respuesta por escrito",
    ],
    icon: (
      <>
        <circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" strokeWidth="1.8" />
        <path d="M12 8v4l2.5 2.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      </>
    ),
  },
];

export default function Servicios() {
  return (
    <section id="servicios" className="relative scroll-mt-24 border-t border-white/[0.06] py-20 sm:py-24 lg:py-32">
      <Container className="relative z-10">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeader
            number="04"
            eyebrow="Qué hacemos"
            title="Cuatro formas de poner orden."
            description="Todas parten del mismo lugar: entender cómo opera tu negocio hoy. Después construimos solo lo que hace falta."
          />
          <a href="/servicios" className="inline-flex items-center gap-1.5 text-sm font-medium text-white/70 transition-colors hover:text-white">
            Todos los servicios, incluida IA
            <ArrowIcon className="size-4" />
          </a>
        </div>

        <CardStack
          className="mt-12 lg:mt-14"
          items={SERVICIOS.map((s) => {
            const hasVideo = "video" in s && Boolean(s.video);
            const hasMedia = hasVideo || s.n === "04";
            return {
              key: s.n,
              node: (
                <Card
                  className={`group flex h-full flex-col px-6 pb-6 sm:px-8 sm:pb-8 ${
                    hasMedia ? "pt-3 sm:pt-4" : "pt-6 sm:pt-8"
                  }`}
                >
                  {hasVideo && s.video ? (
                    <video
                      className="aspect-video w-full rounded-xl object-cover ring-1 ring-white/10"
                      src={s.video}
                      autoPlay
                      loop
                      muted
                      playsInline
                      aria-hidden
                    />
                  ) : null}
                  {s.n === "04" ? <SoporteRing /> : null}
                  <h3 className="font-display mt-6 text-2xl font-medium tracking-[-0.025em] sm:text-[1.7rem]">
                    {s.title}
                  </h3>
                  <p className="mt-3 leading-relaxed text-white/55">{s.desc}</p>

                  <p className="mt-6 text-xs text-white/40">incluye</p>
                  <ul className="mt-3 flex flex-col gap-2.5">
                    {s.incluye.map((it) => (
                      <li key={it} className="flex items-start gap-2.5 text-[15px] text-white/75">
                        <CheckIcon className="mt-1 size-4 shrink-0 text-accent" />
                        {it}
                      </li>
                    ))}
                  </ul>

                  <a
                    href={site.agendaUrl}
                    className="mt-7 inline-flex items-center gap-1.5 text-sm font-medium text-white/70 transition-colors hover:text-white"
                  >
                    Cuéntanos tu caso
                    <ArrowIcon className="size-4 transition-transform group-hover:translate-x-0.5" />
                  </a>
                </Card>
              ),
            };
          })}
        />
      </Container>
    </section>
  );
}
