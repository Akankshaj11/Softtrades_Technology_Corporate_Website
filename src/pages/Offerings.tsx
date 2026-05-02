import SiteShell from "@/components/SiteShell";
import FeaturesSection from "@/components/FeaturesSection";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const Offerings = () => {
  const { ref, isVisible } = useScrollAnimation();
  return (
    <SiteShell>
      {/* Custom Hero for Offerings Page */}
      <section ref={ref} className="px-4 pt-24 pb-12 mt-12 bg-gradient-to-br from-primary/10 to-transparent">
        <div className="mx-auto max-w-7xl">
          <div className="space-y-6">
            <div className={`opacity-0 ${isVisible ? "animate-fade-up" : ""}`}>
              <p className="text-sm font-bold uppercase tracking-[0.22em] text-primary mb-2">Services</p>
              <h1 className="text-4xl md:text-5xl font-black tracking-tight text-foreground">Software Services Built for Your Business</h1>
            </div>
            <p className={`text-lg text-muted-foreground leading-relaxed max-w-3xl opacity-0 ${isVisible ? "animate-fade-up" : ""}`} style={{ animationDelay: "0.08s" }}>
              Services that cover trading, mobile, web, and workflow automation. Every offering is scoped around dependable delivery, integration readiness, and a polished client experience that feels enterprise-grade.
            </p>
            <div className={`grid grid-cols-2 md:grid-cols-3 gap-4 pt-4 opacity-0 ${isVisible ? "animate-fade-up" : ""}`} style={{ animationDelay: "0.16s" }}>
              <div className="rounded-lg bg-card border border-border/50 p-4">
                <div className="text-2xl font-bold text-primary">8</div>
                <div className="text-sm text-muted-foreground">service lanes</div>
              </div>
              <div className="rounded-lg bg-card border border-border/50 p-4">
                <div className="text-2xl font-bold text-primary">3</div>
                <div className="text-sm text-muted-foreground">platform types</div>
              </div>
              <div className="rounded-lg bg-card border border-border/50 p-4">
                <div className="text-2xl font-bold text-primary">99%</div>
                <div className="text-sm text-muted-foreground">delivery focus</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <FeaturesSection />

      <section className="px-4 pt-8 pb-24">
        <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-3">
          {[
            { title: "Trading and automation", text: "Strategy execution, analytics, and process automation with tight control surfaces.", image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&q=80" },
            { title: "Business applications", text: "Web and mobile products designed for operations, customer engagement, and reporting.", image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=600&q=80" },
            { title: "Integration and support", text: "Payment gateways, workflows, and post-launch support built into the delivery path.", image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=600&q=80" },
          ].map((item) => (
            <article key={item.title} className="rounded-[2rem] border border-border/60 bg-card/90 p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
              <div className="mb-4 h-44 overflow-hidden rounded-[1.5rem] bg-muted">
                <img src={item.image} alt={item.title} className="h-full w-full object-cover" />
              </div>
              <h3 className="text-xl font-bold text-foreground">{item.title}</h3>
              <p className="mt-3 text-sm leading-7 text-muted-foreground">{item.text}</p>
            </article>
          ))}
        </div>
      </section>
    </SiteShell>
  );
};

export default Offerings;
