import TopBar from "@/components/TopBar";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Clients from "@/components/Clients";
import Calculadora from "@/components/Calculadora";
import Problema from "@/components/Problema";
import Servicios from "@/components/Servicios";
import Proceso from "@/components/Proceso";
import Casos from "@/components/Casos";
import Opiniones from "@/components/Opiniones";
import Blog from "@/components/Blog";
import Membresia from "@/components/Membresia";
import Cierre from "@/components/Cierre";

export default function Home() {
  return (
    <main className="relative min-h-screen">
      <TopBar />
      <Navbar />
      <Hero />
      <Clients />
      <Calculadora />
      <Problema />
      <Servicios />
      <Proceso />
      <Casos />
      <Opiniones />
      <Blog />
      <Membresia />
      <Cierre />
    </main>
  );
}
