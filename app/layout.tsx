import type { Metadata } from "next";
import { Geist_Mono, Inter } from "next/font/google";
import FloatingDock from "@/components/FloatingDock";
import { CaosLayer } from "@/components/ModoCaos";
import Analytics from "@/components/Analytics";
import Consent from "@/components/Consent";
import TrackingCapture from "@/components/TrackingCapture";
import { site, siteUrl } from "@/lib/site";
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
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es-MX"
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
              "@graph": [
                {
                  "@type": ["Organization", "ProfessionalService"],
                  "@id": `${siteUrl}/#organizacion`,
                  name: "wicode",
                  legalName: "Desarrolladora JHJ, S.A.P.I. de C.V.",
                  description:
                    "Sistemas a la medida, apps móviles e IA para negocios que crecieron con Excel y WhatsApp.",
                  url: siteUrl,
                  logo: `${siteUrl}/icon-512.png`,
                  image: `${siteUrl}/opengraph-image`,
                  email: "admin@wicode.com.mx",
                  telephone: "+52 477 129 8863",
                  address: {
                    "@type": "PostalAddress",
                    streetAddress: "Blvd. Campestre #225, Bosques del Refugio",
                    postalCode: "37156",
                    addressLocality: "León",
                    addressRegion: "Guanajuato",
                    addressCountry: "MX",
                  },
                  areaServed: { "@type": "Country", name: "México" },
                  founder: { "@type": "Person", name: "Humberto Huacuja" },
                  sameAs: Object.values(site.social).filter((u) => u.startsWith("http")),
                },
                {
                  "@type": "WebSite",
                  "@id": `${siteUrl}/#sitio`,
                  name: "wicode",
                  url: siteUrl,
                  inLanguage: "es-MX",
                  publisher: { "@id": `${siteUrl}/#organizacion` },
                },
              ],
            }),
          }}
        />
        <Consent />
      </body>
    </html>
  );
}
