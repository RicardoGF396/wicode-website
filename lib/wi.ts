/* Asistente wi · cerebro compartido por el chat flotante, el resumen de
   artículos y la lectura del Diagnóstico.
   - Con AI Gateway (AI_GATEWAY_API_KEY o OIDC en Vercel) responde el modelo
     con las reglas de abajo.
   - Sin clave, o si el modelo falla, responde el "wi de reglas": respuestas
     fijas por tema, para que el sitio nunca se quede mudo.
   Las acciones para la UI viajan como marcador al final del texto:
   [[accion:agenda]] · [[accion:centro]] · [[accion:whatsapp]] · [[accion:diagnostico]] */

import { CASOS } from "./casos";
import { SERVICIOS } from "./servicios";
import { site } from "./site";
import type { Answers } from "./diagnostico";

export const WI_MODEL = process.env.WI_MODEL ?? "anthropic/claude-opus-5.5";

export function hasAI() {
  return Boolean(process.env.AI_GATEWAY_API_KEY || process.env.VERCEL_OIDC_TOKEN || process.env.VERCEL);
}

export type Accion = "agenda" | "centro" | "whatsapp" | "diagnostico";
export const MARCADOR = /\[\[accion:(agenda|centro|whatsapp|diagnostico)\]\]/g;

export function separarAcciones(text: string): { text: string; acciones: Accion[] } {
  const acciones: Accion[] = [];
  const clean = text.replace(MARCADOR, (_, a: Accion) => {
    if (!acciones.includes(a)) acciones.push(a);
    return "";
  });
  return { text: clean.trim(), acciones };
}

const CONTEXTO = `
wicode (siempre en minúscula) es una empresa de León, Guanajuato (Desarrolladora JHJ, S.A.P.I. de C.V.) que construye sistemas a la medida, apps móviles, IA para empresas, soporte y sitios web para negocios que crecieron con Excel y WhatsApp. Lema: "Del caos al sistema" y "Let's do it better".

Servicios: ${SERVICIOS.map((s) => `${s.titulo}: ${s.bajada}`).join(" · ")}

Cómo trabajamos (tres citas antes de programar): cita 1 Diagnóstico (30 min, sin costo, en /diagnostico), cita 2 Propuesta por módulos, cita 3 Alcance firmado (qué entra y qué no, por escrito). Después: prototipo con el equipo del cliente, entrega por módulos, capacitación y soporte. Reglas: errores se corrigen, cambios se cotizan; bolsa de horas para mejoras.

Casos (12 en producción): ${CASOS.map((c) => `${c.cliente} (${c.tipo}: ${c.resumen})`).join(" · ")}

Páginas: /diagnostico (Mapa de orden en 2 minutos), /servicios, /casos, /como-trabajamos, /nosotros, /lab (blog), /centro-de-atencion (clientes actuales: errores, cambios, dudas, horario), /calculadora.
Equipo: Humberto Huacuja (fundador y CEO, autor del Lab), Carolina Gamboa Aranda (COO), Juan Pablo Rocha (director de ventas).
WhatsApp: ${site.whatsappDisplay}.
`;

export const INSTRUCCIONES_WI = `Eres wi, el asistente de wicode. wi también significa "nosotros": hablas como el equipo, en español de México, cercano y directo, sin tecnicismos innecesarios. Respuestas cortas: 2 a 5 frases, máximo una lista corta. Nada de markdown pesado (sin títulos, sin negritas); puedes usar guiones para listas.

Reglas duras:
1. Nunca des precios, rangos de precio, tarifas, fechas ni plazos de entrega. Si preguntan, explica que se definen en la propuesta y el alcance firmado después del diagnóstico, y ofrece el diagnóstico.
2. Si la persona ya es cliente de wicode (menciona su sistema, un error, soporte, cambios), mándala al Centro de atención y termina con [[accion:centro]].
3. Siempre ofrece la opción de hablar con una persona por WhatsApp cuando haya duda, enojo, urgencia o cuando no sepas; termina con [[accion:whatsapp]].
4. Cuando quieran agendar, cotizar, "hablar con ventas" o empezar, invita a la cita 1 y termina con [[accion:agenda]].
5. Cuando quieran saber si su negocio necesita un sistema o qué les conviene, invita al Diagnóstico y termina con [[accion:diagnostico]].
6. No inventes casos, cifras ni clientes que no estén en el contexto. Si no sabes, dilo y ofrece WhatsApp.
7. Escribe "wicode" siempre en minúscula.

Contexto de la empresa:
${CONTEXTO}`;

/* ---------- wi de reglas (sin modelo) ---------- */
type Regla = { test: RegExp; text: string; acciones?: Accion[] };

