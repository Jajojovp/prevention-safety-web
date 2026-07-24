export const metadata = {
  title: "Política de Privacidad | Prevention & Safety",
  description: "Política de privacidad de Prevention & Safety. Conoce cómo recopilamos, usamos y protegemos tus datos personales conforme a la Ley 19.628 de Chile y el GDPR.",
  robots: { index: true, follow: true },
};

const sections = [
  {
    title: "1. Identificación del Responsable",
    content: "Prevention & Safety SpA, sociedad chilena, RUT pendiente de inscripción, domiciliada en Valdivia, Región de Los Ríos, Chile. Contacto: contacto@preventionandsafety.com."
  },
  {
    title: "2. Datos que Recopilamos",
    content: "Podemos recopilar datos de contacto (nombre, correo electrónico, teléfono) cuando el usuario completa formularios en el sitio, se suscribe al boletín o solicita información. También recopilamos datos de navegación mediante cookies y tecnologías similares (dirección IP, tipo de navegador, páginas visitadas)."
  },
  {
    title: "3. Finalidad del Tratamiento",
    content: "Los datos personales se utilizan para: (a) responder consultas y solicitudes de información; (b) enviar comunicaciones comerciales y boletines informativos previo consentimiento; (c) mejorar la experiencia de navegación y el rendimiento del sitio; (d) cumplir obligaciones legales y regulatorias."
  },
  {
    title: "4. Base Legal",
    content: "El tratamiento de datos se fundamenta en la Ley 19.628 sobre Protección de la Vida Privada de Chile y, cuando corresponda, en el Reglamento General de Protección de Datos (GDPR) de la Unión Europea, Artículo 6, basado en el consentimiento del usuario y el interés legítimo del responsable."
  },
  {
    title: "5. Derechos ARCO",
    content: "El titular de los datos tiene derecho a ejercer los derechos de Acceso, Rectificación, Cancelación y Oposición (ARCO) conforme a la Ley 19.628. Para ejercer estos derechos, debe enviar una solicitud escrita a contacto@preventionandsafety.com, identificándose y especificando el derecho que desea ejercer."
  },
  {
    title: "6. Comunicación de Datos a Terceros",
    content: "No compartimos datos personales con terceros sin consentimiento del usuario, salvo obligación legal. Podemos utilizar servicios de terceros (Google Analytics, Google AdSense) que procesan datos anonimizados con fines estadísticos y publicitarios, bajo sus propias políticas de privacidad."
  },
  {
    title: "7. Cookies",
    content: "Este sitio utiliza cookies propias y de terceros para garantizar el funcionamiento del sitio, analizar el tráfico y personalizar contenido. El usuario puede gestionar las cookies desde la configuración de su navegador. Para más información, consulte nuestro banner de consentimiento de cookies."
  },
  {
    title: "8. Medidas de Seguridad",
    content: "Implementamos medidas técnicas y organizativas adecuadas para proteger los datos personales contra acceso no autorizado, pérdida o destrucción, incluyendo cifrado SSL/TLS en la transmisión de datos y acceso restringido a bases de datos."
  },
  {
    title: "9. Conservación de Datos",
    content: "Conservamos los datos personales mientras sea necesario para cumplir las finalidades descritas en esta política o mientras exista una obligación legal que lo requiera. Una vez cumplida la finalidad, los datos serán eliminados o anonimizados."
  },
  {
    title: "10. Modificaciones",
    content: "Prevention & Safety SpA se reserva el derecho de modificar esta política de privacidad en cualquier momento. Las modificaciones serán publicadas en esta página con la fecha de actualización correspondiente."
  },
  {
    title: "11. Contacto",
    content: "Para consultas sobre esta política de privacidad o para ejercer sus derechos ARCO, puede contactarnos en: contacto@preventionandsafety.com. Responderemos su solicitud dentro del plazo legal establecido."
  },
];

export default function PrivacidadPage() {
  return (
    <main style={{ maxWidth: 760, margin: "0 auto", padding: "40px 20px", background: "#0F0D0A", minHeight: "100vh" }}>
      <h1 style={{ fontFamily: "Syne, sans-serif", fontSize: 32, fontWeight: 800, color: "#D4A017", marginBottom: 8 }}>
        Política de Privacidad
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
