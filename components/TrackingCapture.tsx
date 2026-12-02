"use client";

import { useEffect } from "react";
import { captureAttribution } from "@/lib/tracking";

/* Monta una vez en el layout: guarda UTM/gclid/fbclid de la URL de llegada. */
export default function TrackingCapture() {
  useEffect(() => {
    captureAttribution();
  }, []);
  return null;
}
