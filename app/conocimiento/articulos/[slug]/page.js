import Link from "next/link";
import { notFound } from "next/navigation";
import { ARTICLES, getArticleBySlug, getKnowledgeCategoryBySlug, getArticlesByCategory } from "@/lib/articles";
import { getToolBySlug } from "@/lib/tools";
import ArticleBody from "@/components/ArticleBody";
import AdSlot from "@/components/AdSlot";

export function generateStaticParams() {
  return ARTICLES.map((a) => ({ slug: a.slug }));
}

export function generateMetadata({ params }) {
  const article = getArticleBySlug(params.slug);
  if (!article) return {};
  return {
    title: `${article.title} | Prevention & Safety`,
    description: article.dek,
    keywords: article.keywords,
    alternates: { canonical: `/conocimiento/articulos/${article.slug}` },
    openGraph: { title: article.title, description: article.dek, type: "article" },
  };
}

function formatDate(iso) {
  return new Date(iso + "T00:00:00").toLocaleDateString("es-CL", { day: "numeric", month: "long", year: "numeric" });
}

export default function ArticleDetailPage({ params }) {
  const article = getArticleBySlug(params.slug);
  if (!article) notFound();

  const category = getKnowledgeCategoryBySlug(article.category);
  const relatedTool = article.relatedTool ? getToolBySlug(article.relatedTool) : null;
  const related = getArticlesByCategory(article.category).filter((a) => a.slug !== article.slug).slice(0, 3);

  return (
    <div className="bg-coal">
      <div className="mx-auto max-w-2xl px-6 pt-8 text-sm text-cream/70 font-mono">
        <Link href="/conocimiento" className="hover:text-gold-light">Conocimiento</Link> /{" "}
        <Link href={`/conocimiento?categoria=${category?.slug}`} className="hover:text-gold-light">{category?.short}</Link> /{" "}
        <span className="text-cream">Artículo</span>
      </div>

      <article className="mx-auto max-w-2xl px-6 pt-6 pb-16">
        <span className="inline-flex items-center rounded-full bg-gold/10 px-3 py-1 text-[11px] font-mono font-medium uppercase tracking-wider" style={{ color: "#9c7a10" }}>
          {category?.short}
        </span>
        <h1 className="mt-5 font-display text-3xl md:text-[2.5rem] leading-[1.15] font-bold tracking-tight text-cream text-balance">
          {article.title}
        </h1>
        <p className="mt-4 text-xl text-cream/70 leading-relaxed">{article.dek}</p>
        <p className="mt-4 text-sm text-cream/70 font-mono">
          {formatDate(article.date)} · {article.readMinutes} min de lectura
        </p>

        <div className="mt-10 border-t border-gold/10 pt-8">
          <ArticleBody body={article.body} />
        </div>

        {relatedTool && (
          <div className="mt-10 rounded-2xl border border-gold/40 bg-gold/5 p-6">
            <p className="text-sm text-cream/70">Herramienta relacionada</p>
            <h3 className="mt-1 font-display text-xl font-bold text-cream">{relatedTool.name}</h3>
            <p className="mt-1.5 text-sm text-cream/70">{relatedTool.tagline}</p>
            <Link
              href={`/uso/${relatedTool.slug}`}
              className="mt-4 inline-flex rounded-full bg-coal px-6 py-3 text-sm font-semibold text-gold hover:bg-ink transition-colors"
            >
              Usar {relatedTool.name} →
            </Link>
          </div>
        )}

        <AdSlot slot="4444444444" className="mt-12" />
      </article>

      {related.length > 0 && (
        <section className="mx-auto max-w-2xl px-6 py-14 border-t border-gold/10">
          <h2 className="font-display text-2xl font-bold text-cream mb-6">
            Más de {category?.short}
          </h2>
          <div className="space-y-6">
            {related.map((a) => (
              <Link key={a.slug} href={`/conocimiento/articulos/${a.slug}`} className="block group">
                <h3 className="font-display font-bold text-cream group-hover:text-gold-light transition-colors">
                  {a.title}
                </h3>
                <p className="mt-1 text-sm text-cream/70">{a.dek}</p>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
