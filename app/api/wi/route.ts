import { streamText } from "ai";
import {
  INSTRUCCIONES_WI,
  WI_MODEL,
  fallbackChat,
  fallbackDiagnostico,
  fallbackResumen,
  hasAI,
} from "@/lib/wi";
import { getArticulo, textoPlano } from "@/lib/lab";
import { derivarMapa, type Answers } from "@/lib/diagnostico";

/* POST /api/wi · modos:
   - chat        { messages: [{role, content}] }
   - resumen     { slug }
   - diagnostico { answers, empresa? }
   Responde texto plano en streaming. Con AI Gateway usa el modelo; sin clave
   o si falla antes de emitir, responde el wi de reglas. */

type Msg = { role: "user" | "assistant"; content: string };
type Body =
  | { mode: "chat"; messages: Msg[]; page?: string }
  | { mode: "resumen"; slug: string }
  | { mode: "diagnostico"; answers: Answers; empresa?: string };

const enc = new TextEncoder();

function streamTexto(text: string, delay = 12) {
  const words = text.split(/(\s+)/);
  return new Response(
    new ReadableStream({
      async start(c) {
        for (const w of words) {
          c.enqueue(enc.encode(w));
          if (w.trim()) await new Promise((r) => setTimeout(r, delay));
        }
        c.close();
      },
    }),
    { headers: { "content-type": "text/plain; charset=utf-8", "x-wi": "reglas" } },
  );
}

export async function POST(req: Request) {
  let body: Body;
  try {
    body = (await req.json()) as Body;
  } catch {
    return new Response("json", { status: 400 });
  }

  /* ---- armar prompt y respaldo según el modo ---- */
  let instructions = INSTRUCCIONES_WI;
  let messages: Msg[] = [];
  let respaldo = "";

  if (body.mode === "chat") {
    messages = (body.messages ?? []).slice(-12).filter((m) => m.content?.trim());
    if (!messages.length) return new Response("messages", { status: 400 });
    const fb = fallbackChat(messages[messages.length - 1].content);
    respaldo = fb.text + " " + fb.acciones.map((a) => `[[accion:${a}]]`).join("");
    if (body.page) instructions += `\nLa persona está en la página ${body.page}.`;
  } else if (body.mode === "resumen") {
    const a = getArticulo(body.slug);
    if (!a) return new Response("slug", { status: 404 });
    const texto = textoPlano(a);
    instructions += `\nTarea: resume el artículo del Lab en 3 o 4 viñetas cortas (guion al inicio), en el tono de wi, y cierra con una línea que invite al Diagnóstico. Sin marcadores de acción.`;
    messages = [{ role: "user", content: `Artículo "${a.titulo}":\n\n${texto}` }];
    respaldo = fallbackResumen(a.titulo, texto);
  } else if (body.mode === "diagnostico") {
    const modulos = derivarMapa(body.answers).map((m) => m.label);
    instructions += `\nTarea: lee las respuestas del Diagnóstico y escribe 3 o 4 frases para la persona: qué ves en su operación, cuál módulo conviene ordenar primero y por qué, y que en la cita 1 lo revisan juntos. Sin precios, sin plazos, sin marcadores de acción, sin listas.`;
    messages = [
      {
        role: "user",
        content: `Negocio: ${body.empresa ?? "sin nombre"}. Respuestas: ${JSON.stringify(body.answers)}. Módulos del mapa: ${modulos.join(", ")}.`,
      },
    ];
    respaldo = fallbackDiagnostico(body.answers, modulos);
  } else {
    return new Response("mode", { status: 400 });
  }

  /* El chat usa las respuestas por defecto (reglas) hasta que se active la
     IA con WI_CHAT_IA=1. El resumen de artículos y la lectura del Diagnóstico
     sí usan el modelo cuando hay AI Gateway. */
  const chatConIA = process.env.WI_CHAT_IA === "1";
  if (body.mode === "chat" && !chatConIA) return streamTexto(respaldo);
  if (!hasAI()) return streamTexto(respaldo);

  /* ---- modelo vía AI Gateway; si falla antes de emitir, respaldo ---- */
  try {
    const result = streamText({
      model: WI_MODEL,
      instructions,
      messages,
      maxOutputTokens: 600,
      onError: ({ error }) => console.error("[wi] modelo", error instanceof Error ? error.message : error),
    });
    let emitted = false;
    const stream = new ReadableStream({
      async start(c) {
        try {
          for await (const part of result.textStream) {
            emitted = true;
            c.enqueue(enc.encode(part));
          }
        } catch (e) {
          console.error("[wi] modelo falló", e);
        }
        /* el SDK cierra el stream sin lanzar cuando el modelo falla: si no
           llegó nada, responde el wi de reglas */
        if (!emitted) c.enqueue(enc.encode(respaldo));
        c.close();
      },
    });
    return new Response(stream, { headers: { "content-type": "text/plain; charset=utf-8", "x-wi": "modelo" } });
  } catch (e) {
    console.error("[wi] no se pudo iniciar el modelo", e);
    return streamTexto(respaldo);
  }
}
