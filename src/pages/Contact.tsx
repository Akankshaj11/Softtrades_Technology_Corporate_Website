import SiteShell from "@/components/SiteShell";
import ContactSection from "@/components/ContactSection";
import CTASection from "@/components/CTASection";
import { contactMethods } from "@/content/siteData";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const Contact = () => {
  const { ref, isVisible } = useScrollAnimation();
  return (
    <SiteShell animatePage={false}>
      <div className="bg-gradient-to-b from-[#0a152e] to-[#020813] min-h-screen text-slate-200">
        {/* Custom Hero for Contact Page */}
        <section ref={ref} className="px-4 pt-24 pb-12 mt-12 bg-transparent">
          <div className="mx-auto max-w-7xl">
            <div className={`text-center space-y-6 opacity-0 ${isVisible ? "animate-fade-up" : ""}`}>
              <div>
                <p className="text-sm font-bold uppercase tracking-[0.22em] text-primary mb-2">Get in Touch</p>
                <h1 className="text-3xl md:text-4xl font-black tracking-tight text-white">Let's Talk About Your Project</h1>
              </div>
              <div className="flex flex-wrap justify-center gap-8 pt-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary">1 day</div>
                  <div className="text-sm text-slate-400">typical response window</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary">3</div>
                  <div className="text-sm text-slate-400">contact channels</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary">Pune</div>
                  <div className="text-sm text-slate-400">base location</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="px-4 pb-14">
          <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-4">
            {contactMethods.map((method) => (
              <a key={method.label} href={method.href} className="rounded-lg border border-slate-800 bg-[#0a152e] p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:bg-[#14264e] hover:border-primary/30">
                <div className="text-sm font-bold uppercase tracking-[0.2em] text-primary">{method.label}</div>
                <div className="mt-2 text-lg font-semibold text-white">{method.value}</div>
              </a>
            ))}
          </div>
        </section>

        <hr className="border-white/10 max-w-7xl mx-auto" />
        <ContactSection />

        <hr className="border-white/10 max-w-7xl mx-auto" />
        <CTASection />
      </div>
    </SiteShell>
  );
};

export default Contact;
