import TopBar from "@/components/TopBar";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";

export default function Home() {
  return (
    <main className="relative min-h-screen">
      <TopBar />
      <Navbar />
      <Hero />
    </main>
  );
}
