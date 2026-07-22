export const metadata = {
  title: "Noticias SST, ISO e Inteligencia Artificial",
  description: "Noticias sobre legislación laboral, normas ISO, tecnología aplicada a la prevención y medio ambiente.",
  alternates: { canonical: "/noticias" },
};

export default function NoticiasPage() {
  return (
    <div className="bg-paper min-h-[70vh]">
      <section className="mx-auto max-w-4xl px-6 py-24">
        <span className="font-mono text-xs uppercase tracking-[0.25em]" style={{ color: "#9c7a10" }}>Noticias</span>
        <h1 className="mt-5 font-display text-4xl font-bold tracking-tight text-ink text-balance">
          Sección de noticias en construcción.
        </h1>
        <p className="mt-5 max-w-xl text-lg text-ink-soft leading-relaxed">
          Resúmenes automáticos con IA sobre leyes, ISO, accidentes, tecnología y medio ambiente.
        </p>
      </section>
    </div>
  );
}
