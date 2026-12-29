"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { captureAttribution, track } from "@/lib/tracking";

/* Monta una vez en el layout:
   - guarda UTM/gclid/fbclid de la URL de llegada;
   - "click_whatsapp": cualquier enlace a wa.me (botón flotante, cierre, wi…);
   - "view_content": al abrir /casos/[cliente] o /servicios.
   Los nombres de evento y su equivalencia en Meta/GA4 están en docs/eventos.md. */
export default function TrackingCapture() {
  const pathname = usePathname();

  useEffect(() => {
    captureAttribution();
  }, []);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.("a[href*='wa.me']");
      if (a) track("click_whatsapp", { page: window.location.pathname });
    };
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);

  useEffect(() => {
    if (!pathname) return;
    const caso = pathname.match(/^\/casos\/([^/]+)/);
    if (caso) track("view_content", { tipo: "caso", slug: caso[1] });
    else if (pathname.startsWith("/servicios")) track("view_content", { tipo: "servicio" });
  }, [pathname]);

  return null;
}
