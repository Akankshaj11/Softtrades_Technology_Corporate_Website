import { Link } from "react-router-dom";
import { FaLinkedinIn, FaInstagram } from "react-icons/fa6";
import { softtradesLogo } from "@/lib/branding";

const socialLinks = [
  { label: "LinkedIn", icon: FaLinkedinIn, href: "https://www.linkedin.com/company/softtrades-technology/?originalSubdomain=in" },
  { label: "Instagram", icon: FaInstagram, href: "https://www.instagram.com/softtrades_technology?igsh=MTJxaGMxczJ5czF2aA==" },
  // { label: "X", icon: FaXTwitter },
  // { label: "YouTube", icon: FaYoutube },
];

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "Teams", href: "/teams" },
  { label: "About Us", href: "/about" },
  { label: "Offerings", href: "/offerings" },
  { label: "Projects", href: "/projects" },
  { label: "Reviews", href: "/reviews" },
  { label: "Contact Us", href: "/contact" },
];

const offerings = [
  "Algo Trading Software",
  "Forex Solutions",
  "Agriculture Software",
  "Mobile Applications",
  "Web Applications",
  "Payment Integration",
  "Cloud Services",
  "Web Design",
];

const Footer = () => (
  <footer className="bg-blue-900 text-white py-16 px-4">
    <div className="max-w-7xl mx-auto">
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
        <div>
          <img src={softtradesLogo} alt="Softtrades Technology" className="h-9 w-auto mb-5" />
          <p className="text-white/80 text-sm leading-relaxed">
            Softtrades Technology Pvt Ltd — building reliable, domain-specific software for businesses that demand precision.
          </p>
        </div>

        <div>
          <h4 className="text-white font-bold mb-5 uppercase text-xs tracking-widest">Useful Links</h4>
          <ul className="space-y-3">
            {quickLinks.map((l) => (
              <li key={l.href}>
                <Link to={l.href} className="text-white/80 text-sm hover:text-white transition-colors">{l.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-white font-bold mb-5 uppercase text-xs tracking-widest">Offerings</h4>
          <ul className="space-y-3">
            {offerings.map((o) => (
              <li key={o} className="text-white/80 text-sm">{o}</li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-white font-bold mb-5 uppercase text-xs tracking-widest">Contact</h4>
          <ul className="space-y-3">
            <li><a href="mailto:hello@softtradestech.com" className="text-white/80 text-sm hover:text-white transition-colors break-all">hello@softtradestech.com</a></li>
            <li><a href="tel:+918788883025" className="text-white/80 text-sm hover:text-white transition-colors">+91 87888 83025</a></li>
            <li className="text-white/80 text-sm">Pune, Maharashtra, India</li>
          </ul>
        </div>
      </div>

      <div className="mb-8 flex items-center gap-4">
        <span className="text-white/80 text-sm uppercase tracking-[0.2em] font-bold">Follow</span>
        <div className="flex items-center gap-3">
          {socialLinks.map((social) => {
            const Icon = social.icon;
            return (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition-colors hover:bg-white hover:text-blue-900"
                title={social.label}
                aria-label={social.label}
              >
                <Icon className="h-4 w-4" />
              </a>
            );
          })}
        </div>
      </div>

      <div className="border-t border-white/20 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
        <div>
          <p className="text-white/80 text-sm">© 2026 Softtrades Technology Pvt Ltd. All rights reserved.</p>
          <p className="text-white/70 text-xs mt-1">CIN: U62099PN2026PTC255082</p>
        </div>
        <p className="text-white/80 text-sm">Built for performance, reliability, and business growth</p>
      </div>
    </div>
  </footer>
);

export default Footer;
