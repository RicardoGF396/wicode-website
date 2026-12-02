/* Cliente del endpoint /api/wi: lee el stream de texto y separa los
   marcadores de acción al final. */
import { separarAcciones, type Accion } from "./wi";

export async function pedirWi(
  payload: Record<string, unknown>,
  onText: (texto: string) => void,
  signal?: AbortSignal,
): Promise<{ text: string; acciones: Accion[]; via: string }> {
  const res = await fetch("/api/wi", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(payload),
    signal,
  });
  if (!res.ok || !res.body) throw new Error(String(res.status));
  const via = res.headers.get("x-wi") ?? "";
  const reader = res.body.getReader();
  const dec = new TextDecoder();
  let acc = "";
  for (;;) {
    const { value, done } = await reader.read();
    if (done) break;
    acc += dec.decode(value, { stream: true });
    onText(separarAcciones(acc).text);
  }
  const out = separarAcciones(acc);
  onText(out.text);
  return { ...out, via };
}
