import Reveal from "./Reveal";

/* Encabezado de sección: etiqueta corta opcional, titular grande en blanco
   (Inter Display) y bajada. Por regla de la casa va centrado y sin
   numeración en mono; `align="left"` solo para encabezados que viven en una
   columna junto a otro contenido. */
export default function SectionHeader({
  eyebrow,
  title,
  description,
  align = "center",
  as: Titulo = "h2",
  className = "",
}: {
  eyebrow?: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  align?: "left" | "center";
  /** "h1" cuando el encabezado abre la página. */
  as?: "h1" | "h2";
  className?: string;
}) {
  const center = align === "center";
  return (
    <Reveal
      className={`flex flex-col ${center ? "mx-auto items-center text-center" : "items-start text-left"} ${className}`}
    >
      {eyebrow && <p className="text-[15px] font-medium text-white/45">{eyebrow}</p>}
      <Titulo
        className={`font-display max-w-[22ch] leading-[1.05] font-medium text-balance text-white ${
          Titulo === "h1"
            ? "text-[clamp(2.6rem,6vw,4.8rem)] leading-[1.02] tracking-[-0.04em]"
            : "text-[clamp(2rem,4.4vw,3.6rem)] tracking-[-0.035em]"
        } ${eyebrow ? "mt-3" : ""}`}
      >
        {title}
      </Titulo>
      {description && (
        <p className="mt-5 max-w-[40rem] text-[clamp(1rem,1.2vw,1.125rem)] leading-relaxed text-white/55 text-balance">
          {description}
        </p>
      )}
    </Reveal>
  );
}
