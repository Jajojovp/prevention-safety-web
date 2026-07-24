const MUTUALIDADES = [
  {
    nombre: "ACHS",
    desc: "Mayor cobertura de centros de salud a nivel nacional. Fuerte en programas de capacitación e-learning.",
  },
  {
    nombre: "Mutual de Seguridad",
    desc: "Fuerte presencia en industria y minería. Ofrece asesoría técnica en terreno.",
  },
  {
    nombre: "IST",
    desc: "Suele ser competitiva en tasas para PyMEs de comercio y servicios.",
  },
];

export default function ComparadorMutualidades() {
  return (
    <div className="rounded-2xl border border-gold/10 bg-surface p-6 md:p-8">
      <div className="grid sm:grid-cols-3 gap-4">
        {MUTUALIDADES.map((m) => (
          <div key={m.nombre} className="rounded-xl border border-gold/10 p-4">
            <h3 className="font-display font-bold text-cream text-[15px]">{m.nombre}</h3>
            <p className="mt-1.5 text-[13px] text-cream/70">{m.desc}</p>
          </div>
        ))}
      </div>

      <div className="mt-5 rounded-xl bg-amber-50 border border-amber-200 p-4 text-sm text-amber-800">
        La cotización adicional real depende de la tasa de siniestralidad de tu empresa (accidentabilidad y
        gravedad histórica) y se calcula según el D.S. 67. Ninguna mutualidad publica una tarifa fija: solicita
        cotización directa con tu historial de accidentabilidad.
      </div>

      <p className="mt-4 text-xs text-cream/70">
        Comparación informativa general. No constituye cotización, oferta comercial ni recomendación de
        afiliación a una mutualidad en particular.
      </p>
    </div>
  );
}
