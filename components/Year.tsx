"use client";

import { useEffect, useState } from "react";

/* Año del pie, calculado en el cliente (Cache Components no permite
   new Date() durante el prerender). */
export default function Year({ fallback = 2026 }: { fallback?: number }) {
  const [year, setYear] = useState(fallback);
  useEffect(() => setYear(new Date().getFullYear()), []);
  return <>{year}</>;
}
