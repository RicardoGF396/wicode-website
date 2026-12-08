import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  async redirects() {
    /* URL del sitio anterior en WordPress (sacadas de su sitemap, dic 2026)
       → su equivalente en el sitio nuevo. Las páginas demo de la plantilla
       comprada van al inicio. */
    const plantilla = [
      "ladder-grid", "mixed-grid", "parallax-panels", "random-parallax",
      "reverse-columns", "sample-page", "scaleout-thirds", "shortcodes",
      "showcase-slider", "spaced-metro", "typography",
    ];
    return [
      { source: "/humberto", destination: "/nosotros/humberto-huacuja", permanent: false },
      { source: "/2022/03/14/sistemas-web", destination: "/software-a-la-medida", permanent: true },
      { source: "/2022/03/14/paginas-web", destination: "/servicios#sitios-web", permanent: true },
      { source: "/2023/10/02/apps", destination: "/servicios#apps-moviles", permanent: true },
      { source: "/comercial", destination: "/servicios", permanent: true },
      { source: "/contacto", destination: "/diagnostico", permanent: true },
      { source: "/proyectos", destination: "/casos", permanent: true },
      { source: "/multimedia", destination: "/casos", permanent: true },
      { source: "/stories", destination: "/casos", permanent: true },
      { source: "/blog", destination: "/lab", permanent: true },
      { source: "/blog/:slug*", destination: "/lab", permanent: true },
      ...plantilla.map((p) => ({ source: `/${p}`, destination: "/", permanent: true })),
    ];
  },
  partialPrefetching: true,
  turbopack: {
    root: __dirname,
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
