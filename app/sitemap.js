import { TOOLS } from "@/lib/tools";
import { ARTICLES } from "@/lib/articles";

const BASE_URL = "https://preventionandsafety.com";

// Next.js App Router reconoce este archivo por convención y genera
// /sitemap.xml automáticamente. Se regenera en cada build, así que
// siempre refleja el catálogo real de herramientas y artículos —
// evita el problema de "sitemap desactualizado" señalado en la auditoría SEO.
export default function sitemap() {
  const staticPages = [
    { url: `${BASE_URL}/`, changeFrequency: "weekly", priority: 1.0 },
    { url: `${BASE_URL}/herramientas`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${BASE_URL}/conocimiento`, changeFrequency: "daily", priority: 0.9 },
    { url: `${BASE_URL}/soluciones/saas`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE_URL}/soluciones/app`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE_URL}/marketplace`, changeFrequency: "monthly", priority: 0.5 },
    { url: `${BASE_URL}/noticias`, changeFrequency: "daily", priority: 0.6 },
    { url: `${BASE_URL}/privacidad`, changeFrequency: "yearly", priority: 0.2 },
    { url: `${BASE_URL}/terminos`, changeFrequency: "yearly", priority: 0.2 },
  ].map((p) => ({ ...p, lastModified: new Date() }));

  const toolPages = TOOLS.flatMap((t) => [
    {
      url: `${BASE_URL}/herramientas/${t.slug}`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${BASE_URL}/uso/${t.slug}`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.7,
    },
  ]);

  const articlePages = ARTICLES.map((a) => ({
    url: `${BASE_URL}/conocimiento/articulos/${a.slug}`,
    lastModified: new Date(a.date),
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  return [...staticPages, ...toolPages, ...articlePages];
}
