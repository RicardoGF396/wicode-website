"use client";

import { useEffect, useState } from "react";

/* Banner de consentimiento mínimo (modo de consentimiento de Google).
   "Aceptar" habilita medición y pauta; "Solo necesarias" deja todo en denied.
   Solo aparece si hay GTM configurado y el visitante no ha decidido. */
export default function Consent() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!process.env.NEXT_PUBLIC_GTM_ID) return;
    try {
      if (!localStorage.getItem("wicode_consent")) setOpen(true);
    } catch {
      /* sin storage, sin banner */
    }
  }, []);

  if (!open) return null;

  const decide = (all: boolean) => {
    try {
      localStorage.setItem("wicode_consent", all ? "all" : "necessary");
    } catch {
      /* ignorar */
    }
    const w = window as unknown as { dataLayer?: unknown[] };
    w.dataLayer = w.dataLayer ?? [];
    const v = all ? "granted" : "denied";
    w.dataLayer.push([
      "consent",
      "update",
      { ad_storage: v, ad_user_data: v, ad_personalization: v, analytics_storage: v },
    ]);
    w.dataLayer.push({ event: "consent_update", consent: all ? "all" : "necessary" });
    setOpen(false);
  };

  return (
    <div
      role="dialog"
      aria-label="Cookies"
      className="fixed inset-x-4 bottom-20 z-50 mx-auto max-w-[520px] rounded-2xl border border-white/10 bg-nav p-4 text-sm shadow-[0_20px_60px_-20px_rgb(0_0_0/0.8)] sm:bottom-6 sm:left-6 sm:right-auto sm:mx-0"
    >
      <p className="text-white/75">
        Usamos cookies para medir qué funciona del sitio y de la pauta. Nada más.{" "}
        <a href="/aviso-de-privacidad" className="underline decoration-white/30 hover:text-white">
          Aviso de privacidad
        </a>
      </p>
      <div className="mt-3 flex gap-2">
        <button
          type="button"
          onClick={() => decide(true)}
          className="h-9 rounded-full bg-white px-4 text-[13px] font-medium text-[#0c0c0d] hover:bg-white/85"
        >
          Aceptar
        </button>
        <button
          type="button"
          onClick={() => decide(false)}
          className="h-9 rounded-full border border-white/20 px-4 text-[13px] font-medium text-white/80 hover:border-white/40 hover:text-white"
        >
          Solo necesarias
        </button>
      </div>
    </div>
  );
}
