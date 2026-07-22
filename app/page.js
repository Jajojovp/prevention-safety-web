import Link from "next/link";
import { TOOLS } from "@/lib/tools";
import ToolCard from "@/components/ToolCard";

export const metadata = {
  title: "Prevention & Safety — Ecosistema de herramientas SST, IA y conocimiento",
  description:
    "Calculadoras, generadores con inteligencia artificial, biblioteca de conocimiento y SaaS de gestión SST en un solo ecosistema para Chile y Latinoamérica.",
  alternates: { canonical: "/" },
};

const featured = TOOLS.slice(0, 6);

export default function HomePage() {
  return (
    <div className="bg-paper">
      {/* Hero */}
      <section className="border-b border-ink/10">
        <div className="mx-auto max-w-7xl px-6 py-20 md:py-28">
          <span className="font-mono text-xs uppercase tracking-[0.25em]" style={{ color: "#9c7a10" }}>
            Prevención · Calidad · Medio ambiente · IA
          </span>
          <h1 className="mt-5 font-display text-4xl md:text-6xl font-bold tracking-tight text-ink max-w-3xl text-balance">
            Entra buscando una calculadora. Sal con todo un sistema de gestión.
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-ink-soft leading-relaxed">
            Prevention & Safety reúne más de {TOOLS.length} micro aplicaciones gratuitas, una
            biblioteca de conocimiento en SST y un SaaS completo (SafetyPro) para cuando tu
            empresa necesite gestionar todo el sistema, no solo un cálculo puntual.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/herramientas"
              className="rounded-full bg-coal px-7 py-3.5 font-semibold text-gold hover:bg-ink transition-colors"
            >
              Explorar herramientas gratis →
            </Link>
            <Link
              href="/soluciones/saas"
              className="rounded-full border border-ink/15 px-7 py-3.5 font-semibold text-ink hover:border-gold/60 transition-colors"
            >
              Conocer SafetyPro SaaS
            </Link>
          </div>
        </div>
      </section>

      {/* Tres pilares */}
      <section className="mx-auto max-w-7xl px-6 py-16 grid md:grid-cols-3 gap-6">
        {[
          {
            title: "Conocimiento",
            desc: "Artículos, noticias, normativa y biblioteca descargable — el sitio de referencia SST en Latinoamérica.",
            href: "/conocimiento",
          },
          {
            title: "Herramientas",
            desc: `${TOOLS.length}+ micro aplicaciones: calculadoras normativas y generadores con IA, cada una con su propia página.`,
            href: "/herramientas",
          },
          {
            title: "SaaS",
            desc: "SafetyPro: gestión documental, auditorías, CAPA, incidentes e indicadores ISO en una sola plataforma premium.",
            href: "/saas",
          },
        ].map((pillar) => (
          <Link
            key={pillar.title}
            href={pillar.href}
            className="group rounded-2xl border border-ink/10 p-8 hover:border-gold/60 transition-colors"
          >
            <h2 className="font-display text-xl font-bold text-ink group-hover:text-gold-light transition-colors">
              {pillar.title}
            </h2>
            <p className="mt-3 text-sm text-ink-soft leading-relaxed">{pillar.desc}</p>
            <span className="mt-4 inline-block text-sm font-semibold text-ink">Ver más →</span>
          </Link>
        ))}
      </section>

      {/* Herramientas destacadas */}
      <section className="mx-auto max-w-7xl px-6 pb-20">
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-display text-2xl font-bold text-ink">Herramientas destacadas</h2>
          <Link href="/herramientas" className="text-sm font-semibold text-ink hover:text-gold-light">
            Ver todas →
          </Link>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {featured.map((tool) => (
            <ToolCard key={tool.slug} tool={tool} />
          ))}
        </div>
      </section>
    </div>
  );
}
