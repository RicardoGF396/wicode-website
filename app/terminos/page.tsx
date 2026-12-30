import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Términos y condiciones — wicode",
  description: "Términos y condiciones de uso del sitio wicode.com.mx.",
};

export default function TerminosPage() {
  return (
    <LegalPage
      title="Términos y condiciones"
      updated="diciembre 2026"
      sections={[
        { h: "Uso del sitio", p: "Condiciones para navegar wicode.com.mx y usar la calculadora y el Diagnóstico." },
        { h: "Diagnóstico y Mapa de orden", p: "El mapa es una orientación inicial, no una propuesta ni una cotización. Precios y plazos se definen en el alcance firmado." },
        { h: "Cita 1", p: "La primera llamada es sin costo y sin compromiso." },
        { h: "Propiedad intelectual", p: "Marcas, textos, imágenes y código del sitio." },
        { h: "Limitación de responsabilidad", p: "Alcance de la información publicada en el sitio y en el Lab." },
        { h: "Legislación aplicable", p: "Leyes y tribunales competentes." },
      ]}
    />
  );
}
