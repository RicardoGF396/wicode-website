/* The wicode Lab · contenido del blog.
   Los artículos viven aquí como datos tipados con el cuerpo en markdown
   sencillo (##, párrafos, listas, > citas, **negritas**). Cuando Marketing
   mande los textos finales, se pegan en `body`; si después hay CMS o MDX,
   solo cambia la fuente. Los tres de muestra están marcados `draft`. */

import { EQUIPO, type Persona } from "./equipo";

export const CATEGORIAS = [
  "IA aplicada a negocios",
  "Tendencias tecnológicas",
  "De emprendedor a empresario",
  "Casos",
  "Detrás de cámaras",
] as const;
export type Categoria = (typeof CATEGORIAS)[number];

export type LabCover = "tiles" | "dots" | "scores";

export type Articulo = {
  slug: string;
  titulo: string;
  bajada: string;
  categoria: Categoria;
  autor: string; // slug de lib/equipo
  fecha: string; // ISO
  cover: LabCover;
  /** Foto de portada (horizontal, en /public/lab). Sin ella se usa la ilustración `cover`. */
  imagen?: string;
  /** Pie de foto bajo la portada. */
  pie?: string;
  draft?: boolean;
  destacado?: boolean;
  body: string;
};

export const ARTICULOS: Articulo[] = [
  {
    slug: "como-meter-ia-a-tu-negocio-sin-romper-lo-que-ya-funciona",
    titulo: "Cómo meter IA a tu negocio sin romper lo que ya funciona",
    bajada:
      "La IA no arregla un proceso desordenado: lo acelera. Antes de automatizar, hay que saber qué se automatiza y quién revisa.",
    categoria: "IA aplicada a negocios",
    autor: "humberto-huacuja",
    fecha: "2026-11-24",
    cover: "tiles",
    draft: true,
    destacado: true,
    body: `
Cada semana llega alguien con la misma pregunta: "¿Cómo le meto IA a mi negocio?". Y casi siempre la respuesta empieza por otra pregunta: ¿a qué parte? Porque la IA no es una capa que se pone encima de todo. Es una herramienta que hace muy bien una cosa a la vez.

## Empieza por un proceso, no por la tecnología

El error más común es comprar la herramienta primero. Un chatbot, una plataforma de "automatización", una licencia que promete todo. Después se busca dónde usarla. Funciona al revés: primero el proceso que más duele y que más se repite.

En una distribuidora con la que trabajamos, el proceso era claro: **capturar facturas de proveedores**. Una persona pasaba tres horas al día tecleando lo que ya venía escrito en un PDF. Ahí sí tiene sentido la IA: lee la factura, saca proveedor, total y fecha, y lo deja en el sistema. La persona revisa, no teclea.

## Tres preguntas antes de automatizar

- **¿Tiene volumen?** Si pasa diez veces al mes, no vale la pena. Si pasa cien veces al día, sí.
- **¿Hay datos?** La IA aprende de lo que ya existe. Si el historial vive en la cabeza de alguien, primero hay que sacarlo de ahí.
- **¿Quién revisa?** Ninguna automatización debe correr sin una persona que mire los casos raros. Al principio, revisa todo; después, solo lo que la IA marca como dudoso.

> La IA no sustituye el orden. Lo presupone.

## Conéctala a tu sistema, no a un chat suelto

Un chatbot que contesta WhatsApp pero no sabe qué hay en el inventario es un contestador caro. La diferencia entre una demo y una herramienta es la conexión: la IA tiene que leer y escribir en el mismo lugar donde vive tu operación. Si ese lugar hoy es Excel, ese es el primer problema que resolver.

## Mide desde la primera semana

Antes de arrancar, anota el número que quieres mover: horas de captura, pedidos sin contestar, errores por recaptura. Si a las dos semanas no se movió, no era el proceso correcto o no estaba bien conectado. Las dos cosas se corrigen; lo que no se corrige es no haber medido.

## Lo que sigue

Si tu operación ya tiene un sistema, el siguiente paso es elegir ese primer proceso. Si todavía vive en hojas y chats, el siguiente paso es ordenar. En los dos casos, el diagnóstico te dice por dónde.
`,
  },
  {
    slug: "el-dia-que-dejas-de-ser-el-cuello-de-botella",
    titulo: "El día que dejas de ser el cuello de botella de tu empresa",
    bajada:
      "Si todo pasa por ti, no tienes una empresa: tienes un trabajo muy demandante. Así se ve el cambio, y qué tiene que ver un sistema.",
    categoria: "De emprendedor a empresario",
    autor: "humberto-huacuja",
    fecha: "2026-11-10",
    cover: "dots",
    draft: true,
    body: `
Hay un momento en la vida de un negocio en el que el dueño es el sistema. Él sabe los precios, él autoriza los pedidos, él recuerda quién debe. Funciona, hasta que deja de funcionar: el día que se enferma, se va de viaje o simplemente ya no alcanza.

## Las señales

- Te mandan foto del pedido por WhatsApp para que lo apruebes.
- Nadie cotiza si tú no estás.
- Cerrar el mes depende de que tú te sientes a cuadrar.
- Contratas a alguien y a los tres meses sigue preguntándote todo.

Ninguna de estas es un problema de la gente. Es que la información vive en ti y no en un lugar al que el equipo pueda entrar.

## El cambio no es delegar, es documentar

Delegar sin sistema es pasarle el caos a otra persona. Lo que cambia la jugada es que el proceso exista fuera de tu cabeza: qué pasa cuando entra un pedido, quién lo surte, cuándo se cobra. Eso se puede escribir en un papel. Pero un papel no avisa cuando algo se sale del camino.

> Un sistema es el proceso escrito que además se ejecuta solo.

## Qué cambia cuando hay sistema

El vendedor ve el precio sin preguntar. El almacén ve el pedido sin que se lo reenvíen. Tú ves el cierre del día sin cuadrar nada. Y lo más importante: cuando alguien nuevo entra, el sistema le enseña cómo se hacen las cosas aquí.

## Por dónde empezar

No por todo. Por el proceso donde más veces al día eres el cuello de botella. En la mayoría de los negocios con los que trabajamos es uno de estos tres: pedidos, cotizaciones o cobranza. Se ordena ese, se mide, y después el siguiente.
`,
  },
  {
    slug: "que-tan-ordenado-esta-tu-negocio-asi-lo-medimos",
    titulo: "¿Qué tan ordenado está tu negocio? Así lo medimos",
    bajada:
      "Detrás del Diagnóstico wicode hay una idea simple: el desorden se puede contar. Esto es lo que miramos en la primera cita.",
    categoria: "Detrás de cámaras",
    autor: "humberto-huacuja",
    fecha: "2026-10-28",
    cover: "scores",
    draft: true,
    body: `
Cuando alguien nos dice "tengo mucho desorden", la siguiente pregunta siempre es: ¿cuánto? No para juzgar, sino porque lo que se mide se puede ordenar. Así es como lo medimos en la cita 1.

## Tres números que casi siempre salen

- **Recapturas.** Cuántas veces el mismo dato se teclea en lugares distintos: el pedido en el chat, luego en Excel, luego en la factura. Tres capturas del mismo pedido son dos oportunidades de error.
- **Versiones.** Cuántos archivos distintos dicen ser "el inventario". Si hay más de uno, nadie sabe cuál es el bueno.
- **Tiempo de cierre.** Cuántos días pasan entre que termina el mes y sabes cómo te fue.

## El mapa

Con eso dibujamos lo que llamamos el Mapa de orden: los módulos que hoy viven sueltos (inventario, pedidos, cobranza, rutas) y cómo se verían conectados a un solo sistema. No es una propuesta todavía. Es una foto de la operación como podría ser.

> No construimos todo el mapa. Construimos el módulo que más duele, y medimos.

## Qué no medimos

No medimos cuánta tecnología tienes. Hemos visto negocios con ERP carísimo y la operación en libretas, y negocios con una hoja de cálculo muy bien llevada. El orden no es la herramienta: es que el dato viva en un solo lugar y todos lo vean igual.

## Hazlo tú

El Diagnóstico del sitio hace una versión corta de esto en dos minutos. Te manda el mapa y, si quieres, agendamos la cita 1 para revisarlo juntos.
`,
  },
];

