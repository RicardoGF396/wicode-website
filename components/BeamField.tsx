"use client";

import { useEffect, useState, type InputHTMLAttributes, type TextareaHTMLAttributes } from "react";
import { BorderBeam } from "border-beam";

/* Campo de texto con "haz de luz" (border-beam, libraries.dev/beam).
   El haz recorre el contorno solo mientras el campo tiene foco; en reposo
   queda el borde normal del sitio. Se usa en el campo libre del Diagnóstico
   y en los datos de contacto. */

const RADIUS = 16;

/* `block align-top`: un input/textarea es inline-block y deja hueco de línea
   base debajo; sin esto el anillo del beam queda más alto que el campo. */
const inner =
  "block w-full align-top rounded-2xl border border-white/10 bg-[#141413] px-4 py-3.5 text-[15px] text-white placeholder:text-white/35 outline-none transition-colors focus:border-accent/40";

function Shell({
  active,
  children,
  className = "",
}: {
  active: boolean;
  children: React.ReactNode;
  className?: string;
}) {
  /* border-beam genera su CSS con valores distintos en servidor y cliente
     (brightness/glowSize), lo que rompe la hidratación. En reposo el haz es
     invisible, así que lo montamos solo en el cliente sin cambio visual. */
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  if (!mounted) return <div className={`block w-full ${className}`}>{children}</div>;
  return (
    <BorderBeam
      size="md"
      colorVariant="ocean"
      theme="dark"
      borderRadius={RADIUS}
      active={active}
      strength={1}
      brightness={1.7}
      glowSize={1.25}
      duration={2.2}
      className={`block w-full ${className}`}
    >
      {children}
    </BorderBeam>
  );
}

export function BeamInput({
  className = "",
  onFocus,
  onBlur,
  ...props
}: InputHTMLAttributes<HTMLInputElement>) {
  const [focus, setFocus] = useState(false);
  return (
    <Shell active={focus} className={className}>
      <input
        {...props}
        className={inner}
        onFocus={(e) => {
          setFocus(true);
          onFocus?.(e);
        }}
        onBlur={(e) => {
          setFocus(false);
          onBlur?.(e);
        }}
      />
    </Shell>
  );
}

export function BeamTextarea({
  className = "",
  onFocus,
  onBlur,
  ...props
}: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  const [focus, setFocus] = useState(false);
  return (
    <Shell active={focus} className={className}>
      <textarea
        {...props}
        className={`${inner} min-h-[96px] resize-none`}
        onFocus={(e) => {
          setFocus(true);
          onFocus?.(e);
        }}
        onBlur={(e) => {
          setFocus(false);
          onBlur?.(e);
        }}
      />
    </Shell>
  );
}
