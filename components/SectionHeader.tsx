import Reveal from "./Reveal";

/* Encabezado de sección: numeración editorial en mono (acento "tipo IA"),
   etiqueta corta, titular Inter Display y bajada. */
export default function SectionHeader({
  number,
  eyebrow,
  title,
  description,
  align = "left",
  className = "",
}: {
  /** numeración editorial, en mono */
  number?: string;
  eyebrow?: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  align?: "left" | "center";
  className?: string;
}) {
  const center = align === "center";
  return (
    <Reveal
      className={`flex flex-col ${center ? "items-center text-center" : "items-start text-left"} ${className}`}
    >
      {(eyebrow || number) && (
        <p className="flex items-center gap-3 text-[15px] font-medium text-white/45">
          {number && <span className="font-mono text-xs tracking-[0.18em] text-accent">{number}</span>}
          {eyebrow}
        </p>
      )}
      <h2 className="font-display mt-3 max-w-[22ch] text-[clamp(2rem,4.4vw,3.6rem)] leading-[1.05] font-medium tracking-[-0.035em] text-balance">
        {title}
      </h2>
      {description && (
        <p className="mt-5 max-w-[40rem] text-[clamp(1rem,1.2vw,1.125rem)] leading-relaxed text-white/55 text-balance">
          {description}
        </p>
      )}
    </Reveal>
  );
}
