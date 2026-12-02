/* /servicios: filas grandes. Orden según la auditoría: sistemas e IA
   primero, sitios web al final como secundario. Los "ejemplos" vienen del
   catálogo del CV 2026. */

export type Servicio = {
  slug: string;
  n: string;
  titulo: string;
  bajada: string;
  desc: string;
  incluye: string[];
  ejemplos: string[];
  casos: string[];
  /** Landing de pauta, si existe. */
  landing?: string;
  video?: string;
  secundario?: boolean;
};

export const SERVICIOS: Servicio[] = [
  {
    slug: "sistemas-a-la-medida",
    n: "01",
    titulo: "Sistemas a la medida",
    bajada: "El sistema que tu operación necesita, no el que viene en caja.",
    desc: "Inventario, ventas, cotizaciones, pedidos, cobranza y reportes hablando entre sí. Lo levantamos con tu equipo, no solo contigo, y construimos solo lo que hace falta.",
    incluye: [
      "Levantamiento con quien opera: mostrador, almacén, ruta",
      "Módulos conectados: inventario, ventas, cotizaciones, cobranza, reportes",
      "Usuarios, permisos y bitácora de quién hizo qué",
      "Capacitación y acompañamiento al arrancar",
    ],
    ejemplos: ["Inventarios", "ERP", "CRM", "Facturación electrónica", "Portales de clientes", "Nómina", "Tickets de soporte", "APIs con SAT y bancos"],
    casos: ["yumen", "ijp", "carnicerias-chuy"],
    landing: "/software-a-la-medida",
    video: "/sistemas-a-la-medida.mp4",
  },
  {
    slug: "apps-moviles",
    n: "02",
    titulo: "Apps móviles",
    bajada: "Para quien trabaja lejos del escritorio.",
    desc: "Vendedores, choferes y almacén con la misma información en el celular, sin dobles capturas. Funciona sin señal y sincroniza después.",
    incluye: ["iOS y Android", "Funciona sin señal", "Conectada a tu sistema, no una isla", "Publicación en las tiendas"],
    ejemplos: ["Ventas en campo", "Logística y GPS", "Control de asistencia", "Catálogos offline", "Escaneo QR y barras", "Auditorías de sucursal"],
    casos: ["yumen", "isseg"],
    video: "/apps-moviles.mp4",
  },
  {
    slug: "ia-para-empresas",
    n: "03",
    titulo: "IA para empresas",
    bajada: "Automatiza lo repetitivo con datos que ya tienes.",
    desc: "Chatbots que venden por WhatsApp, lectura automática de facturas y pedidos, predicción de compras. IA aplicada a un proceso concreto, medible, no una demo.",
    incluye: [
      "Empezamos por un proceso, no por la tecnología",
      "Se conecta a tu sistema y a WhatsApp",
      "Datos privados: tus documentos no entrenan a nadie",
      "Medición desde la primera semana",
    ],
    ejemplos: ["Chatbots en WhatsApp", "Lectura de facturas e identificaciones", "Predicción de ventas y stock", "Análisis de comentarios", "Reconocimiento de imágenes"],
    casos: [],
    landing: "/ia-para-empresas",
  },
  {
    slug: "soporte",
    n: "04",
    titulo: "Soporte y evolución",
    bajada: "Para que lo que construimos siga funcionando mientras tu negocio cambia.",
    desc: "Un solo canal, folios y un vocabulario claro: los errores se corrigen, los cambios se cotizan. Bolsa de horas para mejoras continuas.",
    incluye: ["Canal único de atención", "Errores: se corrigen. Cambios: se cotizan.", "Bolsa de horas", "Horario y tiempos de respuesta por escrito"],
    ejemplos: ["Centro de atención", "Bolsa de horas", "Respaldos automáticos", "Migración a la nube", "Auditorías de seguridad"],
    casos: [],
  },
  {
    slug: "sitios-web",
    n: "05",
    titulo: "Sitios web",
    bajada: "Tu negocio explicado con claridad y conectado a tus sistemas.",
    desc: "Catálogo, cotizador o formularios que sí llegan a alguien. Lo hacemos cuando el sitio es parte de la operación, no un folleto.",
    incluye: ["Diseño a la medida de tu marca", "Catálogo, cotizador o agenda integrados", "Formularios que caen en tu sistema", "Medición desde el día uno"],
    ejemplos: ["Tiendas en línea", "Motores de reservas", "Calculadoras de presupuesto", "Portales y directorios"],
    casos: ["isseg", "common", "ademeba"],
    video: "/sitios-web.mp4",
    secundario: true,
  },
];
