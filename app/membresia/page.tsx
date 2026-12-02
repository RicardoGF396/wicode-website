import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Membresia from "@/components/Membresia";
import Cierre from "@/components/Cierre";

export const metadata: Metadata = {
  title: "Membresía wicode — lista de espera",
  description: "La membresía wicode abre en la fase 2. Apúntate a la lista de espera y entérate primero.",
  robots: { index: false, follow: true },
};

/* Fuera de la home mientras sea "próximamente" (auditoría). */
export default function MembresiaPage() {
  return (
    <main className="min-h-svh">
      <Navbar />
      <Membresia />
      <Cierre />
    </main>
  );
}
