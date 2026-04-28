import SiteShell from "@/components/SiteShell";
import HowItWorksSection from "@/components/HowItWorksSection";
import UseCasesSection from "@/components/UseCasesSection";

const About = () => {
  return (
    <SiteShell>
      {/* Custom Hero for About Page */}
      <section className="px-4 pt-24 pb-12">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-12 md:grid-cols-2 items-center">
            <div className="space-y-6">
              <div>
                <p className="text-sm font-bold uppercase tracking-[0.22em] text-primary mb-2">Our Story</p>
                <h1 className="text-4xl md:text-5xl font-black tracking-tight text-foreground">Delivery-First Software Studio</h1>
              </div>
              <p className="text-lg text-muted-foreground leading-relaxed">We combine product thinking, modern engineering, and careful support to help businesses ship software that holds up under real-world usage. Our focus is clear scope, calm delivery, and polish that feels professional.</p>
              <div className="pt-4 space-y-3 border-t border-border/50">
                <div className="flex items-start gap-3">
                  <div className="h-1 w-1 rounded-full bg-primary mt-2 flex-shrink-0"></div>
                  <span className="text-muted-foreground">120+ projects delivered across multiple industries</span>
                </div>
                <div className="flex items-start gap-3">
                  <div className="h-1 w-1 rounded-full bg-primary mt-2 flex-shrink-0"></div>
                  <span className="text-muted-foreground">4.9/5 average client satisfaction rating</span>
                </div>
                <div className="flex items-start gap-3">
                  <div className="h-1 w-1 rounded-full bg-primary mt-2 flex-shrink-0"></div>
                  <span className="text-muted-foreground">10+ business domains: trading, web, mobile, and automation</span>
                </div>
              </div>
            </div>
            <div className="overflow-hidden rounded-2xl">
              <img src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&q=80" alt="Softtrades company growth" className="w-full h-full object-cover" />
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 pb-24">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-2">
          <div className="rounded-[2rem] border border-border/60 bg-card/90 p-8 shadow-sm">
            <p className="text-sm font-bold uppercase tracking-[0.22em] text-primary">What we value</p>
            <h2 className="mt-3 text-3xl font-black tracking-tight text-foreground">Clear scope, calm delivery, and polish that feels professional.</h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {[
                "Structured planning and frequent review cycles",
                "Strong UI polish with light blue and grey brand tones",
                "Practical architecture for scaling and integration",
                "Client communication that stays predictable",
              ].map((item) => (
                <div key={item} className="rounded-2xl border border-border/60 bg-muted/40 p-4 text-sm leading-6 text-muted-foreground transition-transform duration-300 hover:-translate-y-1">
                  {item}
                </div>
              ))}
            </div>
          </div>
          <div className="overflow-hidden rounded-[2rem] border border-border/60 bg-card shadow-sm">
            <img src="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&q=80" alt="Corporate delivery illustration" className="h-full w-full object-cover" />
          </div>
        </div>
      </section>

      <HowItWorksSection />
      <UseCasesSection />
    </SiteShell>
  );
};

export default About;
