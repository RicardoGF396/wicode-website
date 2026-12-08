import type { Metadata } from "next";
import { Geist_Mono, Inter } from "next/font/google";
import FloatingDock from "@/components/FloatingDock";
import { CaosLayer } from "@/components/ModoCaos";
import Analytics from "@/components/Analytics";
import Consent from "@/components/Consent";
import TrackingCapture from "@/components/TrackingCapture";
import { siteUrl } from "@/lib/site";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
  axes: ["opsz"],
});

/* Acento monoespaciado "tipo IA": numeración editorial, etiquetas tipo prompt y datos. */
const mono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "wicode — Del caos al sistema",
    template: "%s",
  },
  description:
    "Sistemas a la medida para negocios que crecieron con Excel y WhatsApp. Ordenamos tu operación para que recuperes el control.",
  alternates: { canonical: "./" },
  openGraph: {
    type: "website",
    locale: "es_MX",
    siteName: "wicode",
    title: "wicode — Del caos al sistema",
    description:
      "Sistemas a la medida para negocios que crecieron con Excel y WhatsApp. Ordenamos tu operación para que recuperes el control.",
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es"
      className={`${inter.variable} ${mono.variable} h-full antialiased`}
    >
      <head>
        <Analytics />
      </head>
      <body className="min-h-full bg-background pb-18 text-foreground sm:pb-0">
        <TrackingCapture />
        {children}
        <CaosLayer />
        <FloatingDock />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "wicode",
              legalName: "Desarrolladora JHJ, S.A.P.I. de C.V.",
              url: siteUrl,
              email: "admin@wicode.com.mx",
              telephone: "+52 477 129 8863",
              address: { "@type": "PostalAddress", addressLocality: "León", addressRegion: "Guanajuato", addressCountry: "MX" },
              founder: { "@type": "Person", name: "Humberto Huacuja" },
            }),
          }}
        />
        <Consent />
      </body>
    </html>
  );
}
