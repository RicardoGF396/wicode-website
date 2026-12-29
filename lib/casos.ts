/* Portafolio (CV 2026). Estructura de cada caso: reto → del boceto al
   sistema → resultado → tecnologías. Lo que no viene en el CV queda en
   `null` y la página lo marca "por confirmar": lo irán pasando Marketing y
   los PMs (reto real, resultado medible, capturas, bocetos, stack). */

export type Caso = {
  slug: string;
  cliente: string;
  tipo: string;
  sector: string;
  /** Una línea para tarjetas. */
  resumen: string;
  /** Texto del CV: qué se construyó. */
  descripcion: string;
  /** Módulos / piezas construidas ("del boceto al sistema"). */
  modulos: string[];
  /** Reto real contado por el cliente (pendiente de Marketing). */
  reto: string | null;
  /** Resultado medible (pendiente). */
  resultado: string | null;
  /** Stack usado (pendiente de PMs). */
  tecnologias: string[];
  /** Plataformas entregadas. */
  plataformas: ("web" | "app" | "tablet" | "dashboard")[];
  /** Orden en home (1–3) y en /casos (4 = ISSEG). */
  destacado?: number;
  /** Lo que el visitante tenía antes (para el contraste caos → orden). */
  antes?: string;
  /** Foto o captura del proyecto (p. ej. "/casos/yumen.jpg"). Sin ella, la
      tarjeta usa la portada generada (CasoCover). */
  imagen?: string;
};

/* Casos que se publican. Marketing (Alexa) confirma la lista final: se
   publican solo los que tengan reto real, resultado medible, capturas y
   permiso del cliente. Para ocultar uno, quítalo de aquí: deja de salir en
   la home, /casos, el sitemap, wi y su página da 404, pero sus datos se
   quedan abajo para cuando su material esté listo.
   Ojo: "yumen" e "ijp" los usan las landings de pauta
   (/software-a-la-medida e /ia-para-empresas). */
export const PUBLICADOS: string[] = [
  "yumen",
  "carnicerias-chuy",
  "ijp",
  "isseg",
  "crossmotion",
  "atentik",
  "get-green",
  "common",
  "stoever",
  "ademeba",
  "tap-industrial",
  "agape",
];

