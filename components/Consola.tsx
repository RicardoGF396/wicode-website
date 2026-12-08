import Prompt from "./Prompt";

/* Ventana de terminal: barra con los tres botones y el título, fondo negro y
   el comando fijo arriba; debajo, las líneas de Prompt se escriben en vivo. */
export default function Consola({
  titulo = "wi — zsh",
  comando,
  lines,
  loop = false,
  className = "",
}: {
  titulo?: string;
  comando: string;
  lines: string[];
  loop?: boolean;
  className?: string;
}) {
  return (
    <div
      className={`overflow-hidden rounded-[14px] border border-white/[0.12] bg-[#060606]/90 shadow-[0_30px_80px_-30px_rgb(0_0_0/0.9)] backdrop-blur-md ${className}`}
    >
      <div className="relative flex h-9 items-center border-b border-white/[0.08] bg-white/[0.04] px-3.5">
        <span className="flex gap-1.5" aria-hidden>
          <span className="size-[11px] rounded-full bg-[#ff5f57]" />
          <span className="size-[11px] rounded-full bg-[#febc2e]" />
          <span className="size-[11px] rounded-full bg-[#28c840]" />
        </span>
        <span className="pointer-events-none absolute inset-x-0 text-center font-mono text-[11px] text-white/40">{titulo}</span>
      </div>
      <div className="min-h-[148px] px-4 py-3.5">
        <p className="font-mono text-[13px] leading-7 text-white/90">
          <span className="text-[#28c840]">➜</span> <span className="text-accent">~</span> {comando}
        </p>
        <Prompt lines={lines} loop={loop} />
      </div>
    </div>
  );
}
