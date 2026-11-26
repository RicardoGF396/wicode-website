import type { ReactNode } from "react";
import SectionHeader from "./SectionHeader";
import ScrollStack, { ScrollStackItem } from "./ScrollStack";
import StockChart from "./StockChart";
import ChatCard from "./ChatCard";
import FolderExcel from "./FolderExcel";
import PushNotifications from "./PushNotifications";
import { CheckIcon, Container, Tag } from "./ui";

/* "El problema": escenas que el dueño reconoce, apiladas con scroll
   (ScrollStack). Cada tarjeta: texto a la izquierda, una mini-UI que
   ilustra la escena a la derecha. */

type Scene = {
  n: string;
  title: string;
  desc: string;
  bullets: string[];
  ui: ReactNode;
  /** la UI va pegada y recortada al borde inferior de la tarjeta */
  flush?: boolean;
};

/* ---- escenas ---- */
const SCENES: Scene[] = [
  {
    n: "01",
    title: "Tu sistema dice que sí hay stock… pero el almacén dice otra cosa.",
    desc: "Dos verdades para un mismo producto. La venta se cierra, el pedido entra y se cae en el último paso: no había qué surtir.",
    bullets: [
      "El inventario se actualiza a mano, cuando alguien se acuerda",
      "Ventas promete con el número de la pantalla, no el del anaquel",
      "El cliente se entera del faltante después de pagar",
    ],
    ui: <StockChart />,
  },
  {
    n: "02",
    title: "La cotización salió por WhatsApp. ¿Cuál fue la última versión?",
    desc: "Tres archivos, tres precios. El cliente aceptó una; facturación tomó otra. Nadie tiene la versión buena, pero todos tienen un PDF.",
    bullets: [
      "Cada vendedor cotiza en su propio archivo",
      "Los cambios de precio viven en el chat, no en un sistema",
      "El margen real se descubre al facturar",
    ],
    ui: <ChatCard />,
  },
  {
    n: "03",
    title: "Nadie sabe qué pedidos ya se entregaron. Solo el chofer. Y no contesta.",
    desc: "La información existe, pero vive en un celular. Cuando el cliente llama a preguntar, la respuesta es “déjame checar y te marco”.",
    bullets: [
      "El estatus de entrega se pregunta, no se consulta",
      "Cobranza no sabe qué ya se puede cobrar",
      "Un celular apagado detiene a toda la oficina",
    ],
    ui: <PushNotifications />,
  },
  {
    n: "04",
    title: "El Excel de ventas tiene tres versiones. Las tres dicen algo distinto.",
    desc: "Cada quien captura en el suyo. El cierre de mes se convierte en una investigación y el número final depende de quién lo abrió al último.",
    bullets: [
      "Tres personas, tres archivos, tres totales",
      "Las fórmulas se rompen y nadie se da cuenta",
      "Decides con el dato que alcanzó a llegar, no con el real",
    ],
    ui: <FolderExcel />,
  },
];

export default function Problema() {
  return (
    <section id="problema" className="relative scroll-mt-24 border-t border-white/[0.06] py-20 sm:py-24 lg:py-28">
      <Container>
        <SectionHeader
          eyebrow="El problema"
          align="center"
          className="mx-auto"
          title="¿Te suena alguna de estas?"
          description="No es falta de esfuerzo. Es que tu negocio creció más rápido que sus herramientas. Crecer sin ordenar es crecer el caos."
        />
      </Container>

      <div className="mx-auto mt-12 max-w-[1100px] lg:mt-16">
        <ScrollStack
          useWindowScroll
          smoothScroll={false}
          stackPosition="13%"
          itemDistance={110}
          itemStackDistance={18}
          baseScale={0.9}
          itemScale={0.035}
          dimAmount={0.28}
        >
          {SCENES.map((s) => (
            <ScrollStackItem
              key={s.n}
              itemClassName="overflow-hidden !p-0"
              style={{ background: "#121211", color: "#f6f5f2", height: "auto" }}
            >
              <div className="grid gap-8 p-7 sm:p-9 md:grid-cols-[minmax(0,1fr)_minmax(0,0.95fr)] md:gap-10 lg:p-11">
                {/* texto */}
                <div className="flex flex-col">
                  <Tag className="self-start">{s.n}</Tag>
                  <h3 className="font-display mt-5 text-[clamp(1.45rem,2.4vw,2.1rem)] leading-[1.15] font-medium tracking-[-0.03em] text-balance">
                    “{s.title}”
                  </h3>
                  <p className="mt-4 leading-relaxed text-white/55">{s.desc}</p>
                  <ul className="mt-6 flex flex-col gap-2.5">
                    {s.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2.5 text-[15px] text-white/75">
                        <CheckIcon className="mt-1 size-4 shrink-0 text-accent" />
                        {b}
                      </li>
                    ))}
                  </ul>
                </div>
                {/* mini-UI */}
                <div
                  className={
                    s.flush
                      ? "-mb-7 flex items-end sm:-mb-9 lg:-mb-11"
                      : "flex items-center"
                  }
                >
                  <div className="w-full">{s.ui}</div>
                </div>
              </div>
            </ScrollStackItem>
          ))}
        </ScrollStack>
      </div>
    </section>
  );
}
