import "./globals.css";
import Script from "next/script";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";

// NOTA: este entorno de build no tiene acceso a fonts.googleapis.com, así que
// las tipografías se cargan como variables CSS con fallback de sistema. En un
// entorno con acceso a internet, reemplaza este bloque por:
//
//   import { Syne, DM_Sans, JetBrains_Mono } from "next/font/google";
//   const syne = Syne({ subsets: ["latin"], variable: "--font-syne", weight: ["600","700","800"] });
//   const dmSans = DM_Sans({ subsets: ["latin"], variable: "--font-dm-sans", weight: ["400","500","700"] });
//   const jetbrainsMono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains", weight: ["400","500"] });
//
// y añade sus `.variable` al className del <body> más abajo.
const fontVariables = {
  style: {
    "--font-syne": "'Syne', system-ui, sans-serif",
    "--font-dm-sans": "'DM Sans', system-ui, sans-serif",
    "--font-jetbrains": "'JetBrains Mono', ui-monospace, monospace",
  },
};

export const metadata = {
  metadataBase: new URL("https://preventionandsafety.com"),
  title: {
    default: "Herramientas SST | Prevention & Safety",
    template: "%s | Prevention & Safety",
  },
  description:
    "Catálogo de más de 50 micro aplicaciones gratuitas de seguridad y salud ocupacional: calculadoras normativas, generadores con IA y checklists descargables para prevencionistas en Chile y Latinoamérica.",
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
        style={fontVariables.style}
        className="font-body bg-paper text-ink antialiased"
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
      </body>
    </html>
  );
}
