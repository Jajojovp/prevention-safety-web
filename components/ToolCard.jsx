import Link from "next/link";
import { getCategoryBySlug } from "@/lib/tools";

export default function ToolCard({ tool }) {
  const category = getCategoryBySlug(tool.category);

  return (
    <div className="group relative flex flex-col rounded-2xl border border-gold/10 bg-surface p-6 transition-all hover:border-gold/60 hover:shadow-[0_4px_24px_-4px_rgba(212,160,23,0.25)]">
      <div className="flex items-start justify-between gap-3">
        <span className="inline-flex items-center rounded-full bg-gold/10 px-3 py-1 text-[11px] font-mono font-medium uppercase tracking-wider text-gold-light" style={{ color: "#9c7a10" }}>
          {category?.short}
        </span>
        {tool.aiPowered && (
          <span className="inline-flex items-center rounded-full bg-coal px-2.5 py-1 text-[10px] font-mono font-semibold uppercase tracking-wider text-gold">
            IA
          </span>
        )}
      </div>

      <h3 className="mt-4 font-display text-lg font-bold leading-snug text-cream">
        <Link href={`/herramientas/${tool.slug}`} className="hover:text-gold-light transition-colors">
          {tool.name}
        </Link>
      </h3>
      <p className="mt-2 text-sm text-cream/70 leading-relaxed line-clamp-2">{tool.tagline}</p>

      <div className="mt-5 flex items-center gap-3 pt-4 border-t border-gold/10">
        <Link
          href={`/herramientas/${tool.slug}`}
          className="text-sm font-semibold text-cream hover:text-gold-light transition-colors"
        >
          Ver detalle
        </Link>
        <span className="text-cream/20">·</span>
        <Link
          href={`/uso/${tool.slug}`}
          className="text-sm font-semibold text-coal hover:text-gold-light transition-colors flex items-center gap-1"
        >
          Usar ahora
          <span aria-hidden className="transition-transform group-hover:translate-x-0.5">→</span>
        </Link>
      </div>
    </div>
  );
}
