import Link from "next/link";
import AdSlot from "@/components/AdSlot";

export const metadata = {
  title: "SafetyPro — Plataforma SaaS de gestión SST, ISO 45001/14001/9001/27001",
  description:
    "SafetyPro: gestión documental, auditorías, CAPA, incidentes, IPER e indicadores en una sola plataforma con IA predictiva para SST, calidad y medio ambiente. 30 páginas, 101 endpoints.",
  keywords: ["software de gestión SST", "sistema de gestión integrado ISO", "plataforma de prevención de riesgos", "IA predictiva de accidentes"],
  alternates: { canonical: "/soluciones/saas" },
};

const PILARES = [
  {
    titulo: "ISO 45001 — Seguridad y salud en el trabajo",
    items: ["Matriz IPER 5×5", "Registro de incidentes con CAPA vinculada", "Permisos de trabajo digitales (PTW, LOTO, espacios confinados)"],
  },
  {
    titulo: "ISO 14001 — Medio ambiente",
    items: ["Aspectos e impactos ambientales", "Huella de CO₂ (Scope 1/2/3)", "Gestión de residuos"],
  },
  {
    titulo: "ISO 9001 — Calidad",
    items: ["No conformidades mayor/menor/observación", "Análisis de causa raíz", "CAPA vinculado"],
  },
  {
    titulo: "ISO 27001 — Seguridad de la información",
    items: ["Inventario de activos (CIA)", "Riesgos probabilidad × impacto", "Controles del Anexo A"],
  },
];

const DIFERENCIADORES = [
  { titulo: "IA predictiva real", desc: "No es un chat: detecta causas raíz y anticipa incidentes a partir del historial." },
  { titulo: "Gestión financiera SST", desc: "ROI de prevención y costos bajo el modelo Heinrich 4:1, en pesos reales." },
  { titulo: "BSC alineado a SGI", desc: "Balanced Scorecard con 4 perspectivas conectado a los objetivos corporativos." },
  { titulo: "Matriz legal chilena", desc: "DS 44, Ley 16.744 e ISO en un solo lugar, con alertas de cambios normativos." },
  { titulo: "Automatización SI → ENTONCES", desc: "Reglas activas por defecto: documento por vencer, incidente crítico, hallazgo mayor, etc." },
  { titulo: "Perfil de riesgo por trabajador", desc: "Modelo predictivo que considera fatiga y señales de salud mental." },
];

export default function SolucionesSaasPage() {
  return (
    <div className="bg-coal grain-dark text-cream min-h-screen">
      <section className="mx-auto max-w-6xl px-6 py-24">
        <span className="font-mono text-xs uppercase tracking-[0.25em] text-gold-light">
          SafetyPro v2.0 · 30 páginas · 101 endpoints · 4 normas ISO
        </span>
        <h1 className="mt-5 font-display text-4xl md:text-6xl font-bold tracking-tight max-w-3xl text-balance">
          El sistema de gestión completo, para cuando ya no basta con una calculadora.
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-cream/70 leading-relaxed">
          Gestión documental, auditorías, CAPA, incidentes e indicadores ISO 45001, 14001, 9001 y
          27001 en una sola plataforma, con inteligencia artificial predictiva y gestión
          financiera SST. El nivel premium del ecosistema Prevention &amp; Safety.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/herramientas" className="rounded-full bg-gold px-7 py-3.5 font-semibold text-coal hover:bg-gold-light transition-colors">
            Prueba primero las herramientas gratis
          </Link>
          <a href="#tecnico" className="rounded-full border border-cream/20 px-7 py-3.5 font-semibold text-cream hover:border-gold/60 transition-colors">
            Ver detalle técnico
          </a>
        </div>
      </section>

      {/* Diferenciadores */}
      <section className="border-t border-cream/10">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <h2 className="font-display text-2xl md:text-3xl font-bold text-cream mb-8">Diferenciadores</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {DIFERENCIADORES.map((d) => (
              <div key={d.titulo} className="rounded-xl border border-cream/10 bg-surface p-6">
                <h3 className="font-display font-bold text-gold-light">{d.titulo}</h3>
                <p className="mt-2 text-sm text-cream/60 leading-relaxed">{d.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Cobertura por norma ISO */}
      <section className="border-t border-cream/10">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <h2 className="font-display text-2xl md:text-3xl font-bold text-cream mb-8">Cobertura normativa</h2>
          <div className="grid sm:grid-cols-2 gap-5">
            {PILARES.map((p) => (
              <div key={p.titulo} className="rounded-xl border border-cream/10 bg-surface p-6">
                <h3 className="font-display font-bold text-cream">{p.titulo}</h3>
                <ul className="mt-3 space-y-1.5">
                  {p.items.map((it) => (
                    <li key={it} className="text-sm text-cream/60 flex gap-2">
                      <span className="text-gold-light">·</span>{it}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Resumen técnico */}
      <section id="tecnico" className="border-t border-cream/10">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <h2 className="font-display text-2xl md:text-3xl font-bold text-cream mb-8">Resumen técnico</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="font-mono text-xs uppercase tracking-wider text-gold-light mb-3">Stack</h3>
              <ul className="space-y-2 text-sm text-cream/70">
                <li><strong className="text-cream">Frontend:</strong> React, Tailwind CSS, componentes reutilizables (Sidebar, PageHeader, AIChatWidget)</li>
                <li><strong className="text-cream">Backend:</strong> FastAPI + MongoDB, 101 endpoints en <code className="text-gold-light">server.py</code></li>
                <li><strong className="text-cream">Deploy recomendado:</strong> Frontend en Vercel, backend en Railway, base de datos en MongoDB Atlas (todos con tier gratuito inicial)</li>
              </ul>
            </div>
            <div>
              <h3 className="font-mono text-xs uppercase tracking-wider text-gold-light mb-3">30 páginas / 22 rutas</h3>
              <p className="text-sm text-cream/70 leading-relaxed">
                Organizadas en 7 categorías: públicas (landing, login), dashboard core, estratégicos
                (BSC, finanzas SST, analítica IA), las 4 normas ISO, personas y cultura (trabajadores,
                comité paritario, contratistas), operaciones SGI (documentos, auditorías, CAPA,
                objetivos, alertas, automatización, legal) y sistema (configuración).
              </p>
            </div>
          </div>

          <div className="mt-10 rounded-xl border border-gold/30 bg-gold/5 p-6">
            <h3 className="font-display font-bold text-cream">Motor de automatización — ejemplo de reglas activas</h3>
            <pre className="mt-3 font-mono text-xs text-cream/70 leading-relaxed overflow-x-auto">
{`SI  documento vence en 7 días      → alerta sistema + email responsable
SI  incidente crítico registrado   → generar CAPA automáticamente
SI  hallazgo mayor en auditoría    → asignar responsable + plazo 30d
SI  riesgo crítico evaluado        → escalar a supervisor
SI  reporte semanal (lun 08:00)    → generar PDF ejecutivo + email gerencia`}
            </pre>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-6 pb-16">
        <AdSlot slot="6666666666" />
      </div>
    </div>
  );
}
