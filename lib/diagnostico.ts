/* Diagnóstico wicode · v1 (por pasos).
   Aquí viven las preguntas, las reglas de calificación y la derivación del
   "Mapa de orden". La UI (components/Diagnostico.tsx) solo pinta esto; en el
   Sprint 3 la conversación con IA recoge los mismos datos. */

export type Option = {
  value: string;
  label: string;
  desc?: string;
};

export type Step =
  | {
      id: "relacion" | "hoy" | "equipo" | "giro" | "momento" | "inversion";
      kind: "single";
      /** Lo que dice wi arriba del anillo. */
      wi: string;
      title: string;
      hint?: string;
      options: Option[];
      /** Permite "otra cosa" con campo libre (estilo Beam). */
      other?: { value: string; label: string; placeholder: string };
    }
  | {
      id: "dolores";
      kind: "multi";
      wi: string;
      title: string;
      hint?: string;
      options: Option[];
      max: number;
    }
  | { id: "contacto"; kind: "contact"; wi: string; title: string; hint?: string }
  | { id: "mapa"; kind: "result"; wi: string };

export const STEPS: Step[] = [
  {
    id: "relacion",
    kind: "single",
    wi: "Hola, soy wi. Antes de empezar, una pregunta rápida.",
    title: "¿Ya trabajas con nosotros?",
    options: [
      {
        value: "nuevo",
        label: "Todavía no",
        desc: "Quiero poner orden en mi operación.",
      },
      {
        value: "cliente",
        label: "Ya soy cliente de wicode",
        desc: "Tengo un sistema con ustedes.",
      },
    ],
  },
  {
    id: "hoy",
    kind: "single",
    wi: "Cuéntame cómo trabajan hoy. Sin pena: casi todos empiezan igual.",
    title: "¿Cómo llevan hoy la operación?",
    options: [
      { value: "excel", label: "Excel u hojas de cálculo", desc: "Varias versiones, varios dueños." },
      { value: "whatsapp", label: "WhatsApp y notas", desc: "Los pedidos llegan por chat." },
      { value: "sistema", label: "Un sistema que ya no alcanza", desc: "Lo compramos, pero no se adapta." },
      { value: "papel", label: "Papel y libretas", desc: "Y después alguien lo captura." },
    ],
    other: {
      value: "otro",
      label: "Otra cosa",
      placeholder: "Cuéntame en una línea cómo lo llevan…",
    },
  },
  {
    id: "dolores",
    kind: "multi",
    wi: "Elige hasta tres. Con eso dibujo tu mapa.",
    title: "¿Qué se les está escapando?",
    hint: "Puedes elegir hasta 3.",
    max: 3,
    options: [
      { value: "inventario", label: "Inventario", desc: "No sabemos qué hay ni dónde." },
      { value: "pedidos", label: "Pedidos y ventas", desc: "Se pierden o se capturan dos veces." },
      { value: "cotizaciones", label: "Cotizaciones", desc: "Cada quien cotiza distinto." },
      { value: "cobranza", label: "Cobranza", desc: "No sabemos quién nos debe." },
      { value: "rutas", label: "Rutas y entregas", desc: "No sabemos dónde va el chofer." },
      { value: "produccion", label: "Producción", desc: "Órdenes, insumos y tiempos sueltos." },
      { value: "clientes", label: "Clientes y seguimiento", desc: "El historial vive en celulares." },
      { value: "reportes", label: "Reportes", desc: "Cerrar el mes toma días." },
    ],
  },
  {
    id: "equipo",
    kind: "single",
    wi: "Esto me dice qué tan grande tiene que ser el sistema.",
    title: "¿Cuántas personas tocan esa información cada día?",
    options: [
      { value: "1-5", label: "1 a 5" },
      { value: "6-15", label: "6 a 15" },
      { value: "16-50", label: "16 a 50" },
      { value: "50+", label: "Más de 50" },
    ],
  },
  {
    id: "giro",
    kind: "single",
    wi: "Hemos ordenado de todo: rastros, ferreterías, farmacias, transportistas.",
    title: "¿A qué se dedica tu negocio?",
    options: [
      { value: "comercio", label: "Comercio y distribución" },
      { value: "manufactura", label: "Manufactura y producción" },
      { value: "servicios", label: "Servicios y despachos" },
      { value: "logistica", label: "Logística y transporte" },
      { value: "salud", label: "Salud y farmacia" },
    ],
    other: { value: "otro", label: "Otro giro", placeholder: "¿Cuál?" },
  },
  {
    id: "momento",
    kind: "single",
    wi: "No hay respuesta incorrecta. Solo me ayuda a saber cómo acompañarte.",
    title: "¿En qué momento están?",
    options: [
      { value: "explorando", label: "Explorando opciones", desc: "Queremos entender qué se puede hacer." },
      { value: "decidido", label: "Ya decidimos resolverlo", desc: "Estamos viendo con quién." },
      { value: "urgente", label: "Urgente", desc: "El desorden ya nos está costando." },
    ],
  },
  {
    id: "inversion",
    kind: "single",
    wi: "Último dato antes de tu mapa. Es para proponerte lo correcto, no para venderte de más.",
    title: "¿Qué inversión tienen contemplada?",
    hint: "Un rango aproximado basta.",
    options: [
      { value: "<150", label: "Menos de $150 mil MXN" },
      { value: "150-300", label: "$150 a $300 mil MXN" },
      { value: "300-600", label: "$300 a $600 mil MXN" },
      { value: ">600", label: "Más de $600 mil MXN" },
      { value: "nose", label: "Aún no lo sé" },
    ],
  },
  {
    id: "contacto",
    kind: "contact",
    wi: "Listo, ya tengo lo que necesito. ¿A dónde te mando tu Mapa de orden?",
    title: "Tu Mapa de orden va en PDF a tu correo.",
    hint: "También te escribimos por WhatsApp para agendar la cita 1, sin costo.",
  },
  {
    id: "mapa",
    kind: "result",
    wi: "Este es tu Mapa de orden. Lo revisamos juntos en la cita 1.",
  },
];

