import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import CalculadoraConCorreo from "@/components/CalculadoraConCorreo";
import Cierre from "@/components/Cierre";

export const metadata: Metadata = {
  title: "Calculadora del costo del desorden — wicode",
  description:
    "Calcula cuánto le cuesta a tu negocio capturar dos veces, buscar datos y cerrar el mes a mano. Recibe el resultado por correo.",
};

export default function CalculadoraPage() {
  return (
    <main className="min-h-svh">
      <Navbar />
      <CalculadoraConCorreo />
      <Cierre />
    </main>
  );
}
