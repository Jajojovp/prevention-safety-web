import Link from "next/link";
import { notFound } from "next/navigation";
import { TOOLS, getToolBySlug, getCategoryBySlug } from "@/lib/tools";
import ToolRunner from "@/components/ToolRunner";
import AdSlot from "@/components/AdSlot";
import { CUSTOM_TOOL_COMPONENTS } from "@/components/tools/registry";

export function generateStaticParams() {
  return TOOLS.map((t) => ({ slug: t.slug }));
}

export function generateMetadata({ params }) {
  const tool = getToolBySlug(params.slug);
  if (!tool) return {};
  return {
    title: `Usar ${tool.name} online y gratis`,
    description: `Usa ${tool.name} en línea: ${tool.tagline}. ${tool.keywords[0]}.`,
    alternates: { canonical: `/uso/${tool.slug}` },
  };
}

export default function ToolUsePage({ params }) {
  const tool = getToolBySlug(params.slug);
  if (!tool) notFound();
  const category = getCategoryBySlug(tool.category);
  const CustomComponent = tool.component ? CUSTOM_TOOL_COMPONENTS[tool.component] : null;

  return (
    <div className="bg-paper min-h-[80vh]">
      <div className="mx-auto max-w-3xl px-6 pt-8 text-sm text-ink-soft font-mono">
        <Link href="/herramientas" className="hover:text-gold-light">Herramientas</Link> /{" "}
        <Link href={`/herramientas/${tool.slug}`} className="hover:text-gold-light">{tool.name}</Link> /{" "}
        <span className="text-ink">Usar</span>
      </div>

      <section className="mx-auto max-w-3xl px-6 pt-6 pb-12">
        <span className="inline-flex items-center rounded-full bg-gold/10 px-3 py-1 text-[11px] font-mono font-medium uppercase tracking-wider" style={{ color: "#9c7a10" }}>
          {category?.short}
        </span>
        <h1 className="mt-4 font-display text-3xl font-bold tracking-tight text-ink">{tool.name}</h1>
        <p className="mt-2 text-ink-soft">{tool.tagline}</p>

        <div className="mt-8">
          {CustomComponent ? <CustomComponent /> : <ToolRunner tool={tool} />}
        </div>

        <AdSlot slot="3333333333" className="mt-10" />

        <p className="mt-10 text-sm text-ink-soft">
          ¿Quieres guardar tu historial y exportar en PDF o Excel?{" "}
          <Link href={`/herramientas/${tool.slug}#detalle`} className="font-semibold text-ink hover:text-gold-light">
            Conoce el plan premium
          </Link>
          .
        </p>
      </section>
    </div>
  );
}
