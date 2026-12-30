import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";
import { CASOS } from "@/lib/casos";
import { EQUIPO } from "@/lib/equipo";
import { ARTICULOS } from "@/lib/lab";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const rutas: { path: string; priority: number }[] = [
    { path: "/", priority: 1 },
    { path: "/diagnostico", priority: 0.9 },
    { path: "/servicios", priority: 0.8 },
    { path: "/casos", priority: 0.8 },
    ...CASOS.map((c) => ({ path: `/casos/${c.slug}`, priority: 0.6 })),
    { path: "/como-trabajamos", priority: 0.7 },
    { path: "/nosotros", priority: 0.6 },
    ...EQUIPO.map((p) => ({ path: `/nosotros/${p.slug}`, priority: 0.4 })),
    { path: "/calculadora", priority: 0.6 },
    { path: "/lab", priority: 0.7 },
    ...ARTICULOS.filter((a) => !a.draft).map((a) => ({ path: `/lab/${a.slug}`, priority: 0.6 })),
    { path: "/centro-de-atencion", priority: 0.5 },
    { path: "/glosario", priority: 0.5 },
    { path: "/aviso-de-privacidad", priority: 0.2 },
    { path: "/terminos", priority: 0.2 },
  ];
  return rutas.map((r) => ({ url: `${siteUrl}${r.path}`, lastModified: now, priority: r.priority }));
}
