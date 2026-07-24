import Link from "next/link";
import { ARTICLES } from "@/lib/articles";

export const metadata = {
  title: "Noticias SST, ISO e Inteligencia Artificial | Prevention & Safety",
  description: "Últimas noticias sobre seguridad laboral, normativa chilena, ISO 45001, riesgos psicosociales, medio ambiente y tecnología aplicada a la prevención de riesgos.",
  robots: { index: true, follow: true },
};

export default function NoticiasPage() {
  const latestArticles = [...ARTICLES].reverse().slice(0, 9);

  return (
    <main className="bg-coal min-h-screen">
      <section className="mx-auto max-w-7xl px-6 py-20">
        <span className="font-mono text-xs uppercase tracking-[0.25em] text-gold">
          Noticias y Artículos
        </span>
        <h1 className="mt-5 font-display text-4xl md:text-5xl font-bold tracking-tight text-cream max-w-3xl text-balance">
          Actualidad en prevención de riesgos
        </h1>
        <p className="mt-5 max-w-2xl text-lg text-cream/70 leading-relaxed">
          Legislación laboral, normas ISO, tecnología e inteligencia artificial aplicada a la seguridad y salud ocupacional en Chile.
        </p>

        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {latestArticles.map((article) => (
            <Link
              key={article.slug}
              href={`/conocimiento/articulos/${article.slug}`}
              className="group rounded-2xl border border-gold/10 bg-surface p-6 hover:border-gold/40 transition-all hover:shadow-[0_4px_24px_-4px_rgba(212,160,23,0.15)]"
            >
              <span className="inline-flex items-center rounded-full bg-gold/10 px-3 py-1 text-[11px] font-mono font-medium uppercase tracking-wider text-gold">
                {article.category}
              </span>
              <h2 className="mt-4 font-display text-lg font-bold leading-snug text-cream group-hover:text-gold transition-colors">
                {article.title}
              </h2>
              <p className="mt-2 text-sm text-cream/60 leading-relaxed line-clamp-3">
                {article.excerpt}
              </p>
              <div className="mt-4 flex items-center gap-3 text-xs text-cream/40">
                <span>{article.date}</span>
                <span>·</span>
                <span>{article.readingTime}</span>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link
            href="/conocimiento"
            className="inline-flex rounded-full bg-gold px-7 py-3.5 font-semibold text-coal hover:bg-gold-light transition-colors"
          >
            Ver todos los artículos →
          </Link>
        </div>
      </section>
    </main>
  );
}
