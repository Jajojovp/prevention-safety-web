import Link from "next/link";
import { CATEGORIES } from "@/lib/tools";

export default function SiteFooter() {
  return (
    <footer className="border-t border-gold/10 bg-coal text-cream">
      <div className="mx-auto max-w-7xl px-6 py-16 grid grid-cols-2 md:grid-cols-5 gap-10">
        <div className="col-span-2">
          <span className="font-display font-bold text-lg text-gold">Prevention&Safety</span>
          <p className="mt-3 text-sm text-cream/60 max-w-xs">
            Ecosistema de herramientas, conocimiento e inteligencia artificial para seguridad,
            salud ocupacional, calidad y medio ambiente en Latinoamérica.
          </p>
        </div>

        <div>
          <h4 className="font-display text-xs uppercase tracking-[0.15em] text-gold-light mb-4">
            Categorías
          </h4>
          <ul className="space-y-2.5 text-sm text-cream/70">
            {CATEGORIES.map((c) => (
              <li key={c.slug}>
                <Link href={`/herramientas?categoria=${c.slug}`} className="hover:text-gold transition-colors">
                  {c.short}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-display text-xs uppercase tracking-[0.15em] text-gold-light mb-4">
            Ecosistema
          </h4>
          <ul className="space-y-2.5 text-sm text-cream/70">
            <li><Link href="/soluciones/saas" className="hover:text-gold transition-colors">SafetyPro SaaS</Link></li>
            <li><Link href="/soluciones/app" className="hover:text-gold transition-colors">App Android</Link></li>
            <li><Link href="/conocimiento" className="hover:text-gold transition-colors">Blog y biblioteca</Link></li>
            <li><Link href="/marketplace" className="hover:text-gold transition-colors">Marketplace</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-display text-xs uppercase tracking-[0.15em] text-gold-light mb-4">
            Legal
          </h4>
          <ul className="space-y-2.5 text-sm text-cream/70">
            <li><Link href="/privacidad" className="hover:text-gold transition-colors">Privacidad</Link></li>
            <li><Link href="/terminos" className="hover:text-gold transition-colors">Términos de uso</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-cream/10 py-6 text-center text-xs text-cream/40 font-mono">
        © {new Date().getFullYear()} Prevention & Safety · Valdivia, Chile
      </div>
    </footer>
  );
}
