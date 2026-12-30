import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { CASOS, getCaso } from "@/lib/casos";

/* Imagen al compartir un caso: nombre del cliente, sector y tipo, con su
   portada (`imagen` en lib/casos.ts) como tarjeta a la derecha si la tiene. */

export const alt = "Caso de wicode";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return CASOS.map((c) => ({ slug: c.slug }));
}

const isotipo = `data:image/png;base64,${await readFile(join(process.cwd(), "public/brand/isotipo.png"), "base64")}`;

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const caso = getCaso((await params).slug);
  const cliente = caso?.cliente ?? "wicode";
  const portada = caso?.imagen
    ? `data:image/jpeg;base64,${await readFile(join(process.cwd(), "public", caso.imagen), "base64")}`
    : null;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          gap: 56,
          padding: "0 64px",
          background: "#0a0a09",
          backgroundImage: "radial-gradient(circle at 85% 20%, rgba(33,56,210,0.35), rgba(10,10,9,0) 55%)",
          color: "#f6f5f2",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
          <img src={isotipo} width={72} height={72} style={{ borderRadius: 18 }} alt="" />
          <div style={{ display: "flex", marginTop: 36, fontSize: 24, color: "#8fb4ff", letterSpacing: 3, textTransform: "uppercase" }}>
            Caso · {caso?.sector ?? "wicode"}
          </div>
          <div style={{ display: "flex", marginTop: 14, fontSize: cliente.length > 14 ? 60 : 76, letterSpacing: -2, lineHeight: 1.02 }}>
            {cliente}
          </div>
          <div style={{ display: "flex", marginTop: 18, fontSize: 28, color: "rgba(246,245,242,0.65)" }}>{caso?.tipo ?? ""}</div>
          <div style={{ display: "flex", marginTop: 40, fontSize: 24, color: "rgba(246,245,242,0.4)" }}>wicode.com.mx/casos</div>
        </div>
        {portada && (
          <div style={{ display: "flex", width: 520, height: 306, borderRadius: 28, overflow: "hidden", border: "1px solid rgba(255,255,255,0.12)" }}>
            <img src={portada} width={520} height={306} style={{ objectFit: "cover" }} alt="" />
          </div>
        )}
      </div>
    ),
    size,
  );
}
