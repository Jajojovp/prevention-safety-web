import Link from "next/link";

const NAV = [
  { href: "/herramientas", label: "Herramientas" },
  { href: "/conocimiento", label: "Conocimiento" },
  { href: "/noticias", label: "Noticias" },
  { href: "/soluciones/saas", label: "SaaS" },
  { href: "/soluciones/app", label: "App Android" },
];

export default function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-ink/10 bg-paper/90 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link href="/" className="flex items-center gap-2.5 group">
          <span className="flex h-8 w-8 items-center justify-center rounded-sm bg-coal text-gold font-display font-bold text-sm">
            P&S
          </span>
          <span className="font-display font-bold text-lg tracking-tight text-ink group-hover:text-gold transition-colors">
            Prevention<span className="text-gold">&</span>Safety
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-8 font-body text-sm font-medium text-ink-soft">
          {NAV.map((item) => (
            <Link key={item.href} href={item.href} className="hover:text-ink transition-colors">
              {item.label}
            </Link>
          ))}
        </nav>

        <Link
          href="/herramientas"
          className="rounded-full bg-coal px-5 py-2.5 text-sm font-semibold text-gold hover:bg-ink transition-colors"
        >
          Explorar herramientas
        </Link>
      </div>
    </header>
  );
}
