import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { Link } from "react-router-dom";
import { NavLink } from "@/components/NavLink";
import { softtradesLogo } from "@/lib/branding";

const links = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Offerings", href: "/offerings" },
  { label: "Projects", href: "/projects" },
  { label: "Teams", href: "/teams" },
  { label: "Careers", href: "/careers" },
  // { label: "Reviews", href: "/reviews" },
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
    <nav className="fixed top-0 left-0 right-0 z-50 bg-accent text-accent-foreground shadow-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6">
        <Link to="/" className="flex items-center -ml-1">
          <img
            src={softtradesLogo}
            alt="Softtrades Technology"
            className="h-9 w-auto"
          />
        </Link>

        <div className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <NavLink
              key={l.href}
              to={l.href}
              className="text-sm font-semibold text-accent-foreground/80 transition-colors hover:text-accent-foreground"
              activeClassName="text-accent-foreground"
            >
              {l.label}
            </NavLink>
          ))}
          <Link
            to="/contact"
            className="bg-primary text-primary-foreground text-sm font-bold px-6 py-2.5 rounded-full hover:opacity-90 transition-opacity shadow-sm"
          >
            Contact Us
          </Link>
        </div>

        <button
          className="text-accent-foreground md:hidden"
          onClick={() => setOpen(!open)}
        >
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {open && (
        <div className="md:hidden space-y-3 border-t border-accent-foreground/10 bg-accent/95 px-4 py-4 backdrop-blur-xl">
          {links.map((l) => (
            <NavLink key={l.href} to={l.href} onClick={() => setOpen(false)} className="block text-accent-foreground font-medium py-2" activeClassName="text-primary">
              {l.label}
            </NavLink>
          ))}
          <Link to="/contact" onClick={() => setOpen(false)} className="inline-flex w-fit items-center justify-start bg-primary text-primary-foreground font-semibold py-3 px-5 rounded-full">
            Contact Us
          </Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
