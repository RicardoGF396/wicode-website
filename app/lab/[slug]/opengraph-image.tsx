import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ARTICULOS, getArticulo, getAutor } from "@/lib/lab";
import { WICODE_LOGO_PATHS, WICODE_LOGO_VIEWBOX } from "@/lib/wicodeLogo";

/* Imagen para compartir de cada artículo del Lab (WhatsApp, Facebook,
   LinkedIn). Si el artículo tiene portada (`imagen` en lib/lab.ts), esa
   portada es la imagen para compartir; si no, se genera una con el design
   system: fondo oscuro, categoría en azul, título y logo. */

export const alt = "The wicode Lab";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return ARTICULOS.map((a) => ({ slug: a.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const a = getArticulo((await params).slug);
  const titulo = a?.titulo ?? "The wicode Lab";

  /* Portada real: se usa tal cual, recortada a 1200×630. */
  if (a?.imagen) {
    const ext = a.imagen.split(".").pop()?.toLowerCase() === "png" ? "png" : "jpeg";
    const data = await readFile(join(process.cwd(), "public", a.imagen), "base64");
    return new ImageResponse(
      (
        // eslint-disable-next-line @next/next/no-img-element -- ImageResponse solo acepta <img>
        <img
          src={`data:image/${ext};base64,${data}`}
          width={size.width}
          height={size.height}
          style={{ objectFit: "cover" }}
          alt={titulo}
        />
      ),
      size,
    );
  }

  const autor = a ? getAutor(a.autor)?.nombre : undefined;
  const largo = titulo.length > 60;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#0a0a09",
          color: "#f6f5f2",
          padding: "72px 80px",
          borderTop: "6px solid #5c9dff",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 26 }}>
          <span style={{ color: "#5c9dff", letterSpacing: 4, textTransform: "uppercase" }}>The wicode Lab</span>
          {a && <span style={{ color: "rgba(246,245,242,0.45)" }}>· {a.categoria}</span>}
        </div>

        <div
          style={{
            display: "flex",
            fontSize: largo ? 60 : 72,
            lineHeight: 1.08,
            letterSpacing: -2,
            maxWidth: 1000,
          }}
        >
          {titulo}
        </div>

        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <svg width="190" height="44" viewBox={WICODE_LOGO_VIEWBOX} fill="#f6f5f2">
            {WICODE_LOGO_PATHS.map((d) => (
              <path key={d.slice(0, 16)} d={d} />
            ))}
          </svg>
          <span style={{ fontSize: 24, color: "rgba(246,245,242,0.5)" }}>
            {autor ? `${autor} · ` : ""}wicode.com.mx
          </span>
        </div>
      </div>
    ),
    size,
  );
}
