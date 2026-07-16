import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { NavLink } from "@/components/NavLink";
import { softtradesLogo } from "@/lib/branding";
import { cn } from "@/lib/utils";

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
  const location = useLocation();
  const isHomePage = location.pathname === "/";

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
        scrolled || open || !isHomePage
          ? "border-b border-blue-800/30 bg-blue-900 py-3 shadow-lg"
          : "bg-transparent py-5 border-b border-transparent shadow-none",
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
              className="nav-link-item relative px-3 py-2 text-sm font-semibold text-white/80 transition-colors hover:text-white"
              activeClassName="text-white font-extrabold"
            >
              {l.label}
            </NavLink>
          ))}
          <Link
            to="/contact"
            className="ml-4 inline-flex items-center rounded-lg bg-white px-6 py-2.5 text-sm font-bold text-blue-900 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-white/95 hover:shadow-md"
          >
            Contact Us
          </Link>
        </div>

        <button
          type="button"
          className="rounded-lg p-2 text-white transition-colors hover:bg-white/10 md:hidden"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-label={open ? "Close menu" : "Open menu"}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      <div
        className={cn(
          "overflow-hidden border-t border-blue-800/30 bg-blue-900 transition-all duration-300 md:hidden",
          open ? "max-h-[480px] opacity-100" : "max-h-0 opacity-0 border-transparent",
        )}
      >
        <div className="space-y-1 px-4 py-4">
          {links.map((l) => (
            <NavLink
              key={l.href}
              to={l.href}
              onClick={() => setOpen(false)}
              className="block rounded-xl px-3 py-3 font-medium text-white/80 transition-colors hover:bg-white/10"
              activeClassName="bg-white/10 text-white font-bold"
            >
              {l.label}
            </NavLink>
          ))}
          <Link
            to="/contact"
            onClick={() => setOpen(false)}
            className="mt-4 inline-flex w-full items-center justify-center rounded-lg bg-white py-3.5 font-semibold text-blue-900"
          >
            Contact Us
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
