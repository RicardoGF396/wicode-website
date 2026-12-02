import type { Metadata } from "next";
import Landing from "@/components/Landing";
import { getCaso } from "@/lib/casos";

export const metadata: Metadata = {
  title: "Software a la medida para tu operación — wicode",
  description:
    "Inventario, pedidos, cotizaciones y cobranza en un solo sistema, hecho para cómo trabaja tu negocio. Diagnóstico sin costo.",
  robots: { index: false, follow: true },
};

export default function SoftwareLanding() {
  return (
    <Landing
      data={{
        path: "/software-a-la-medida",
        eyebrow: "Software a la medida",
        title: "Tu operación ya no cabe en Excel y WhatsApp.",
        description:
          "Construimos el sistema que tu negocio necesita: inventario, pedidos, cotizaciones, cobranza y reportes hablando entre sí. Sin módulos que no usas.",
        prompt: ["› 3 versiones del mismo Excel", "› pedidos perdidos en el chat", "✓ un solo sistema, un solo dato"],
        dolores: [
          { t: "Nadie sabe qué hay en el almacén", d: "El inventario vive en tres hojas y ninguna coincide." },
          { t: "Los pedidos se capturan dos veces", d: "Llegan por WhatsApp, se pasan a Excel, se vuelven a teclear." },
          { t: "Cerrar el mes toma días", d: "Los reportes se arman a mano, y siempre falta algo." },
          { t: "El sistema que compraron no se adapta", d: "Terminaron trabajando para el sistema, no al revés." },
        ],
        proceso: [
          { n: "CITA 1", t: "Diagnóstico", d: "30 minutos. Entendemos cómo operan hoy y te decimos por dónde empezar." },
          { n: "CITA 2", t: "Propuesta", d: "Un mapa de módulos y el orden en que conviene construirlos." },
          { n: "CITA 3", t: "Alcance firmado", d: "Qué entra y qué no, por escrito. Después, prototipo con tu equipo." },
        ],
        caso: getCaso("yumen")!,
        formTitle: "Empieza con tu diagnóstico",
        formCta: "Quiero mi diagnóstico",
      }}
    />
  );
}
