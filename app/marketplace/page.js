export const metadata = {
  title: "Marketplace de proveedores SST, calidad y medio ambiente",
  description: "Directorio de consultores, mutualidades, laboratorios, OTEC y proveedores de EPP.",
  alternates: { canonical: "/marketplace" },
};

export default function MarketplacePage() {
  return (
    <div className="bg-paper min-h-[70vh]">
      <section className="mx-auto max-w-4xl px-6 py-24">
        <span className="font-mono text-xs uppercase tracking-[0.25em]" style={{ color: "#9c7a10" }}>Marketplace</span>
        <h1 className="mt-5 font-display text-4xl font-bold tracking-tight text-ink text-balance">
          El directorio de proveedores está en construcción.
        </h1>
        <p className="mt-5 max-w-xl text-lg text-ink-soft leading-relaxed">
          Consultores, mutualidades, laboratorios, empresas de EPP, OTEC y más.
        </p>
      </section>
    </div>
  );
}
