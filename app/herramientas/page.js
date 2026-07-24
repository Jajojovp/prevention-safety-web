import Link from "next/link";
import { CATEGORIES, TOOLS } from "@/lib/tools";
import ToolCard from "@/components/ToolCard";
import AdSlot from "@/components/AdSlot";

export const metadata = {
  title: "Herramientas SST gratuitas: calculadoras y generadores con IA",
  description:
    "Explora más de 50 micro aplicaciones gratuitas de seguridad y salud ocupacional: calculadoras de accidentabilidad, TRIR, LTIFR, generadores de AST, IPER y RIHS con inteligencia artificial.",
  alternates: { canonical: "/herramientas" },
};

export default function HerramientasPage({ searchParams }) {
  const activeCategory = searchParams?.categoria;
  const tools = activeCategory ? TOOLS.filter((t) => t.category === activeCategory) : TOOLS;

  return (
    <div className="bg-coal">
      {/* Hero editorial, fondo claro con acentos dorados — modo catálogo */}
      <section className="border-b border-gold/10">
        <div className="mx-auto max-w-7xl px-6 py-16 md:py-20">
          <span className="font-mono text-xs uppercase tracking-[0.25em] text-gold-light" style={{ color: "#9c7a10" }}>
            {TOOLS.length}+ micro aplicaciones
          </span>
          <h1 className="mt-4 font-display text-4xl md:text-5xl font-bold tracking-tight text-cream max-w-3xl text-balance">
            Cada problema de prevención tiene su propia herramienta.
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-cream/70 leading-relaxed">
            Entra, busca, usa. Sin planillas Excel, sin curvas de aprendizaje: calculadoras
            normativas y generadores con inteligencia artificial listos en segundos.
          </p>
        </div>
      </section>

      {/* Filtros de categoría */}
      <section className="border-b border-gold/10 bg-coal/80 sticky top-[73px] z-30 backdrop-blur">
        <div className="mx-auto max-w-7xl px-6 py-4 flex flex-wrap gap-2">
          <Link
            href="/herramientas"
            className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
              !activeCategory ? "bg-coal text-gold" : "bg-transparent text-cream/70 hover:bg-gold/10"
            }`}
          >
            Todas
          </Link>
          {CATEGORIES.map((c) => (
            <Link
              key={c.slug}
              href={`/herramientas?categoria=${c.slug}`}
              className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                activeCategory === c.slug ? "bg-coal text-gold" : "bg-transparent text-cream/70 hover:bg-gold/10"
              }`}
            >
              {c.short}
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {tools.map((tool, i) => (
            <>
              <ToolCard key={tool.slug} tool={tool} />
              {i === 5 && (
                <div key={`ad-${i}`} className="sm:col-span-2 lg:col-span-3">
                  <AdSlot slot="1111111111" label="Publicidad" />
                </div>
              )}
            </>
          ))}
        </div>

        {tools.length === 0 && (
          <p className="text-cream/70 text-center py-20">No hay herramientas en esta categoría todavía.</p>
        )}
      </section>

      {/* CTA hacia el SaaS — cuando el usuario necesita procesos completos */}
      <section className="bg-coal grain-dark">
        <div className="mx-auto max-w-7xl px-6 py-16 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <h2 className="font-display text-2xl md:text-3xl font-bold text-cream max-w-xl">
              ¿Necesitas gestionar todo el sistema, no solo un cálculo?
            </h2>
            <p className="mt-2 text-cream/60 max-w-lg">
              SafetyPro reúne gestión documental, auditorías, CAPA, incidentes e indicadores ISO
              en una sola plataforma.
            </p>
          </div>
          <Link
            href="/soluciones/saas"
            className="whitespace-nowrap rounded-full bg-gold px-7 py-3.5 font-semibold text-coal hover:bg-gold-light transition-colors"
          >
            Conocer SafetyPro SaaS
          </Link>
        </div>
      </section>
    </div>
  );
}
