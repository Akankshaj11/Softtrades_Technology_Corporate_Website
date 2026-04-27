import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

const links = [
  { label: "Home", href: "#home" },
  { label: "Teams", href: "#teams" },
  { label: "About Us", href: "#about-us" },
  { label: "Offerings", href: "#offerings" },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-background/90 backdrop-blur-xl shadow-sm border-b border-border/50"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <a href="#" className="flex items-center">
          <img
            src={scrolled ? "/logo.svg" : "/logo-white.svg"}
            alt="Softtrades Technology"
            className="h-9 w-auto"
          />
        </a>

        <div className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className={`text-sm font-semibold transition-colors ${
                scrolled ? "text-foreground/70 hover:text-primary" : "text-white/80 hover:text-white"
              }`}
            >
              {l.label}
            </a>
          ))}
          <a
            href="#contact-us"
            className="bg-accent text-accent-foreground text-sm font-bold px-6 py-2.5 rounded-full hover:opacity-90 transition-opacity shadow-sm"
          >
            Contact Us
          </a>
        </div>

        <button
          className={`md:hidden ${scrolled ? "text-foreground" : "text-primary-foreground"}`}
          onClick={() => setOpen(!open)}
        >
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-background/95 backdrop-blur-xl border-t border-border px-6 py-4 space-y-3">
          {links.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="block text-foreground font-medium py-2">
              {l.label}
            </a>
          ))}
          <a href="#contact-us" onClick={() => setOpen(false)} className="block text-center bg-accent text-accent-foreground font-semibold py-3 rounded-full">
            Contact Us
          </a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
