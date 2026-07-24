import { Syne, DM_Sans } from "next/font/google";
import "./globals.css";
import Script from "next/script";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import CookieConsent from "@/components/CookieConsent";

const syne = Syne({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-syne",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const metadata = {
  metadataBase: new URL("https://preventionandsafety.com"),
  title: {
    default: "Herramientas SST | Prevention & Safety",
    template: "%s | Prevention & Safety",
  },
  description:
    "Ecosistema digital de prevención de riesgos laborales para Chile: 53 herramientas SST gratuitas, blog especializado y SafetyPro SaaS.",
  keywords: [
    "herramientas de prevención de riesgos",
    "calculadoras SST",
    "ISO 45001",
    "seguridad y salud ocupacional Chile",
  ],
  // Directiva explícita de indexación — evita el problema de "bloqueo
  // accidental" que señala la auditoría SEO (ej. un noindex olvidado).
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  openGraph: {
    type: "website",
    locale: "es_CL",
    siteName: "Prevention & Safety",
  },
  // PENDIENTE: pegar aquí el código real de verificación de Google Search
  // Console una vez se dé de alta la propiedad del sitio.
  // verification: { google: "tu-código-de-verificación-aquí" },
};

// Datos estructurados Schema.org (JSON-LD) de la organización. Ayuda a
// buscadores a entender qué es el sitio y habilita rich snippets — uno de
// los puntos que la auditoría SEO marca explícitamente como "qué debería
// incluir un SaaS/sitio moderno".
const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Prevention & Safety",
  url: "https://preventionandsafety.com",
  description:
    "Ecosistema de herramientas gratuitas, conocimiento y soluciones de seguridad y salud ocupacional para Chile y Latinoamérica.",
  areaServed: { "@type": "Country", name: "Chile" },
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body
        className={`${syne.variable} ${dmSans.variable} font-sans antialiased bg-coal text-cream`}
      >
        {/* Datos estructurados Schema.org de la organización */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        {/* Google AdSense — client ID real de producción */}
        <Script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-5762937947172696"
          crossOrigin="anonymous"
          strategy="afterInteractive"
        />
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
        <CookieConsent />
      </body>
    </html>
  );
}