/* Pasos que cuentan para la barra de progreso (todos menos el resultado). */
export const PROGRESS_STEPS = STEPS.filter((s) => s.kind !== "result").length;

export type Answers = {
  relacion?: string;
  hoy?: string;
  hoyOtro?: string;
  dolores?: string[];
  equipo?: string;
  giro?: string;
  giroOtro?: string;
  momento?: string;
  inversion?: string;
};

export type Contacto = {
  nombre: string;
  empresa: string;
  correo: string;
  whatsapp: string;
};

/* Filtro de la auditoría: califica para cita 1 quien no marcó "menos de 150 mil".
   Quien aún no sabe, califica (lo aclaramos en la llamada). */
export function califica(a: Answers): boolean {
  return a.inversion !== "<150";
}

/* ---- Mapa de orden ----
   Módulos que se dibujan a partir de las respuestas. Siempre hay un centro
   ("tu sistema") y dos módulos base (usuarios y reportes); el resto sale de
   los dolores elegidos y del giro. */
export type Modulo = { id: string; label: string; detail: string; base?: boolean };

const MODULOS: Record<string, Modulo> = {
  inventario: { id: "inventario", label: "Inventario", detail: "existencias por sucursal, mínimos, alertas" },
  pedidos: { id: "pedidos", label: "Pedidos", detail: "captura única desde WhatsApp o mostrador" },
  cotizaciones: { id: "cotizaciones", label: "Cotizaciones", detail: "una sola lista de precios, folios" },
  cobranza: { id: "cobranza", label: "Cuentas por cobrar", detail: "saldos, vencimientos, recordatorios" },
  rutas: { id: "rutas", label: "Rutas y entregas", detail: "paradas en orden, evidencia de entrega" },
  produccion: { id: "produccion", label: "Producción", detail: "órdenes, insumos, tiempos" },
  clientes: { id: "clientes", label: "Clientes", detail: "historial, contactos, seguimiento" },
  reportes: { id: "reportes", label: "Reportes", detail: "cierre del día en un clic", base: true },
  usuarios: { id: "usuarios", label: "Usuarios y permisos", detail: "quién hizo qué, y cuándo", base: true },
  app: { id: "app", label: "App de campo", detail: "para choferes y vendedores, sin señal" },
};

export function derivarMapa(a: Answers): Modulo[] {
  const ids = new Set<string>();
  for (const d of a.dolores ?? []) if (MODULOS[d]) ids.add(d);
  if (a.giro === "logistica" || ids.has("rutas")) ids.add("app");
  if (a.giro === "comercio" && ids.size < 3) ids.add("inventario");
  ids.add("usuarios");
  ids.add("reportes");
  return Array.from(ids)
    .map((id) => MODULOS[id])
    .slice(0, 7);
}

/* Datos que llegan desde la calculadora (?origen=calc&preset=&personas=&horas=&costo=). */
export type Prefill = {
  origen?: string;
  preset?: string;
  personas?: number;
  horas?: number;
  costo?: number;
};

export function prefillDesdeQuery(params: URLSearchParams): { prefill: Prefill; answers: Answers } {
  const num = (k: string) => {
    const v = Number(params.get(k));
    return Number.isFinite(v) && v > 0 ? v : undefined;
  };
  const prefill: Prefill = {
    origen: params.get("origen") ?? undefined,
    preset: params.get("preset") ?? undefined,
    personas: num("personas"),
    horas: num("horas"),
    costo: num("costo"),
  };
  const answers: Answers = {};
  if (prefill.personas) {
    const p = prefill.personas;
    answers.equipo = p <= 5 ? "1-5" : p <= 15 ? "6-15" : p <= 50 ? "16-50" : "50+";
  }
  const giroPorPreset: Record<string, string> = {
    taller: "manufactura",
    distribuidora: "comercio",
    despacho: "servicios",
    comercio: "comercio",
  };
  if (prefill.preset && giroPorPreset[prefill.preset]) answers.giro = giroPorPreset[prefill.preset];
  return { prefill, answers };
}
