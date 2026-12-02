/* Retrato del equipo: foto (B/N con tratamiento azul) o iniciales mientras
   llegan las fotos de diciembre. */
export default function Avatar({
  iniciales,
  foto,
  nombre,
  size = "md",
}: {
  iniciales: string;
  foto: string | null;
  nombre: string;
  size?: "md" | "lg";
}) {
  const cls = size === "lg" ? "size-40 text-4xl rounded-[28px]" : "size-20 text-xl rounded-2xl";
  if (foto) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img src={foto} alt={nombre} className={`${cls} object-cover grayscale [filter:grayscale(1)_sepia(0.2)_hue-rotate(180deg)_saturate(1.4)]`} />
    );
  }
  return (
    <div
      aria-hidden
      className={`${cls} grid place-items-center bg-[linear-gradient(135deg,#1b2a4a,#0f1626)] font-mono font-medium text-accent ring-1 ring-accent/25`}
    >
      {iniciales}
    </div>
  );
}
