import Link from "next/link";
import { Shield, TrendingDown, FileCheck, Users, AlertTriangle, BarChart3, CheckCircle, ArrowRight } from "lucide-react";

export const metadata = {
  title: "SafetyPro SaaS — SGI para ISO 45001, 14001, 9001, 27001",
  description: "Plataforma SaaS de Gestión de Seguridad y Salud Ocupacional. Cumple con ISO 45001, 14001, 9001 y 27001. IA Predictiva, BSC, Mercado Pago.",
  robots: { index: true, follow: true },
};

const problems = [
  { icon: AlertTriangle, title: "Multas por incumplimiento", desc: "Las multas por incumplimiento en SST pueden superar los $100.000.000 CLP. Un SGI actualizado es tu mejor defensa." },
  { icon: TrendingDown, title: "Accidentes que afectan tu negocio", desc: "Cada accidente cuesta más que vidas: paraliza producción, suben primas, daña reputación. La prevención predictiva reduce hasta un 60% los incidentes." },
  { icon: FileCheck, title: "Papeles y planillas que te detienen", desc: "¿Todavía con Excel y carpetas físicas? SafetyPro automatiza el 80% de la gestión documental SST." },
  { icon: Users, title: "Equipos que necesitan herramientas", desc: "Tus prevencionistas merecen herramientas digitales. No más planillas manuales ni correos perdidos." },
];

const modules = [
  { icon: Shield, title: "Gestión de Riesgos IPER", desc: "Matriz 5×5, registro de peligros, evaluación y controles. Trazabilidad completa." },
  { icon: BarChart3, title: "IA Predictiva", desc: "Anticipa incidentes antes de que ocurran. Detecta patrones, causas raíz y tendencias." },
  { icon: FileCheck, title: "Permisos de Trabajo Digitales", desc: "PTW, LOTO, espacios confinados. Todo digital, trazable y firmado electrónicamente." },
  { icon: Users, title: "Personas y Cultura", desc: "Trabajadores, perfil de riesgo predictivo, comité paritario, contratistas. Score SST automatizado." },
  { icon: CheckCircle, title: "CAPA Automáticas", desc: "No conformidades generan CAPA automáticas. Causa raíz, avance, cierre. Mejora continua real." },
  { icon: TrendingDown, title: "Finanzas SST", desc: "ROI de prevención, costos Heinrich 4:1, presupuesto. La SST como centro de costo, no de gasto." },
];

const standards = [
  { name: "ISO 45001", desc: "Seguridad y Salud Ocupacional" },
  { name: "ISO 14001", desc: "Gestión Ambiental" },
  { name: "ISO 9001", desc: "Gestión de Calidad" },
  { name: "ISO 27001", desc: "Seguridad de la Información" },
];

