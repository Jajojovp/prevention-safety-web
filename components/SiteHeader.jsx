import Link from "next/link";
import Image from "next/image";

const NAV = [
  { href: "/herramientas", label: "Herramientas" },
  { href: "/conocimiento", label: "Conocimiento" },
  { href: "/noticias", label: "Noticias" },
  { href: "/soluciones/saas", label: "SafetyPro SaaS" },
];

export default function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-gold/10 bg-coal/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3">
        <Link href="/" className="flex items-center gap-3 group">
          <Image
            src="/logo.png"
            alt="Prevention & Safety"
            width={44}
            height={44}
            className="rounded-full border-2 border-gold shadow-[0_0_12px_rgba(212,160,23,0.3)] object-cover"
          />
          <span className="font-display font-bold text-lg tracking-tight text-cream group-hover:text-gold transition-colors">
            Prevention<span className="text-gold">&amp;</span>Safety
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-8 font-body text-sm font-medium text-cream/60">
          {NAV.map((item) => (
            <Link key={item.href} href={item.href} className="hover:text-gold transition-colors">
              {item.label}
            </Link>
          ))}
        </nav>

        <Link
          href="/herramientas"
          className="rounded-full bg-gold px-5 py-2.5 text-sm font-semibold text-coal hover:bg-gold-light transition-colors"
        >
          Explorar herramientas
        </Link>
      </div>
    </header>
  );
}
