/* Equipo (anexo B del plan). Fotos en diciembre (B/N, mismo fondo,
   tratamiento azul). Lo marcado null es placeholder hasta que Marketing lo
   mande. Sin vacantes: no hay sección de reclutamiento. */

export type Persona = {
  slug: string;
  nombre: string;
  rol: string;
  area: string;
  iniciales: string;
  foto: string | null;
  /** En qué es buena. */
  fuerte: string | null;
  /** Qué le apasiona. */
  pasion: string | null;
  linkedin: string | null;
  /** Artículos del Lab (slugs) cuando existan. */
  articulos: string[];
  lider?: boolean;
};

export const EQUIPO: Persona[] = [
  {
    slug: "humberto-huacuja",
    nombre: "Humberto Huacuja",
    rol: "Fundador y CEO",
    area: "Dirección",
    iniciales: "HH",
    foto: "/equipo/humberto-huacuja.jpg",
    fuerte: "Traducir el desorden de una operación a un sistema que la gente sí usa.",
    pasion: "La tesis de wicode: crecer sin ordenar es crecer el caos. Escribe sobre eso en el Lab.",
    linkedin: null,
    articulos: [],
    lider: true,
  },
  {
    slug: "carolina-gamboa-aranda",
    nombre: "Carolina Gamboa Aranda",
    rol: "COO",
    area: "Operación",
    iniciales: "CG",
    foto: null,
    fuerte: null,
    pasion: null,
    linkedin: null,
    articulos: [],
    lider: true,
  },
  {
    slug: "juan-pablo-rocha",
    nombre: "Juan Pablo Rocha",
    rol: "Director de Ventas",
    area: "Ventas",
    iniciales: "JR",
    foto: null,
    fuerte: null,
    pasion: null,
    linkedin: null,
    articulos: [],
    lider: true,
  },
];

/* Áreas del equipo (el resto de las personas, por confirmar con Marketing). */
export const AREAS: { nombre: string; que: string; personas: number | null }[] = [
  { nombre: "Gestión de proyectos", que: "Levantan el proceso con tu equipo y cuidan el alcance firmado.", personas: null },
  { nombre: "Desarrollo", que: "Construyen el sistema: web, app y la base de datos que los conecta.", personas: null },
  { nombre: "Diseño", que: "Pantallas que entiende quien las usa en mostrador o en la ruta.", personas: null },
  { nombre: "IA y datos", que: "Automatizan lo repetitivo y sacan reportes que sí se leen.", personas: null },
  { nombre: "Soporte", que: "Un solo canal, folios y tiempos de respuesta por escrito.", personas: null },
];

export function getPersona(slug: string) {
  return EQUIPO.find((p) => p.slug === slug);
}
