import { useState } from "react";
import { Menu, X } from "lucide-react";

const SiteHeader = () => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const links = [
    { href: "#map", label: "Карта" },
    { href: "#about", label: "О проекте" },
  ];

  return (
    <header className="sticky top-0 z-40 bg-cream/80 backdrop-blur-md border-b border-bronze/10">
      <div className="container flex items-center justify-between h-14 px-4">
        <a href="#" className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-full bronze-gradient flex items-center justify-center">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" className="text-cream">
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" fill="currentColor"/>
            </svg>
          </div>
          <span className="font-heading text-lg font-bold text-forest hidden sm:inline">
            Партизанки Беларуси
          </span>
        </a>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-6">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="font-body text-sm text-muted-foreground hover:text-forest transition-colors"
            >
              {l.label}
            </a>
          ))}
        </nav>

        {/* Mobile toggle */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden w-8 h-8 flex items-center justify-center text-forest"
          aria-label="Меню"
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile nav */}
      {mobileOpen && (
        <nav className="md:hidden border-t border-bronze/10 bg-cream py-3 px-4 space-y-2">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setMobileOpen(false)}
              className="block font-body text-sm py-2 text-muted-foreground hover:text-forest"
            >
              {l.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
};

export default SiteHeader;
