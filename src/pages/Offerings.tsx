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
    </SiteShell>
  );
};

export default Offerings;
