import Link from "next/link";
import { ARTICLES, KNOWLEDGE_CATEGORIES } from "@/lib/articles";
import ArticleCard from "@/components/ArticleCard";
import AdSlot from "@/components/AdSlot";

export const metadata = {
  title: "Conocimiento SST — Artículos, ISO, normativa y prevención de riesgos",
  description:
    "Artículos sobre prevención de riesgos laborales, ISO 45001, ISO 14001, Ley 16.744, DS 44, riesgo psicosocial y tecnología aplicada a la seguridad y salud ocupacional en Chile.",
  alternates: { canonical: "/conocimiento" },
};

export default function ConocimientoPage({ searchParams }) {
  const activeCategory = searchParams?.categoria;
  const articles = activeCategory ? ARTICLES.filter((a) => a.category === activeCategory) : ARTICLES;
  const sorted = [...articles].sort((a, b) => (a.date < b.date ? 1 : -1));

  return (
    <div className="bg-paper">
      {/* Hero editorial: mucho espacio en blanco, tipo Medium */}
      <section className="border-b border-ink/10">
        <div className="mx-auto max-w-2xl px-6 py-16 md:py-20">
          <span className="font-mono text-xs uppercase tracking-[0.25em]" style={{ color: "#9c7a10" }}>
            Conocimiento
          </span>
          <h1 className="mt-4 font-display text-4xl md:text-5xl font-bold tracking-tight text-ink text-balance">
            Prevención, ISO y gestión, explicados sin lenguaje legal.
          </h1>
          <p className="mt-5 text-lg text-ink-soft leading-relaxed">
            Artículos sobre seguridad y salud ocupacional, sistemas de gestión ISO, cultura
            preventiva, medio ambiente y tecnología aplicada a la prevención de riesgos en Chile.
          </p>
        </div>
      </section>

      {/* Filtros de categoría */}
      <section className="border-b border-ink/10 bg-white/60 sticky top-[73px] z-30 backdrop-blur">
        <div className="mx-auto max-w-2xl px-6 py-4 flex flex-wrap gap-2">
          <Link
            href="/conocimiento"
            className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
              !activeCategory ? "bg-coal text-gold" : "bg-transparent text-ink-soft hover:bg-ink/5"
            }`}
          >
            Todos
          </Link>
          {KNOWLEDGE_CATEGORIES.map((c) => (
            <Link
              key={c.slug}
              href={`/conocimiento?categoria=${c.slug}`}
              className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                activeCategory === c.slug ? "bg-coal text-gold" : "bg-transparent text-ink-soft hover:bg-ink/5"
              }`}
            >
              {c.short}
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-2xl px-6 py-4">
        {sorted.map((article, i) => (
          <div key={article.slug}>
            <ArticleCard article={article} />
            {i === 3 && <AdSlot slot="5555555555" className="py-6" />}
          </div>
        ))}

        {sorted.length === 0 && (
          <p className="text-ink-soft text-center py-20">No hay artículos en esta categoría todavía.</p>
        )}
      </section>

      {/* CTA hacia herramientas — cierra el círculo del ecosistema */}
      <section className="bg-coal grain-dark">
        <div className="mx-auto max-w-2xl px-6 py-16 text-center">
          <h2 className="font-display text-2xl md:text-3xl font-bold text-cream">
            ¿Necesitas calcular algo ahora mismo?
          </h2>
          <p className="mt-2 text-cream/60 max-w-lg mx-auto">
            Explora el catálogo de más de 50 calculadoras y generadores gratuitos.
          </p>
          <Link
            href="/herramientas"
            className="mt-6 inline-flex rounded-full bg-gold px-7 py-3.5 font-semibold text-coal hover:bg-gold-light transition-colors"
          >
            Ver herramientas
          </Link>
        </div>
      </section>
    </div>
  );
}
