import SiteShell from "@/components/SiteShell";
import ContactSection from "@/components/ContactSection";
import CTASection from "@/components/CTASection";
import { contactMethods } from "@/content/siteData";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const Contact = () => {
  const { ref, isVisible } = useScrollAnimation();
  return (
    <SiteShell>
      {/* Custom Hero for Contact Page */}
      <section ref={ref} className="px-4 pt-24 pb-12 mt-12 bg-secondary/50">
        <div className="mx-auto max-w-7xl">
          <div className={`text-center space-y-6 opacity-0 ${isVisible ? "animate-fade-up" : ""}`}>
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.22em] text-primary mb-2">Get in Touch</p>
              <h1 className="text-4xl md:text-5xl font-black tracking-tight text-foreground">Let's Talk About Your Project</h1>
            </div>
            <p className="text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto">We usually respond fastest when your request includes the business goal, desired launch window, and any systems that need to be integrated.</p>
            <div className="flex flex-wrap justify-center gap-8 pt-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">1 day</div>
                <div className="text-sm text-muted-foreground">typical response window</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">3</div>
                <div className="text-sm text-muted-foreground">contact channels</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">Pune</div>
                <div className="text-sm text-muted-foreground">base location</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 pb-14">
        <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-4">
          {contactMethods.map((method) => (
            <a key={method.label} href={method.href} className="rounded-[2rem] border border-border/60 bg-card/90 p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
              <div className="text-sm font-bold uppercase tracking-[0.2em] text-primary">{method.label}</div>
              <div className="mt-2 text-lg font-semibold text-foreground">{method.value}</div>
            </a>
          ))}
        </div>
      </section>

      <ContactSection />
      <CTASection />
    </SiteShell>
  );
};

export default Contact;
