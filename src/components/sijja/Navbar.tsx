import { Instagram, Facebook, Phone } from "lucide-react";
import { useEffect, useState } from "react";

const links = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Courses", href: "#courses" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
];

export const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  const brandTextClass = scrolled ? "text-ink" : "text-white drop-shadow-sm";
  const eyebrowTextClass = scrolled ? "text-muted-foreground" : "text-white/80";
  const navLinkClass = scrolled ? "nav-link text-foreground/85 hover:text-foreground" : "nav-link";
  const ctaClass = scrolled
    ? "inline-flex items-center gap-2 text-sm text-foreground/80 hover:text-primary transition-colors"
    : "inline-flex items-center gap-2 text-sm text-white/90 hover:text-white transition-colors";
  const menuLineClass = scrolled ? "bg-foreground" : "bg-ivory";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-700 ${
        scrolled
          ? "bg-background/85 backdrop-blur-md border-b border-border/60 py-3"
          : "bg-transparent py-6"
      }`}
    >
      <div className={`container flex items-center justify-between ${scrolled ? "text-foreground" : "text-white"}`}>
        <a href="#home" className="flex items-baseline gap-2 group">
          <span className={`font-serif text-2xl md:text-3xl tracking-tight ${brandTextClass}`}>
            Sijja
          </span>
          <span className={`eyebrow text-[10px] hidden sm:inline ${eyebrowTextClass}`}>
            Makeup Studio
          </span>
        </a>

        <nav className="hidden lg:flex items-center gap-10">
          {links.map((l) => (
            <a key={l.href} href={l.href} className={navLinkClass}>
              {l.label}
            </a>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-4">
          <a href="tel:+9779800000000" className={ctaClass}>
            <Phone className="w-3.5 h-3.5" />
            Book a Seat
          </a>
        </div>

        <button
          aria-label="Menu"
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
          className={`lg:hidden inline-flex h-11 w-11 items-center justify-center rounded-full border transition-colors duration-300 ${
            scrolled
              ? "border-border/80 bg-background/80"
              : "border-white/30 bg-black/25 backdrop-blur-sm"
          }`}
        >
          <span className="sr-only">Toggle menu</span>
          <span className={`absolute block h-[2px] w-5 ${menuLineClass} transition-transform duration-300 ${open ? "translate-y-0 rotate-45" : "-translate-y-[6px]"}`} />
          <span className={`absolute block h-[2px] w-5 ${menuLineClass} transition-opacity duration-300 ${open ? "opacity-0" : "opacity-100"}`} />
          <span className={`absolute block h-[2px] w-5 ${menuLineClass} transition-transform duration-300 ${open ? "translate-y-0 -rotate-45" : "translate-y-[6px]"}`} />
        </button>
      </div>

      {/* Mobile menu */}
      <div
        className={`lg:hidden overflow-hidden transition-all duration-500 ${
          open ? "max-h-96 mt-4" : "max-h-0"
        } bg-background/95 backdrop-blur-md`}
      >
        <nav className="container flex flex-col gap-5 py-6">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="nav-link text-sm"
            >
              {l.label}
            </a>
          ))}
          <div className="flex gap-4 pt-2 border-t border-border/60">
            <Instagram className="w-4 h-4" />
            <Facebook className="w-4 h-4" />
          </div>
        </nav>
      </div>
    </header>
  );
};
