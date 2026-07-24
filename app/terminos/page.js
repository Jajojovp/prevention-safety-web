export const metadata = {
  title: "Términos y Condiciones | Prevention & Safety",
  description: "Términos y condiciones de uso del sitio web Prevention & Safety. Última actualización: Julio 2026.",
  robots: { index: true, follow: true },
};

const sections = [
  {
    title: "1. Identificación del Responsable",
    content: "Prevention & Safety SpA, sociedad chilena, RUT pendiente de inscripción, domiciliada en Valdivia, Región de Los Ríos, Chile. Contacto: contacto@preventionandsafety.com."
  },
  {
    title: "2. Aceptación de los Términos",
    content: "Al acceder y utilizar este sitio web, el usuario acepta los presentes términos y condiciones. Si no está de acuerdo con alguno de estos términos, debe abstenerse de utilizar el sitio."
  },
  {
    title: "3. Uso del Sitio Web",
    content: "El usuario se compromete a utilizar el sitio web y sus servicios de conformidad con la ley, la moral, las buenas costumbres y el orden público. Queda prohibido utilizar el sitio con fines ilícitos o que puedan dañar, inutilizar o deteriorar el sitio web."
  },
  {
    title: "4. Propiedad Intelectual",
    content: "Todos los contenidos del sitio web (textos, imágenes, logotipos, diseño, código fuente) son propiedad de Prevention & Safety SpA o de sus licenciantes, y están protegidos por las leyes de propiedad intelectual chilenas e internacionales."
  },
  {
    title: "5. Herramientas y Calculadoras",
    content: "Las herramientas, calculadoras y generadores disponibles en el sitio tienen fines informativos y referenciales. Los resultados entregados no constituyen asesoría profesional ni reemplazan la evaluación de un prevencionista de riesgos o abogado laboral certificado."
  },
  {
    title: "6. Limitación de Responsabilidad",
    content: "Prevention & Safety SpA no será responsable por daños directos o indirectos derivados del uso de la información o herramientas proporcionadas en el sitio web. El usuario asume la responsabilidad del uso que dé a los resultados obtenidos."
  },
  {
    title: "7. Enlaces a Terceros",
    content: "El sitio puede contener enlaces a sitios web de terceros (mutualidades, OTEC, SENCE, entre otros). Prevention & Safety SpA no tiene control sobre dichos sitios ni asume responsabilidad por su contenido o prácticas de privacidad."
  },
  {
    title: "8. Modificaciones",
    content: "Prevention & Safety SpA se reserva el derecho de modificar estos términos y condiciones en cualquier momento. Las modificaciones entrarán en vigor inmediatamente después de su publicación en el sitio."
  },
  {
    title: "9. Legislación Aplicable",
    content: "Estos términos se rigen por la legislación chilena. Cualquier controversia será sometida a los tribunales de Valdivia, Chile."
  },
];

export default function TerminosPage() {
  return (
    <main style={{ maxWidth: 760, margin: "0 auto", padding: "40px 20px", background: "#0F0D0A", minHeight: "100vh" }}>
      <h1 style={{ fontFamily: "Syne, sans-serif", fontSize: 32, fontWeight: 800, color: "#D4A017", marginBottom: 8 }}>
        Términos y Condiciones
      </h1>
      <p style={{ color: "#C8B080", fontSize: 13, marginBottom: 32 }}>
        Última actualización: Julio 2026
      </p>
      {sections.map(s => (
        <div key={s.title} style={{ marginBottom: 28 }}>
          <h2 style={{ fontFamily: "Syne, sans-serif", fontSize: 18, fontWeight: 700, color: "#F5ECD7", marginBottom: 8 }}>
            {s.title}
          </h2>
          <p style={{ color: "#C8B080", fontSize: 14, lineHeight: "1.7" }}>
            {s.content}
          </p>
        </div>
      ))}
    </main>
  );
}