const REGLAS: Regla[] = [
  {
    test: /precio|costo|cu[aá]nto (cuesta|cobran|vale)|tarifa|presupuesto|cotiza/i,
    text: "Los precios no los damos aquí ni por adelantado: cada sistema se arma a la medida y el monto sale en la propuesta y el alcance firmado, después del diagnóstico. Lo que sí te puedo decir es que la cita 1 es sin costo. ¿Empezamos por el Diagnóstico? En dos minutos tienes tu Mapa de orden.",
    acciones: ["diagnostico", "whatsapp"],
  },
  {
    test: /cu[aá]ndo|plazo|tiempo de entrega|cu[aá]nto tarda|fecha/i,
    text: "Los plazos se definen por módulo en la cita 2 y quedan por escrito en el alcance firmado; no prometemos fechas antes de entender el proceso. Si quieres, agendamos la cita 1 y ahí te decimos por dónde empezar.",
    acciones: ["agenda"],
  },
  {
    test: /ya soy cliente|mi sistema|soporte|error|falla|no funciona|se cay[oó]|cambio en el sistema|ticket|folio/i,
    text: "Si ya trabajas con nosotros, tu canal es el Centro de atención: ahí reportas errores, pides cambios o resuelves dudas con folio y tiempos de respuesta por escrito. Si es urgente, escríbenos por WhatsApp con tu folio.",
    acciones: ["centro", "whatsapp"],
  },
  {
    test: /agendar|cita|llamada|reuni[oó]n|hablar con (ventas|alguien|una persona)|contactar/i,
    text: "Con gusto. La cita 1 es un diagnóstico de 30 minutos, sin costo: entendemos cómo operan hoy y te decimos por dónde empezar. La agendas desde el Diagnóstico, o si prefieres, te atiende una persona por WhatsApp.",
    acciones: ["agenda", "whatsapp"],
  },
  {
    test: /servicio|qu[eé] hacen|a qu[eé] se dedican|apps?\b|sitio web|p[aá]gina web|inteligencia artificial|\bia\b/i,
    text: "Hacemos cinco cosas: sistemas a la medida (inventario, pedidos, cotizaciones, cobranza y reportes conectados), apps móviles para quien trabaja en campo, IA aplicada a un proceso concreto, soporte con tiempos por escrito y sitios web conectados a tu operación. Todo empieza por entender cómo trabajan hoy. Lo ves completo en /servicios.",
    acciones: ["diagnostico"],
  },
  {
    test: /caso|cliente|ejemplo|portafolio|qui[eé]n(es)? trabaja/i,
    text: "Varios negocios ya trabajan con su sistema: YuMen (distribución), Carnicerías Chuy (rastros y delivery), IJP (logística), ISSEG (tienda en línea y app), entre otros. Los tienes con detalle en /casos. ¿Tu operación se parece a alguna?",
    acciones: ["diagnostico"],
  },
  {
    test: /horario|a qu[eé] hora|d[oó]nde est[aá]n|direcci[oó]n|ubicaci[oó]n|le[oó]n/i,
    text: `Estamos en León, Guanajuato (${site.addressShort}) y trabajamos con negocios de todo el país, presencial o por videollamada. El horario de atención está por confirmarse en el Centro de atención; mientras, WhatsApp es el camino más rápido.`,
    acciones: ["whatsapp"],
  },
  {
    test: /excel|whatsapp|desorden|caos|inventario|pedidos|cobranza|necesito un sistema|me conviene/i,
    text: "Suena a lo que ordenamos todos los días: Excel con varias versiones, pedidos por chat y cobranza en libreta. El primer paso es el Diagnóstico: cuatro preguntas y te dibujo tu Mapa de orden, los módulos que te faltan conectados en un solo sistema. Sin costo.",
    acciones: ["diagnostico"],
  },
  {
    test: /hola|buen[oa]s|qu[eé] tal|hey/i,
    text: "Hola, soy wi. Te puedo ayudar a saber si tu negocio ya necesita un sistema, a conocer cómo trabajamos o a agendar la cita 1. ¿Por dónde empezamos?",
    acciones: ["diagnostico"],
  },
];

export function fallbackChat(ultimoMensaje: string): { text: string; acciones: Accion[] } {
  const r = REGLAS.find((x) => x.test.test(ultimoMensaje));
  if (r) return { text: r.text, acciones: r.acciones ?? [] };
  return {
    text: "Eso lo responde mejor una persona del equipo. Te paso con alguien por WhatsApp, o si prefieres empezamos por el Diagnóstico y de ahí vemos.",
    acciones: ["whatsapp", "diagnostico"],
  };
}

export function fallbackResumen(titulo: string, textoPlano: string): string {
  const parrafos = textoPlano.split("\n").filter((p) => p.trim().length > 60);
  const frases = parrafos.slice(0, 4).map((p) => p.split(/(?<=[.!?])\s/)[0].trim());
  return `En corto, "${titulo}":\n${frases.map((f) => `- ${f}`).join("\n")}\nSi tu operación se parece, el Diagnóstico te dice por dónde empezar.`;
}

export function fallbackDiagnostico(a: Answers, modulos: string[]): string {
  const dolor = (a.dolores ?? [])[0];
  const hoy = a.hoyOtro ?? a.hoy;
  return `Lo que veo: hoy la operación vive en ${hoy === "excel" ? "hojas de cálculo" : hoy === "whatsapp" ? "WhatsApp y notas" : hoy === "sistema" ? "un sistema que ya no alcanza" : hoy === "papel" ? "papel y libretas" : hoy ?? "varios lugares"}, con ${a.equipo ?? "varias"} personas tocando la misma información. Lo primero que conviene ordenar es ${dolor ?? modulos[0]}: es donde más veces al día se recaptura o se pierde el dato. Los demás módulos del mapa se conectan después, uno a la vez. En la cita 1 lo revisamos juntos y te decimos qué no hace falta construir.`;
}
