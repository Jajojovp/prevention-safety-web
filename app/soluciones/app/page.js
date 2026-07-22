import Link from "next/link";
import AdSlot from "@/components/AdSlot";

export const metadata = {
  title: "App Android Prevention & Safety — 7 agentes de IA para tu industria",
  description:
    "App Android con 7 agentes de inteligencia artificial: SST, análisis de datos, automatización, logística, producción, documentos ISO y RRHH. Diseñada para industrias de Valdivia y todo Chile.",
  keywords: ["app de seguridad laboral", "app reportar riesgo con foto", "agentes IA industria", "gestión SST móvil"],
  alternates: { canonical: "/soluciones/app" },
};

const AGENTS = [
  { slug: "sst", nombre: "Prevención SST", detalle: "Reporte de riesgos con foto, matrices IPER, alertas predictivas, integración ISO 45001." },
  { slug: "data-analysis", nombre: "Análisis de Datos Industriales", detalle: "KPIs automáticos, detección de patrones de producción, predicción de fallas." },
  { slug: "automation", nombre: "Automatización Operacional", detalle: 'Flujos "si X → ejecutar Y", reportes automáticos, log de ejecuciones.' },
  { slug: "logistics", nombre: "Logística Inteligente", detalle: "Optimización de rutas, control de flota en mapa, alertas de quiebre de stock." },
  { slug: "production", nombre: "Producción y Procesos", detalle: "Detección de cuellos de botella, comparativas entre turnos, sugerencias Lean." },
  { slug: "documents", nombre: "Gestión Documental ISO", detalle: "Procedimientos ISO 45001/14001/9001, control de versiones, preparación de auditorías." },
  { slug: "hr", nombre: "RRHH y Capacitación", detalle: "Capacitaciones vencidas, planes personalizados, evaluación de desempeño." },
];

export default function SolucionesAppPage() {
  return (
    <div className="bg-coal grain-dark text-cream min-h-screen">
      <section className="mx-auto max-w-5xl px-6 py-24">
        <span className="font-mono text-xs uppercase tracking-[0.25em] text-gold-light">
          App Android · Ecosistema de 7 agentes IA
        </span>
        <h1 className="mt-5 font-display text-4xl md:text-5xl font-bold tracking-tight max-w-2xl text-balance">
          Un asistente especializado para cada área de tu operación.
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-cream/70 leading-relaxed">
          Diseñada para industrias metalmecánicas, forestales, agroindustriales, logísticas y de
          construcción, con foco inicial en Valdivia (Región de Los Ríos) y preparada para escalar
          a iOS sin reescribir la lógica.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/herramientas" className="rounded-full bg-gold px-7 py-3.5 font-semibold text-coal hover:bg-gold-light transition-colors">
            Explorar herramientas web
          </Link>
          <a href="#tecnico" className="rounded-full border border-cream/20 px-7 py-3.5 font-semibold text-cream hover:border-gold/60 transition-colors">
            Ver detalle técnico
          </a>
        </div>
      </section>

      {/* Los 7 agentes */}
      <section className="border-t border-cream/10">
        <div className="mx-auto max-w-5xl px-6 py-16">
          <h2 className="font-display text-2xl md:text-3xl font-bold text-cream mb-8">Los 7 agentes</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {AGENTS.map((a, i) => (
              <div key={a.slug} className="rounded-xl border border-cream/10 bg-surface p-6">
                <span className="font-mono text-xs text-gold-light">0{i + 1}</span>
                <h3 className="mt-1 font-display font-bold text-cream">{a.nombre}</h3>
                <p className="mt-2 text-sm text-cream/60 leading-relaxed">{a.detalle}</p>
              </div>
            ))}
          </div>
          <p className="mt-6 text-sm text-cream/50">
            El agente SST tiene captura de imágenes habilitada (cámara + galería) para adjuntar
            fotos al reportar riesgos en terreno. El resto opera en modo texto.
          </p>
        </div>
      </section>

      {/* Resumen técnico */}
      <section id="tecnico" className="border-t border-cream/10">
        <div className="mx-auto max-w-5xl px-6 py-16">
          <h2 className="font-display text-2xl md:text-3xl font-bold text-cream mb-8">Resumen técnico</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="font-mono text-xs uppercase tracking-wider text-gold-light mb-3">Stack</h3>
              <ul className="space-y-2 text-sm text-cream/70">
                <li><strong className="text-cream">Framework:</strong> Flutter 3.22+ / Dart 3.3+</li>
                <li><strong className="text-cream">Estado:</strong> Riverpod 2.5.x · Navegación: go_router 14.x</li>
                <li><strong className="text-cream">HTTP:</strong> Dio 5.4.x, con refresh JWT automático</li>
                <li><strong className="text-cream">Backend:</strong> FastAPI + MongoDB, Python 3.11+</li>
                <li><strong className="text-cream">Notificaciones:</strong> Firebase Cloud Messaging</li>
                <li><strong className="text-cream">Plataforma:</strong> Android 6.0+ (API 23+), preparada para iOS sin reescritura de lógica</li>
              </ul>
            </div>
            <div>
              <h3 className="font-mono text-xs uppercase tracking-wider text-gold-light mb-3">Seguridad y cuentas</h3>
              <p className="text-sm text-cream/70 leading-relaxed">
                Autenticación JWT (access + refresh tokens) cifrados en el dispositivo vía
                FlutterSecureStorage / Android Keystore. Incluye eliminación de cuenta in-app,
                requisito de Google Play, con verificación de contraseña y doble confirmación
                antes de ejecutar la baja.
              </p>
            </div>
          </div>

          <div className="mt-10 rounded-xl border border-gold/30 bg-gold/5 p-6">
            <h3 className="font-display font-bold text-cream">Endpoints principales del backend</h3>
            <pre className="mt-3 font-mono text-xs text-cream/70 leading-relaxed overflow-x-auto">
{`POST  /auth/login | /auth/register | /auth/refresh
GET   /users/me            PATCH /users/me            DELETE /users/me
GET   /dashboard/summary   GET /notifications
GET   /agents/{slug}/history
POST  /agents/{slug}/messages   (texto o multipart con imagen)
GET   /agents/{slug}/kpis`}
            </pre>
            <p className="mt-3 text-xs text-cream/50">
              slug ∈ {"{"} sst, data-analysis, automation, logistics, production, documents, hr {"}"}
            </p>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-5xl px-6 pb-16">
        <AdSlot slot="7777777777" />
      </div>
    </div>
  );
}
