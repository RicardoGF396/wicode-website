import type { MetadataRoute } from "next";

/* Para "Agregar a pantalla de inicio" en Android y el color de la barra. */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "wicode — Del caos al sistema",
    short_name: "wicode",
    description: "Sistemas a la medida para negocios que crecieron con Excel y WhatsApp.",
    start_url: "/",
    display: "browser",
    background_color: "#0a0a09",
    theme_color: "#0a0a09",
    lang: "es-MX",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
