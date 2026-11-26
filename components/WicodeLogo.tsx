import { WICODE_LOGO_PATHS, WICODE_LOGO_VIEWBOX } from "@/lib/wicodeLogo";

/* Wordmark oficial de wicode (hereda el color vía currentColor) */
export default function WicodeLogo({
  className = "h-5 w-auto",
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox={WICODE_LOGO_VIEWBOX}
      fill="currentColor"
      role="img"
      aria-label="wicode"
      className={className}
    >
      {WICODE_LOGO_PATHS.map((d, i) => (
        <path key={i} d={d} />
      ))}
    </svg>
  );
}
