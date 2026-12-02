import type { Metadata } from "next";
import Diagnostico from "@/components/Diagnostico";

export const metadata: Metadata = {
  title: "Diagnóstico wicode — tu Mapa de orden en 2 minutos",
  description:
    "Cuéntanos cómo opera tu negocio hoy y recibe tu Mapa de orden: los módulos que te faltan, conectados en un solo sistema. Sin costo.",
  robots: { index: true, follow: true },
};

export default function DiagnosticoPage() {
  return <Diagnostico />;
}
