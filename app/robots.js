const BASE_URL = "https://preventionandsafety.com";

// Next.js App Router reconoce este archivo por convención y genera
// /robots.txt automáticamente.
export default function robots() {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      // No indexar rutas internas de API si existieran a futuro.
      disallow: ["/api/"],
    },
    sitemap: `${BASE_URL}/sitemap.xml`,
  };
}