const TODOS: Caso[] = [
  {
    slug: "yumen",
    imagen: "/casos/yumen.jpg",
    cliente: "YuMen",
    tipo: "Sistema web y app móvil",
    sector: "Distribución",
    destacado: 1,
    resumen: "Compras, ventas, stock, rutas y cobranza en un sistema; los repartidores con su app.",
    descripcion:
      "Creamos dos sistemas. El principal, para navegador y tablet, gestiona roles y usuarios, clientes, proveedores y productos, folios y etiquetas, camiones, compras, ventas, pagos, envíos, stock, devoluciones, reportes de calidad, rutas, carga de productos por escaneo y cuentas por pagar y cobrar. La app para repartidores acompaña todo el trayecto: muestra los destinos en orden de entrega, los productos de cada punto y registra cada entrega.",
    modulos: [
      "Roles y usuarios",
      "Clientes y proveedores",
      "Productos, folios y etiquetas",
      "Compras y ventas",
      "Stock y devoluciones",
      "Camiones y rutas",
      "Carga por escaneo",
      "Cuentas por cobrar y pagar",
      "Reportes de calidad",
      "App de repartidores",
    ],
    reto: null,
    resultado: null,
    tecnologias: [],
    plataformas: ["web", "tablet", "app"],
    antes: "Pedidos por teléfono, rutas en papel y cobranza en una libreta.",
  },
  {
    slug: "carnicerias-chuy",
    imagen: "/casos/carnicerias-chuy.jpg",
    cliente: "Carnicerías Chuy",
    tipo: "3 sistemas · Operación",
    sector: "Alimentos",
    destacado: 2,
    resumen: "Rastros, delivery a sucursales y administración, conectados en tres sistemas.",
    descripcion:
      "Implementamos tres sistemas para su operación. El primero controla rastros: inventarios, pedidos y flujo de mercancía. El segundo es una plataforma de delivery para programar rutas de entrega a sus sucursales, controlar cantidades enviadas y recibir intercambios de mercancía. El tercero es un dashboard administrativo para gestionar roles, usuarios y ubicaciones desde un solo lugar.",
    modulos: [
      "Rastros: inventarios y pedidos",
      "Flujo de mercancía",
      "Delivery: rutas a sucursales",
      "Cantidades enviadas e intercambios",
      "Dashboard administrativo",
      "Roles, usuarios y ubicaciones",
    ],
    reto: null,
    resultado: null,
    tecnologias: [],
    plataformas: ["web", "dashboard"],
    antes: "Cada sucursal pedía por WhatsApp y el rastro surtía de memoria.",
  },
  {
    slug: "ijp",
    imagen: "/casos/ijp.jpg",
    cliente: "IJP",
    tipo: "Sistema de gestión · Logística",
    sector: "Logística terrestre",
    destacado: 3,
    resumen: "Toda la operación de transporte, de la programación a la facturación, en un dashboard en tiempo real.",
    descripcion:
      "Para IJP, empresa de logística terrestre, desarrollamos un sistema que centraliza toda su operación: clientes y proveedores, empleados, camiones y rutas, cuentas por cobrar y por pagar. Su dashboard muestra en tiempo real los indicadores clave, desde la programación del transporte hasta la facturación.",
    modulos: [
      "Clientes y proveedores",
      "Empleados",
      "Camiones y rutas",
      "Cuentas por cobrar y pagar",
      "Programación del transporte",
      "Facturación",
      "Dashboard en tiempo real",
    ],
    reto: null,
    resultado: null,
    tecnologias: [],
    plataformas: ["web", "dashboard"],
    antes: "Programación en Excel y la facturación una semana atrás de la operación.",
  },
  {
    slug: "isseg",
    imagen: "/casos/isseg.jpg",
    cliente: "ISSEG",
    tipo: "Tienda en línea · Web y app",
    sector: "Farmacia",
    destacado: 4,
    resumen: "La tienda de Farmacias ISSEG en web y app, con lealtad y farmacia más cercana.",
    descripcion:
      "Desarrollamos la tienda en línea de Farmacias ISSEG, disponible en web y app móvil. Los usuarios exploran ofertas y productos destacados, filtran por categoría, conocen sus beneficios exclusivos, contactan a atención al cliente, localizan la farmacia más cercana y se unen al plan de lealtad.",
    modulos: [
      "Catálogo con ofertas y destacados",
      "Filtro por categoría",
      "Beneficios exclusivos",
      "Atención al cliente",
      "Farmacia más cercana",
      "Plan de lealtad",
    ],
    reto: null,
    resultado: null,
    tecnologias: [],
    plataformas: ["web", "app"],
  },
  {
    slug: "crossmotion",
    imagen: "/casos/crossmotion.jpg",
    cliente: "CrossMotion",
    tipo: "Sistema de gestión · Transporte",
    sector: "Transporte",
    resumen: "Sistema por módulos: operación, presupuesto, nómina, comisiones y reportes comerciales.",
    descripcion:
      "Para una empresa de soluciones de transportación desarrollamos un sistema por módulos: operación, analíticas de budget, dashboards y reportes, nómina y perfiles de empleados, testing, registros, comisiones y reportes comerciales. Además, cada configuración se ajusta a la forma de trabajar de su equipo.",
    modulos: [
      "Operación",
      "Analíticas de presupuesto",
      "Dashboards y reportes",
      "Nómina y perfiles",
      "Comisiones",
      "Reportes comerciales",
      "Configuración por equipo",
    ],
    reto: null,
    resultado: null,
    tecnologias: [],
    plataformas: ["web", "dashboard"],
  },
  {
    slug: "atentik",
    imagen: "/casos/atentik.jpg",
    cliente: "Atentik",
    tipo: "Sistema de gestión · Inversiones",
    sector: "Inversiones inmobiliarias",
    resumen: "Ingresos, egresos, contratos y mapa de ocupación de cada departamento.",
    descripcion:
      "Para Atentik, firma de gestión de carteras de inversión, desarrollamos un sistema para controlar ingresos y egresos acumulados, generar reportes de ventas, gestionar el cierre de mantenimiento y monitorear el vencimiento de contratos. También muestra el mapa de ocupación y el estatus de cada departamento.",
    modulos: [
      "Ingresos y egresos acumulados",
      "Reportes de ventas",
      "Cierre de mantenimiento",
      "Vencimiento de contratos",
      "Mapa de ocupación",
      "Estatus por departamento",
    ],
    reto: null,
    resultado: null,
    tecnologias: [],
    plataformas: ["web"],
  },
  {
    slug: "get-green",
    cliente: "Get Green",
    tipo: "Sitio web",
    sector: "Energía solar",
    resumen: "Sitio de calentadores solares y estufas ecológicas: marca, productos y contacto.",
    descripcion:
      "Desarrollamos el sitio web de Get Green, empresa de calentadores solares y estufas ecológicas. Ahí promocionan su marca, muestran sus productos y sus clientes los contactan fácilmente.",
    modulos: ["Marca y propuesta", "Catálogo de productos", "Contacto"],
    reto: null,
    resultado: null,
    tecnologias: [],
    plataformas: ["web"],
  },
  {
    slug: "common",
    cliente: "COMMON",
    tipo: "Sitio web · Reservas",
    sector: "Fitness",
    resumen: "Common Cycling: compra de créditos, reserva de clases y paquetes en un solo flujo.",
    descripcion:
      "Desarrollamos el sitio web de Common Cycling para mejorar la experiencia de sus clientes: compran créditos, reservan clases de ciclismo y adquieren paquetes personalizados en un proceso de compra y reserva sencillo.",
    modulos: ["Compra de créditos", "Reserva de clases", "Paquetes personalizados"],
    reto: null,
    resultado: null,
    tecnologias: [],
    plataformas: ["web"],
  },
  {
    slug: "stoever",
    imagen: "/casos/stoever.jpg",
    cliente: "Stoever",
    tipo: "Sistema de gestión · Bioquímicos",
    sector: "Bioquímicos",
    resumen: "Requisiciones y control de materia prima con trazabilidad de cada insumo.",
    descripcion:
      "Para Stoever Group, empresa de productos bioquímicos, desarrollamos un sistema a la medida de sus procesos: clientes y proveedores, requisiciones y control de materia prima. Así ordenan su cadena de suministro y tienen trazabilidad de cada insumo.",
    modulos: ["Clientes y proveedores", "Requisiciones", "Control de materia prima", "Trazabilidad por insumo"],
    reto: null,
    resultado: null,
    tecnologias: [],
    plataformas: ["web"],
  },
  {
    slug: "ademeba",
    imagen: "/casos/ademeba.jpg",
    cliente: "ADEMEBA",
    tipo: "Sitio web · Deporte",
    sector: "Deporte",
    resumen: "Sitio de la asociación de básquetbol de Guanajuato: torneos, membresías y tienda.",
    descripcion:
      "Desarrollamos el sitio oficial de la asociación de básquetbol del estado de Guanajuato. Los usuarios se inscriben a torneos y capacitaciones, adquieren membresías, compran productos y contactan directamente a la asociación.",
    modulos: ["Inscripción a torneos y capacitaciones", "Membresías", "Tienda", "Contacto"],
    reto: null,
    resultado: null,
    tecnologias: [],
    plataformas: ["web"],
  },
  {
    slug: "tap-industrial",
    cliente: "Tap Industrial",
    tipo: "Sitio web",
    sector: "Industrial",
    resumen: "Sitio con sus líneas de negocio: contratista general, packaging, express y construcción.",
    descripcion:
      "Desarrollamos el sitio web de Tap Industrial, que presenta sus líneas de negocio: contratista general, packaging store, paquete express y construcción.",
    modulos: ["Contratista general", "Packaging store", "Paquete express", "Construcción"],
    reto: null,
    resultado: null,
    tecnologias: [],
    plataformas: ["web"],
  },
  {
    slug: "agape",
    cliente: "Ágape",
    tipo: "Sistema de gestión · Seguros",
    sector: "Seguros",
    resumen: "Movimientos financieros, ventas de seguros, caja chica, impuestos y proyecciones.",
    descripcion:
      "Desarrollamos un sistema para Ágape, empresa de venta de seguros, para gestionar movimientos financieros, ingresos, ventas de seguros y caja chica. Incluye administración de empleados y eventos, consulta de históricos de impuestos y proyecciones de ingresos para tomar mejores decisiones.",
    modulos: [
      "Movimientos financieros",
      "Ventas de seguros",
      "Caja chica",
      "Empleados y eventos",
      "Históricos de impuestos",
      "Proyecciones de ingresos",
    ],
    reto: null,
    resultado: null,
    tecnologias: [],
    plataformas: ["web"],
  },
];