export default function SolucionesSaasPage() {
  return (
    <main style={{ background: "#0F0D0A", minHeight: "100vh" }}>
      {/* Hero */}
      <section style={{ maxWidth: 960, margin: "0 auto", padding: "60px 20px", textAlign: "center" }}>
        <h1 style={{ fontFamily: "Syne, sans-serif", fontSize: 42, fontWeight: 800, color: "#F5ECD7", marginBottom: 16, lineHeight: 1.2 }}>
          El SGI que tu empresa necesita para <span style={{ color: "#D4A017" }}>cumplir con todas las normas</span>
        </h1>
        <p style={{ color: "#C8B080", fontSize: 18, marginBottom: 32, maxWidth: 640, margin: "0 auto 32px", lineHeight: 1.6 }}>
          SafetyPro integra ISO 45001, 14001, 9001 y 27001 en una sola plataforma con IA predictiva, 
          automatización de procesos y gestión financiera SST.
        </p>
        <div style={{ display: "flex", justifyContent: "center", gap: 12, flexWrap: "wrap" }}>
          <Link href="https://safetypro-frontend.vercel.app/pricing"
            style={{ padding: "14px 32px", background: "#D4A017", color: "#0F0D0A", borderRadius: 10, fontWeight: 700, fontSize: 15, textDecoration: "none", display: "inline-flex", alignItems: "center", gap: 8 }}>
            Comenzar prueba gratis <ArrowRight size={18} />
          </Link>
          <Link href="https://safetypro-frontend.vercel.app/login"
            style={{ padding: "14px 32px", background: "transparent", color: "#D4A017", border: "1px solid rgba(212,160,23,0.3)", borderRadius: 10, fontWeight: 600, fontSize: 15, textDecoration: "none" }}>
            Iniciar sesión
          </Link>
        </div>
      </section>

      {/* Normas ISO */}
      <section style={{ maxWidth: 960, margin: "0 auto", padding: "40px 20px" }}>
        <div style={{ display: "flex", justifyContent: "center", gap: 20, flexWrap: "wrap" }}>
          {standards.map(s => (
            <div key={s.name} style={{ background: "#201C14", border: "1px solid rgba(212,160,23,0.15)", borderRadius: 12, padding: "16px 24px", textAlign: "center", minWidth: 160 }}>
              <div style={{ color: "#D4A017", fontWeight: 700, fontSize: 15 }}>{s.name}</div>
              <div style={{ color: "#C8B080", fontSize: 12, marginTop: 4 }}>{s.desc}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Problemas que resuelve */}
      <section style={{ maxWidth: 960, margin: "0 auto", padding: "40px 20px" }}>
        <h2 style={{ fontFamily: "Syne, sans-serif", fontSize: 28, fontWeight: 800, color: "#D4A017", marginBottom: 32, textAlign: "center" }}>
          Problemas que resolvemos
        </h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 16 }}>
          {problems.map(p => (
            <div key={p.title} style={{ background: "#201C14", border: "1px solid rgba(212,160,23,0.1)", borderRadius: 12, padding: 20 }}>
              <p.icon size={24} color="#D4A017" style={{ marginBottom: 12 }} />
              <h3 style={{ color: "#F5ECD7", fontWeight: 600, fontSize: 15, marginBottom: 8 }}>{p.title}</h3>
              <p style={{ color: "#C8B080", fontSize: 13, lineHeight: 1.6 }}>{p.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Módulos */}
      <section style={{ maxWidth: 960, margin: "0 auto", padding: "40px 20px" }}>
        <h2 style={{ fontFamily: "Syne, sans-serif", fontSize: 28, fontWeight: 800, color: "#D4A017", marginBottom: 32, textAlign: "center" }}>
          Lo que incluye SafetyPro
        </h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 16 }}>
          {modules.map(m => (
            <div key={m.title} style={{ background: "#201C14", border: "1px solid rgba(212,160,23,0.1)", borderRadius: 12, padding: 20 }}>
              <m.icon size={24} color="#D4A017" style={{ marginBottom: 12 }} />
              <h3 style={{ color: "#F5ECD7", fontWeight: 600, fontSize: 15, marginBottom: 8 }}>{m.title}</h3>
              <p style={{ color: "#C8B080", fontSize: 13, lineHeight: 1.6 }}>{m.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Final */}
      <section style={{ textAlign: "center", padding: "60px 20px" }}>
        <h2 style={{ fontFamily: "Syne, sans-serif", fontSize: 28, fontWeight: 800, color: "#F5ECD7", marginBottom: 16 }}>
          ¿Listo para transformar tu gestión SST?
        </h2>
        <p style={{ color: "#C8B080", fontSize: 15, marginBottom: 28, maxWidth: 480, margin: "0 auto 28px" }}>
          Prueba SafetyPro gratis por 7 días. Sin compromiso, con todos los módulos activos.
        </p>
        <Link href="https://safetypro-frontend.vercel.app/pricing"
          style={{ padding: "14px 32px", background: "#D4A017", color: "#0F0D0A", borderRadius: 10, fontWeight: 700, fontSize: 15, textDecoration: "none", display: "inline-flex", alignItems: "center", gap: 8 }}>
          Comenzar prueba gratis <ArrowRight size={18} />
        </Link>
      </section>
    </main>
  );
}
