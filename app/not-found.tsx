import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Prompt from "@/components/Prompt";
import { ArrowIcon, Container, btnGhost, btnPrimary } from "@/components/ui";

export const metadata: Metadata = {
  title: "Página no encontrada — wicode",
};

const ATAJOS = [
  { label: "Servicios", href: "/servicios" },
  { label: "Casos", href: "/casos" },
  { label: "The wicode Lab", href: "/lab" },
  { label: "Centro de atención", href: "/centro-de-atencion" },
];

/* 404: la ruta que buscaban se perdió en el caos; los mandamos de vuelta al
   sistema con atajos a lo más visitado. */
export default function NotFound() {
  return (
    <main className="flex min-h-svh flex-col">
      <Navbar />
      <Container className="flex flex-1 flex-col justify-center py-20">
        <p className="flex items-center gap-3 text-[15px] font-medium text-white/45">
          Error 404 · Página no encontrada
        </p>
        <h1 className="font-display mt-4 max-w-[16ch] text-[clamp(2.4rem,5.6vw,4.4rem)] leading-[1.02] font-medium tracking-[-0.04em] text-balance">
          Esta página se perdió en el caos.
        </h1>
        <p className="mt-5 max-w-[38rem] text-lg leading-relaxed text-white/55">
          Puede que el enlace sea del sitio anterior o que la hayamos movido. Te llevamos de vuelta al sistema.
        </p>

        <div className="mt-8 max-w-[420px] rounded-[20px] border border-white/[0.08] bg-[#0e0e0d] p-5">
          <Prompt lines={["› buscando la ruta…", "✗ no existe en el sistema", "✓ atajos listos"]} />
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          <a href="/" className={btnPrimary}>
            Ir al inicio
            <ArrowIcon className="size-4" />
          </a>
          <a href="/diagnostico" className={btnGhost}>
            Haz tu diagnóstico
          </a>
        </div>

        <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-2 text-sm">
          {ATAJOS.map((a) => (
            <li key={a.href}>
              <a href={a.href} className="text-white/55 underline decoration-white/20 underline-offset-4 hover:text-white">
                {a.label}
              </a>
            </li>
          ))}
        </ul>
      </Container>
    </main>
  );
}
