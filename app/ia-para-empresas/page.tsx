import type { Metadata } from "next";
import Landing from "@/components/Landing";
import { getCaso } from "@/lib/casos";

export const metadata: Metadata = {
  title: "IA para empresas: automatiza lo repetitivo — wicode",
  description:
    "Chatbots en WhatsApp, lectura automática de facturas y pedidos, predicción de compras. IA aplicada a un proceso concreto de tu negocio.",
  robots: { index: false, follow: true },
};

export default function IALanding() {
  return (
    <Landing
      data={{
        path: "/ia-para-empresas",
        eyebrow: "IA para empresas",
        title: "IA aplicada a un proceso, no una demo.",
        description:
          "Empezamos por lo repetitivo que hoy hace una persona: capturar facturas, contestar pedidos, prever compras. Lo automatizamos conectado a tu sistema y lo medimos desde la primera semana.",
        prompt: ["› leyendo factura_0431.pdf…", "› proveedor, total, fecha → sistema", "✓ capturada sin teclear"],
        dolores: [
          { t: "Capturan facturas a mano", d: "Una persona teclea lo que ya viene escrito en el PDF." },
          { t: "WhatsApp sin atender", d: "Los pedidos llegan a las 9 de la noche y se contestan al otro día." },
          { t: "Compran de más o de menos", d: "El stock se decide por corazonada, no por historial." },
          { t: "Probaron IA y no sirvió", d: "Porque no estaba conectada a nada ni medía nada." },
        ],
        proceso: [
          { n: "CITA 1", t: "Diagnóstico", d: "Elegimos un proceso con volumen y datos. Uno, no diez." },
          { n: "CITA 2", t: "Propuesta", d: "Qué automatiza la IA, qué revisa una persona y cómo lo medimos." },
          { n: "CITA 3", t: "Alcance firmado", d: "Piloto acotado, con tus datos privados y resultados por escrito." },
        ],
        caso: getCaso("ijp")!,
        formTitle: "Cuéntanos el proceso",
        formCta: "Quiero mi diagnóstico",
      }}
    />
  );
}