/** Solo los casos publicados (ver PUBLICADOS). */
export const CASOS: Caso[] = TODOS.filter((c) => PUBLICADOS.includes(c.slug));

export const CASOS_HOME = CASOS.filter((c) => c.destacado && c.destacado <= 3).sort(
  (a, b) => (a.destacado ?? 9) - (b.destacado ?? 9),
);
export const CASOS_DESTACADOS = CASOS.filter((c) => c.destacado).sort(
  (a, b) => (a.destacado ?? 9) - (b.destacado ?? 9),
);
export const CASOS_RESTO = CASOS.filter((c) => !c.destacado);

/* Filtros del índice de casos (brief §8: sistema web, app, sitio). Un caso
   puede caer en más de uno (YuMen es sistema y app). */
export type TipoCaso = "sistema" | "app" | "sitio";

export const TIPOS_CASO: { id: TipoCaso; label: string }[] = [
  { id: "sistema", label: "Sistemas web" },
  { id: "app", label: "Apps" },
  { id: "sitio", label: "Sitios y tiendas" },
];

export function tiposDe(c: Caso): TipoCaso[] {
  const t: TipoCaso[] = [];
  if (/sistema/i.test(c.tipo)) t.push("sistema");
  if (c.plataformas.includes("app")) t.push("app");
  if (/^sitio|tienda/i.test(c.tipo)) t.push("sitio");
  return t;
}

export function getCaso(slug: string) {
  return CASOS.find((c) => c.slug === slug);
}

/* Videos cortos (TikTok) que hoy viven en la home. */
export const VIDEOS = [
  { title: "Hecho a la medida de tu negocio", categoria: "wicode", src: "/videos/caso-01.mp4" },
  { title: "Así nos encontró este cliente", categoria: "Historia", src: "/videos/caso-03.mp4" },
];

/* Catálogo de tecnologías del CV, para etiquetar cuando los PMs confirmen. */
export const TECNOLOGIAS = {
  "Base de datos": ["SQL Server", "Firebase", "MongoDB", "PostgreSQL", "MySQL"],
  Servidores: ["AWS", "Azure", "Oracle", "Google Cloud"],
  Frontend: ["Angular", "React", "Flutter", "Next.js", "Tailwind"],
  Backend: ["TypeScript", "JavaScript", "C#", "Python", "Dart"],
  IA: ["Vertex AI", "Agent Builder", "LLM", "TensorFlow"],
} as const;
