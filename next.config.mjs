/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      { source: "/soluciones/app", destination: "/soluciones", permanent: true },
      { source: "/marketplace", destination: "/", permanent: true },
    ];
  },

  // Headers de seguridad aplicados a TODAS las rutas. Cubren varios puntos
  // del documento de auditoría de ciberseguridad: protección contra
  // clickjacking (X-Frame-Options), XSS/CSP, sniffing de MIME, y política de
  // referrer. El sitio no maneja login ni datos de usuario propios, pero
  // sí sirve contenido público que puede ser objetivo de iframes maliciosos
  // o inyección de scripts vía anuncios (AdSense).
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          // Evita que el sitio se embeba en un iframe ajeno (clickjacking).
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          // Evita que el navegador intente adivinar el tipo de contenido
          // (mitiga ataques de MIME-sniffing).
          { key: "X-Content-Type-Options", value: "nosniff" },
          // No filtra la URL completa de origen a sitios de terceros.
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          // Restringe qué APIs del navegador pueden usar terceros embebidos.
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
          // Fuerza HTTPS en todas las visitas futuras (una vez servido por
          // HTTPS al menos una vez). Vercel sirve HTTPS por defecto.
          { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
          // CSP: permite scripts propios y los de Google AdSense/Analytics
          // (necesarios para la monetización), bloquea todo lo demás por
          // defecto. 'unsafe-inline' en estilos es requerido por Tailwind/Next
          // en producción; se evalúa quitarlo si se migra a nonces.
          {
            key: "Content-Security-Policy",
            value: [
              "default-src 'self'",
              "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://pagead2.googlesyndication.com https://www.googletagmanager.com https://www.google-analytics.com",
              "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
              "img-src 'self' data: https: blob:",
              "font-src 'self' https://fonts.gstatic.com",
              "connect-src 'self' https://www.google-analytics.com https://pagead2.googlesyndication.com",
              "frame-src 'self' https://googleads.g.doubleclick.net https://tpc.googlesyndication.com",
              "object-src 'none'",
              "base-uri 'self'",
            ].join("; "),
          },
        ],
      },
    ];
  },
};

export default nextConfig;