export function getArticulo(slug: string) {
  return ARTICULOS.find((a) => a.slug === slug);
}

export function getAutor(slug: string): Persona | undefined {
  return EQUIPO.find((p) => p.slug === slug);
}

export const ARTICULOS_RECIENTES = [...ARTICULOS].sort((a, b) => (a.fecha < b.fecha ? 1 : -1));

export function relacionados(a: Articulo, n = 3) {
  const same = ARTICULOS.filter((x) => x.slug !== a.slug && x.categoria === a.categoria);
  const rest = ARTICULOS.filter((x) => x.slug !== a.slug && x.categoria !== a.categoria);
  return [...same, ...rest].slice(0, n);
}

/* ---- cuerpo en markdown sencillo → bloques ---- */
export type Bloque =
  | { t: "h2"; id: string; text: string }
  | { t: "p"; text: string }
  | { t: "ul"; items: string[] }
  | { t: "quote"; text: string };

export function slugify(s: string) {
  return s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export function parseBody(body: string): Bloque[] {
  const lines = body.split("\n");
  const out: Bloque[] = [];
  let para: string[] = [];
  let list: string[] = [];
  const flushP = () => {
    if (para.length) out.push({ t: "p", text: para.join(" ") });
    para = [];
  };
  const flushL = () => {
    if (list.length) out.push({ t: "ul", items: list });
    list = [];
  };
  for (const raw of lines) {
    const line = raw.trim();
    if (!line) {
      flushP();
      flushL();
      continue;
    }
    if (line.startsWith("## ")) {
      flushP();
      flushL();
      const text = line.slice(3).trim();
      out.push({ t: "h2", id: slugify(text), text });
    } else if (line.startsWith("> ")) {
      flushP();
      flushL();
      out.push({ t: "quote", text: line.slice(2).trim() });
    } else if (line.startsWith("- ")) {
      flushP();
      list.push(line.slice(2).trim());
    } else {
      flushL();
      para.push(line);
    }
  }
  flushP();
  flushL();
  return out;
}

const palabras = (s: string) => s.replace(/[#>*-]/g, " ").split(/\s+/).filter(Boolean).length;

/* Índice del artículo: cada sección (##) con sus minutos de lectura. La
   introducción antes del primer ## se suma a la primera sección. */
export function indice(a: Articulo) {
  const out: { id: string; text: string; min: number; words: number }[] = [];
  let intro = 0;
  for (const b of parseBody(a.body)) {
    const w = b.t === "ul" ? b.items.reduce((n, it) => n + palabras(it), 0) : palabras(b.text);
    if (b.t === "h2") out.push({ id: b.id, text: b.text, min: 0, words: out.length ? 0 : intro });
    else if (out.length) out[out.length - 1].words += w;
    else intro += w;
  }
  return out.map(({ words, ...h }) => ({ ...h, min: Math.max(1, Math.round(words / 200)) }));
}

export function minutosLectura(a: Articulo) {
  const words = a.body.replace(/[#>*-]/g, " ").split(/\s+/).filter(Boolean).length;
  return Math.max(2, Math.round(words / 200));
}

/* Texto plano del artículo (para el resumen con IA y el fallback). */
export function textoPlano(a: Articulo) {
  return parseBody(a.body)
    .map((b) => (b.t === "ul" ? b.items.map((i) => i.replace(/\.+$/, "") + ".").join(" ") : b.text))
    .join("\n")
    .replace(/\*\*/g, "");
}

export function fechaLarga(iso: string) {
  return new Date(iso + "T12:00:00").toLocaleDateString("es-MX", { day: "numeric", month: "long", year: "numeric" });
}
