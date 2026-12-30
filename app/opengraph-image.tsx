import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { WICODE_LOGO_PATHS, WICODE_LOGO_VIEWBOX } from "@/lib/wicodeLogo";

/* Imagen de portada al compartir el sitio (WhatsApp, Facebook, LinkedIn…).
   La heredan todas las páginas que no tienen la suya (los artículos del Lab
   y los casos tienen la propia). Lo importante va al centro: WhatsApp a veces
   la recorta en cuadrado. */

export const alt = "wicode — Del caos al sistema";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const isotipo = `data:image/png;base64,${await readFile(join(process.cwd(), "public/brand/isotipo.png"), "base64")}`;

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "#0a0a09",
          backgroundImage: "radial-gradient(circle at 50% 38%, rgba(33,56,210,0.45), rgba(10,10,9,0) 60%)",
          color: "#f6f5f2",
          textAlign: "center",
        }}
      >
        <img src={isotipo} width={150} height={150} style={{ borderRadius: 36 }} alt="" />
        <div style={{ display: "flex", marginTop: 40, fontSize: 84, letterSpacing: -3, lineHeight: 1 }}>Del caos al sistema.</div>
        <div style={{ display: "flex", marginTop: 26, fontSize: 30, color: "rgba(246,245,242,0.62)", maxWidth: 1060 }}>
          Sistemas a la medida para negocios que crecieron con Excel y WhatsApp.
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 18, marginTop: 48 }}>
          <svg width="150" height="35" viewBox={WICODE_LOGO_VIEWBOX} fill="#f6f5f2">
            {WICODE_LOGO_PATHS.map((d) => (
              <path key={d.slice(0, 16)} d={d} />
            ))}
          </svg>
          <span style={{ fontSize: 26, color: "rgba(246,245,242,0.45)" }}>· wicode.com.mx</span>
        </div>
      </div>
    ),
    size,
  );
}
