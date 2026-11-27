import SectionHeader from "./SectionHeader";
import Reveal from "./Reveal";
import { ArrowIcon, Container } from "./ui";
import CasoVideo from "./CasoVideo";

/* "Casos": galería de videos verticales (formato TikTok/Reel).

   Para publicar un caso:
   1. Exporta/descarga el video de TikTok como .mp4 (vertical 9:16).
   2. Colócalo en public/videos/ con el nombre indicado en `src`
      (p. ej. public/videos/caso-01.mp4).
   3. (Opcional) agrega un póster del primer frame en `poster`
      (public/videos/caso-01.jpg) para que se vea antes de reproducir.
   4. Edita `title` y `categoria`.

   Cada tarjeta solo muestra el título y su categoría, abajo, sobre el video. */

const VIDEOS = [
  {
    // TODO confirmar título/categoría con el contenido real del video
    title: "Hecho a la medida de tu negocio",
    categoria: "wicode",
    src: "/videos/caso-01.mp4",
    // portada = primer frame del video. Opcional: poster: "/videos/caso-01.jpg"
    // referencia: https://www.tiktok.com/@wicode_mx/video/7578934389304757515
  },
  {
    title: "Nano Banana: diseño con IA de Google",
    categoria: "IA",
    src: "/videos/caso-02.mp4",
    // referencia: https://www.tiktok.com/@wicode_mx/video/7578927864536386827
  },
  {
    title: "Así nos encontró este cliente",
    categoria: "Historia",
    src: "/videos/caso-03.mp4",
    // referencia: https://www.tiktok.com/@wicode_mx/video/7574889962827451659
  },
];

export default function Casos() {
  return (
    <section
      id="casos"
      className="relative scroll-mt-24 border-t border-white/[0.06] py-20 sm:py-24 lg:py-32"
    >
      <Container>
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeader
            number="06"
            eyebrow="Casos"
            title="Casos reales, en video."
            description="Mira cómo quedó funcionando cada proyecto. Formato corto, directo al grano."
          />
          <Reveal delay={100}>
            <a
              href="https://www.tiktok.com/@wicode_mx"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-white/70 transition-colors hover:text-white"
            >
              Ver más en TikTok
              <ArrowIcon className="size-4" />
            </a>
          </Reveal>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-3 lg:gap-5">
          {VIDEOS.map((v, i) => (
            <Reveal key={v.src} delay={i * 90}>
              <CasoVideo {...v} />
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
