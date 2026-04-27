const quickLinks = [
  { label: "Home", href: "#home" },
  { label: "Teams", href: "#teams" },
  { label: "About Us", href: "#about-us" },
  { label: "Offerings", href: "#offerings" },
  { label: "Contact Us", href: "#contact-us" },
];

const offerings = [
  "Algo Trading Software",
  "Forex Solutions",
  "Agriculture Software",
  "Mobile Applications",
  "Web Applications",
  "Payment Integration",
];

const Footer = () => (
  <footer className="gradient-bg py-16 px-4">
    <div className="max-w-7xl mx-auto">
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
        <div>
          <img src="/logo-white.svg" alt="Softtrades Technology" className="h-10 w-auto mb-5" />
          <p className="text-white/50 text-sm leading-relaxed">
            Softtrades Technology Pvt Ltd — building reliable, domain-specific software for businesses that demand precision.
          </p>
        </div>

        <div>
          <h4 className="text-white font-bold mb-5 uppercase text-xs tracking-widest">Useful Links</h4>
          <ul className="space-y-3">
            {quickLinks.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="text-white/50 text-sm hover:text-white/90 transition-colors">{l.label}</a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-white font-bold mb-5 uppercase text-xs tracking-widest">Offerings</h4>
          <ul className="space-y-3">
            {offerings.map((o) => (
              <li key={o} className="text-white/50 text-sm">{o}</li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-white font-bold mb-5 uppercase text-xs tracking-widest">Contact</h4>
          <ul className="space-y-3">
            <li><a href="mailto:soft.trades01@gmail.com" className="text-white/50 text-sm hover:text-white/90 transition-colors break-all">soft.trades01@gmail.com</a></li>
            <li><a href="tel:+918788883025" className="text-white/50 text-sm hover:text-white/90 transition-colors">+91 87888 83025</a></li>
            <li className="text-white/50 text-sm">Pune, Maharashtra, India</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-white/30 text-sm">© 2026 Softtrades Technology Pvt Ltd. All rights reserved.</p>
        <p className="text-white/30 text-sm">Built for performance, reliability, and business growth</p>
      </div>
    </div>
  </footer>
);

export default Footer;
