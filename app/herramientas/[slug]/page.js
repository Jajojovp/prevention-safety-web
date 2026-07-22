import Link from "next/link";
import { notFound } from "next/navigation";
import { TOOLS, getToolBySlug, getCategoryBySlug, getToolsByCategory } from "@/lib/tools";
import ToolCard from "@/components/ToolCard";
import AdSlot from "@/components/AdSlot";

export function generateStaticParams() {
  return TOOLS.map((t) => ({ slug: t.slug }));
}

export function generateMetadata({ params }) {
  const tool = getToolBySlug(params.slug);
  if (!tool) return {};

  return {
    title: `${tool.name}: ${tool.tagline}`,
    description: `${tool.problem} ${tool.keywords.slice(0, 2).join(", ")}.`,
    keywords: tool.keywords,
    alternates: { canonical: `/herramientas/${tool.slug}` },
    openGraph: {
      title: tool.name,
      description: tool.tagline,
      type: "website",
    },
  };
}

export default function ToolDetailPage({ params }) {
  const tool = getToolBySlug(params.slug);
  if (!tool) notFound();

  const category = getCategoryBySlug(tool.category);
  const related = getToolsByCategory(tool.category).filter((t) => t.slug !== tool.slug).slice(0, 3);

  return (
    <div className="bg-paper">
      {/* Breadcrumb SEO */}
      <div className="mx-auto max-w-4xl px-6 pt-8 text-sm text-ink-soft font-mono">
        <Link href="/herramientas" className="hover:text-gold-light" style={{}}>
          Herramientas
        </Link>{" "}
        / <Link href={`/herramientas?categoria=${tool.category}`} className="hover:text-gold-light">{category?.short}</Link>{" "}
        / <span className="text-ink">{tool.name}</span>
      </div>

      {/* Hero de la herramienta */}
      <section className="mx-auto max-w-4xl px-6 pt-8 pb-12">
        <div className="flex items-center gap-3">
          <span className="inline-flex items-center rounded-full bg-gold/10 px-3 py-1 text-[11px] font-mono font-medium uppercase tracking-wider" style={{ color: "#9c7a10" }}>
            {category?.short}
          </span>
          {tool.aiPowered && (
            <span className="inline-flex items-center rounded-full bg-coal px-2.5 py-1 text-[10px] font-mono font-semibold uppercase tracking-wider text-gold">
              Generado con IA
            </span>
          )}
        </div>

        <h1 className="mt-5 font-display text-3xl md:text-4xl font-bold tracking-tight text-ink text-balance">
          {tool.name}
        </h1>
        <p className="mt-3 text-xl text-ink-soft leading-relaxed">{tool.tagline}</p>

        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href={`/uso/${tool.slug}`}
            className="rounded-full bg-coal px-7 py-3.5 font-semibold text-gold hover:bg-ink transition-colors"
          >
            Usar {tool.name.split(" ").slice(0, 1)[0].toLowerCase() === "calculadora" ? "la calculadora" : "esta herramienta"} →
          </Link>
          <a
            href="#detalle"
            className="rounded-full border border-ink/15 px-7 py-3.5 font-semibold text-ink hover:border-gold/60 transition-colors"
          >
            Ver cómo funciona
          </a>
        </div>
      </section>

      {/* Contenido SEO: problema / usuario / tiempo ahorrado */}
      <section id="detalle" className="mx-auto max-w-4xl px-6 py-4">
        <div className="grid sm:grid-cols-3 gap-4 border-y border-ink/10 py-8">
          <div>
            <h2 className="font-mono text-[11px] uppercase tracking-[0.15em] text-ink-soft/70">Problema que resuelve</h2>
            <p className="mt-2 text-sm text-ink leading-relaxed">{tool.problem}</p>
          </div>
          <div>
            <h2 className="font-mono text-[11px] uppercase tracking-[0.15em] text-ink-soft/70">¿Quién la necesita?</h2>
            <p className="mt-2 text-sm text-ink leading-relaxed">{tool.user}</p>
          </div>
          <div>
            <h2 className="font-mono text-[11px] uppercase tracking-[0.15em] text-ink-soft/70">Tiempo ahorrado</h2>
            <p className="mt-2 text-sm text-ink leading-relaxed">{tool.timeSaved}</p>
          </div>
        </div>

        {tool.formulaLabel && (
          <div className="mt-8 rounded-2xl bg-surface-2/5 border border-gold/20 p-6">
            <h2 className="font-display font-bold text-ink mb-2">Cómo se calcula</h2>
            <code className="block font-mono text-sm text-ink-soft bg-white rounded-lg px-4 py-3 border border-ink/10">
              {tool.formulaLabel}
            </code>
          </div>
        )}

        <div className="mt-10 grid sm:grid-cols-2 gap-6">
          <div className="rounded-2xl border border-ink/10 p-6">
            <h3 className="font-display font-bold text-ink">Plan gratuito</h3>
            <p className="mt-2 text-sm text-ink-soft">{tool.monetization.gratis}</p>
          </div>
          <div className="rounded-2xl border border-gold/40 bg-gold/5 p-6">
            <h3 className="font-display font-bold text-ink flex items-center gap-2">
              Plan premium <span className="text-[10px] font-mono uppercase bg-coal text-gold px-2 py-0.5 rounded-full">Pro</span>
            </h3>
            <p className="mt-2 text-sm text-ink-soft">{tool.monetization.premium}</p>
          </div>
        </div>

        <AdSlot slot="2222222222" className="mt-12" />
      </section>

      {/* Herramientas relacionadas */}
      {related.length > 0 && (
        <section className="mx-auto max-w-4xl px-6 py-14 border-t border-ink/10 mt-8">
          <h2 className="font-display text-2xl font-bold text-ink mb-6">
            Otras herramientas de {category?.short.toLowerCase()}
          </h2>
          <div className="grid sm:grid-cols-3 gap-5">
            {related.map((t) => (
              <ToolCard key={t.slug} tool={t} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
