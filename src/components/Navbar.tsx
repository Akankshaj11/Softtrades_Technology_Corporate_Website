import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { Link } from "react-router-dom";
import { NavLink } from "@/components/NavLink";
import { softtradesLogo } from "@/lib/branding";
import { cn } from "@/lib/utils";
import LanguageSwitcher from "@/components/LanguageSwitcher";

const links = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Offerings", href: "/offerings" },
  { label: "Projects", href: "/projects" },
  { label: "Teams", href: "/teams" },
  { label: "Careers", href: "/careers" },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        scrolled
          ? "border-b border-accent-foreground/10 bg-accent/95 py-3 shadow-lg backdrop-blur-xl"
          : "bg-accent py-4 shadow-md",
      )}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6">
        <Link to="/" className="group flex items-center -ml-1" onClick={() => setOpen(false)}>
          <img
            src={softtradesLogo}
            alt="Softtrades Technology"
            className="h-9 w-auto transition-transform duration-300 group-hover:scale-[1.02]"
          />
        </Link>

        <div className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <NavLink
              key={l.href}
              to={l.href}
              className="nav-link-item relative px-3 py-2 text-sm font-semibold text-accent-foreground/80 transition-colors hover:text-accent-foreground"
              activeClassName="text-accent-foreground"
            >
              {l.label}
            </NavLink>
          ))}
          <div className="ml-4 flex items-center">
            <LanguageSwitcher scrolled={scrolled} />
          </div>
          <Link
            to="/contact"
            className="ml-4 inline-flex items-center rounded-full bg-primary px-6 py-2.5 text-sm font-bold text-primary-foreground shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:opacity-95 hover:shadow-md"
          >
            Contact Us
          </Link>
        </div>

        <button
          type="button"
          className="rounded-lg p-2 text-accent-foreground transition-colors hover:bg-accent-foreground/10 md:hidden"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-label={open ? "Close menu" : "Open menu"}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      <div
        className={cn(
          "overflow-hidden border-t border-accent-foreground/10 bg-accent/98 backdrop-blur-xl transition-all duration-300 md:hidden",
          open ? "max-h-[480px] opacity-100" : "max-h-0 opacity-0 border-transparent",
        )}
      >
        <div className="space-y-1 px-4 py-4">
          {links.map((l) => (
            <NavLink
              key={l.href}
              to={l.href}
              onClick={() => setOpen(false)}
              className="block rounded-xl px-3 py-3 font-medium text-accent-foreground transition-colors hover:bg-accent-foreground/10"
              activeClassName="bg-accent-foreground/10 text-primary"
            >
              {l.label}
            </NavLink>
          ))}
          <div className="flex justify-center py-3 border-t border-accent-foreground/10 mt-3">
            <LanguageSwitcher scrolled={true} />
          </div>
          <Link
            to="/contact"
            onClick={() => setOpen(false)}
            className="mt-2 inline-flex w-full items-center justify-center rounded-full bg-primary py-3.5 font-semibold text-primary-foreground"
          >
            Contact Us
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
