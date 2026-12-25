import { siteContent } from "@/data/siteContent";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 bg-[var(--bg)]/90 backdrop-blur border-b border-[var(--border)]">
      <nav className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <a href="#home" className="flex items-center gap-2 font-serif text-[var(--forest)] text-lg">
          <span className="w-8 h-8 rounded-full bg-[var(--forest)]" />
          ROOTS TO LIFE
        </a>
        <ul className="hidden md:flex gap-6 text-sm text-[var(--muted)]">
          {siteContent.nav.map(n => <li key={n.label}><a href={n.href} className="hover:text-[var(--forest)]">{n.label}</a></li>)}
        </ul>
        <a href="#contact" className="hidden md:inline-block px-5 py-2 rounded-full bg-[var(--forest)] text-white text-sm">Partner With Us</a>
      </nav>
    </header>
  );
}
