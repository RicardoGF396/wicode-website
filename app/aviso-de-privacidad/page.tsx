import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Aviso de privacidad — wicode",
  description: "Cómo trata wicode (Desarrolladora JHJ, S.A.P.I. de C.V.) los datos que nos compartes en el sitio.",
};

export default function AvisoPage() {
  return (
    <LegalPage
      title="Aviso de privacidad"
      updated="diciembre 2026"
      sections={[
        { h: "Responsable", p: "Quién recaba y resguarda tus datos personales y cómo contactarlo." },
        { h: "Datos que recabamos", p: "Nombre, empresa, correo, teléfono y las respuestas que das en el Diagnóstico y los formularios del sitio." },
        { h: "Para qué los usamos", p: "Mandarte tu Mapa de orden, agendar la cita 1, dar seguimiento a tu solicitud y medir el desempeño del sitio y la pauta." },
        { h: "Cookies y medición", p: "Qué herramientas de medición usamos (Google, Meta, LinkedIn), con qué consentimiento y cómo retirarlo." },
        { h: "Con quién los compartimos", p: "Proveedores que nos ayudan a operar el sitio y el envío de correos; nunca se venden." },
        { h: "Tus derechos ARCO", p: "Cómo acceder, rectificar, cancelar u oponerte al uso de tus datos, y en cuánto tiempo respondemos." },
        { h: "Cambios a este aviso", p: "Dónde publicamos las actualizaciones." },
      ]}
    />
  );
}
