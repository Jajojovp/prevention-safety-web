import Link from "next/link";
import { getKnowledgeCategoryBySlug } from "@/lib/articles";

function formatDate(iso) {
  return new Date(iso + "T00:00:00").toLocaleDateString("es-CL", { day: "numeric", month: "short", year: "numeric" });
}

export default function ArticleCard({ article }) {
  const category = getKnowledgeCategoryBySlug(article.category);

  return (
    <Link href={`/conocimiento/articulos/${article.slug}`} className="group block py-7 border-b border-gold/10">
      <span className="font-mono text-[11px] uppercase tracking-wider" style={{ color: "#9c7a10" }}>
        {category?.short}
      </span>
      <h2 className="mt-2 font-display text-2xl font-bold text-cream leading-snug group-hover:text-gold-light transition-colors">
        {article.title}
      </h2>
      <p className="mt-2 text-cream/70 leading-relaxed">{article.dek}</p>
      <p className="mt-3 text-sm text-cream/70 font-mono">
        {formatDate(article.date)} · {article.readMinutes} min de lectura
      </p>
    </Link>
  );
}
