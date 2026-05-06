import SiteShell from "@/components/SiteShell";
import ProblemSolutionSection from "@/components/ProblemSolutionSection";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const Teams = () => {
  const { ref, isVisible } = useScrollAnimation();
  return (
    <SiteShell>
      {/* Custom Hero for Teams Page */}
      <section ref={ref} className="px-4 pt-24 pb-12 mt-12">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-12 md:grid-cols-2 items-center">
            <div className={`space-y-6 opacity-0 ${isVisible ? "animate-fade-up" : ""}`}>
              <div>
                <p className="text-sm font-bold uppercase tracking-[0.22em] text-primary mb-2">Leadership</p>
                <h1 className="text-4xl md:text-5xl font-black tracking-tight text-foreground">The Softtrades Team</h1>
              </div>
              <p className="text-lg text-muted-foreground leading-relaxed">Named specialists, clear ownership, and visible delivery from day one. Softtrades pairs leadership, engineering, and design roles so every project has the right people on the right work stream.</p>
              <div className="grid grid-cols-2 gap-4">
                <div className="rounded-lg bg-primary/10 p-4">
                  <div className="text-2xl font-bold text-primary">4</div>
                  <div className="text-sm text-muted-foreground">core leaders</div>
                </div>
                <div className="rounded-lg bg-primary/10 p-4">
                  <div className="text-2xl font-bold text-primary">12</div>
                  <div className="text-sm text-muted-foreground">delivery disciplines</div>
                </div>
                <div className="rounded-lg bg-primary/10 p-4">
                  <div className="text-2xl font-bold text-primary">24/7</div>
                  <div className="text-sm text-muted-foreground">support rhythm</div>
                </div>
                <div className="rounded-lg bg-primary/10 p-4">
                  <div className="text-2xl font-bold text-primary">10+</div>
                  <div className="text-sm text-muted-foreground">years experience</div>
                </div>
              </div>
            </div>
            <div className={`overflow-hidden rounded-2xl opacity-0 ${isVisible ? "animate-fade-up" : ""}`} style={{ animationDelay: "0.12s" }}>
              <img src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=800&q=80" alt="Softtrades team" className="w-full h-full object-cover" />
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 pb-24">
        <div className="mx-auto grid max-w-7xl gap-8 rounded-[2.25rem] border border-border/60 bg-card/90 p-8 shadow-[0_20px_80px_-24px_hsl(208_75%_22%_/.18)] lg:grid-cols-[0.9fr_1.1fr]">
          <div className="overflow-hidden rounded-[1.75rem] border border-border/60">
            <img src="https://images.unsplash.com/photo-1531482615713-2afd69097998?w=800&q=80" alt="Team planning in a boardroom" className="h-full w-full object-cover" />
          </div>
          <div className="space-y-5">
            <p className="text-sm font-bold uppercase tracking-[0.22em] text-primary">Operating style</p>
            <h2 className="text-3xl font-black tracking-tight text-foreground md:text-4xl">A small leadership layer and a focused production team.</h2>
            <p className="text-lg leading-8 text-muted-foreground">
              The structure keeps decision-making quick, the execution path visible, and the quality bar consistent across strategy, build, and support.
            </p>
            <div className="grid gap-4 sm:grid-cols-3">
              {[
                { value: "Discovery", label: "Scope and priorities" },
                { value: "Delivery", label: "Sprint cadence" },
                { value: "Support", label: "Ongoing care" },
              ].map((item) => (
                <div key={item.value} className="rounded-2xl border border-border/60 bg-muted/40 p-4 transition-transform duration-300 hover:-translate-y-1">
                  <div className="text-lg font-black text-foreground">{item.value}</div>
                  <div className="text-sm text-muted-foreground">{item.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <ProblemSolutionSection />
    </SiteShell>
  );
};

export default Teams;
