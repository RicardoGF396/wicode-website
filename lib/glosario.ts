/* Glosario wicode (brief §9.8): el vocabulario oficial explicado en
   lenguaje de dueño. Ayuda al SEO y educa antes de la cita 1.
   Las definiciones salen de cómo el sitio ya usa cada término (Cómo
   trabajamos, Centro de atención, Términos). Las marcadas `pendiente`
   las confirma Operaciones antes de lanzar. */

export type Termino = {
  slug: string;
  termino: string;
  definicion: string;
  /** Ejemplo corto, en la voz de wicode. */
  ejemplo?: string;
  /** Otros términos del glosario relacionados. */
  ver?: string[];
  pendiente?: boolean;
};

export const GLOSARIO: Termino[] = [
  {
    slug: "alcance",
    termino: "Alcance",
    definicion:
      "Lo que el sistema va a hacer, por escrito: módulos, pantallas y reglas acordadas. Lo que no está en el alcance no se construye sin antes cotizarlo.",
    ejemplo: "Si no está firmado, no es alcance.",
    ver: ["alcance-firmado", "cambio"],
  },
  {
    slug: "alcance-firmado",
    termino: "Alcance firmado",
    definicion:
      "El documento que cierra la cita 3. Dice qué entra y qué no, y lo firman tu negocio y wicode. Es la referencia para todo lo que sigue: errores, cambios y entregas.",
    ver: ["alcance", "cita-3"],
  },
  {
    slug: "bolsa-de-horas",
    termino: "Bolsa de horas",
    definicion:
      "Horas de desarrollo que contratas por adelantado para mejoras continuas después de la entrega. Se descuentan conforme se usan y siempre sabes cuántas te quedan.",
    ver: ["cambio", "soporte"],
  },
  {
    slug: "cambio",
    termino: "Cambio",
    definicion:
      "Cuando quieres que el sistema haga algo nuevo o distinto a lo que dice el alcance. No es un error: se cotiza, lo apruebas y se agenda.",
    ejemplo: "“Ahora quiero que el reporte también salga por sucursal” es un cambio.",
    ver: ["error", "alcance"],
  },
  {
    slug: "cita-1",
    termino: "Cita 1 · Diagnóstico",
    definicion:
      "Una llamada de 30 minutos, sin costo, para entender tu operación y decirte por dónde empezar. Puedes llegar con tu Mapa de orden ya hecho.",
    ver: ["mapa-de-orden", "cita-2"],
  },
  {
    slug: "cita-2",
    termino: "Cita 2 · Propuesta",
    definicion:
      "Te presentamos la propuesta por módulos: qué construiríamos primero, qué después y qué no hace falta construir.",
    ver: ["cita-1", "cita-3", "modulo"],
  },
  {
    slug: "cita-3",
    termino: "Cita 3 · Alcance firmado",
    definicion:
      "Cerramos qué entra y qué no, por escrito. Hasta aquí no se ha escrito una línea de código.",
    ver: ["alcance-firmado"],
  },
  {
    slug: "duda",
    termino: "Duda",
    definicion:
      "Cuando no sabes cómo hacer algo en tu sistema. No es un error ni un cambio: te respondemos por el Centro de atención.",
    ver: ["error", "cambio"],
  },
  {
    slug: "error",
    termino: "Error",
    definicion:
      "Cuando el sistema no hace lo que dice el alcance. Se corrige sin costo.",
    ejemplo: "Si el alcance dice que la factura se genera al cerrar el pedido y no se genera, es un error.",
    ver: ["cambio", "alcance"],
  },
  {
    slug: "error-interno",
    termino: "Error interno",
    definicion:
      "Una falla que detecta el equipo de wicode antes de que llegue a ti. Se corrige dentro del proyecto y no cuenta como cambio ni consume tu bolsa de horas.",
    ver: ["error"],
    pendiente: true,
  },
  {
    slug: "mapa-de-orden",
    termino: "Mapa de orden",
    definicion:
      "El dibujo de los módulos que tu negocio necesitaría y cómo se conectan. Lo genera el Diagnóstico wicode en un minuto. Es una orientación, no una cotización: nunca trae precios ni fechas.",
    ver: ["cita-1", "modulo"],
  },
  {
    slug: "modulo",
    termino: "Módulo",
    definicion:
      "Una parte del sistema que resuelve un proceso: inventario, cotizaciones, rutas, cobranza. Construimos y entregamos por módulos para que empieces a usar el sistema antes.",
    ver: ["mapa-de-orden", "cita-2"],
  },
  {
    slug: "prototipo",
    termino: "Prototipo",
    definicion:
      "Las pantallas del sistema antes de programarlo, para revisarlas con tu equipo. Incluye dos rondas de corrección.",
    ver: ["alcance-firmado"],
  },
  {
    slug: "sesgo",
    termino: "Sesgo",
    definicion:
      "Cuando lo que se pide o se entrega se va alejando poco a poco de lo acordado en el alcance. Lo detectamos a tiempo comparando contra el documento firmado.",
    ver: ["alcance", "cambio"],
    pendiente: true,
  },
  {
    slug: "sistema-a-la-medida",
    termino: "Sistema a la medida",
    definicion:
      "Software hecho para cómo trabaja tu negocio, no al revés. Reemplaza el Excel, los grupos de WhatsApp y las libretas por un solo lugar donde está la información.",
    ver: ["modulo"],
  },
  {
    slug: "soporte",
    termino: "Soporte",
    definicion:
      "Lo que pasa después de la entrega: un canal único, horario y tiempos de respuesta por escrito. Los errores se corrigen y los cambios se cotizan.",
    ver: ["bolsa-de-horas", "error", "cambio"],
  },
];

export function getTermino(slug: string) {
  return GLOSARIO.find((t) => t.slug === slug);
}
