import SiteShell from "@/components/SiteShell";
import ProblemSolutionSection from "@/components/ProblemSolutionSection";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const Teams = () => {
  const { ref, isVisible } = useScrollAnimation();
  return (
    <SiteShell animatePage={false}>
      <div className="bg-gradient-to-b from-[#0a152e] to-[#020813] min-h-screen text-slate-200">
        {/* Custom Hero for Teams Page */}
        <section ref={ref} className="px-4 pt-24 pb-12 mt-12 bg-transparent">
          <div className="mx-auto max-w-7xl">
            <div className="grid gap-12 md:grid-cols-2 items-center">
              <div className={`space-y-6 opacity-0 ${isVisible ? "animate-fade-up" : ""}`}>
                <div>
                  <p className="text-sm font-bold uppercase tracking-[0.22em] text-primary mb-2">Leadership</p>
                  <h1 className="text-3xl md:text-4xl font-black tracking-tight text-white leading-tight">Engineering leadership built on visible milestones</h1>
                </div>
                <p className="text-lg text-slate-350 leading-relaxed">Softtrades Technology aligns named leadership, senior developers, and system architects to drive product delivery from day one. We establish clear project ownership and transparent sprints so you always know what is being built.</p>
                <div className="grid grid-cols-2 gap-4">
                  <div className="rounded-lg bg-[#0a152e]/50 border border-slate-800 p-4">
                    <div className="text-2xl font-bold text-primary">3</div>
                    <div className="text-sm text-slate-400">core leaders</div>
                  </div>
                  <div className="rounded-lg bg-[#0a152e]/50 border border-slate-800 p-4">
                    <div className="text-2xl font-bold text-primary">15+</div>
                    <div className="text-sm text-slate-400">delivery roles</div>
                  </div>
                  <div className="rounded-lg bg-[#0a152e]/50 border border-slate-800 p-4">
                    <div className="text-2xl font-bold text-primary">Daily</div>
                    <div className="text-sm text-slate-400">sync rhythm</div>
                  </div>
                  <div className="rounded-lg bg-[#0a152e]/50 border border-slate-800 p-4">
                    <div className="text-2xl font-bold text-primary">12+</div>
                    <div className="text-sm text-slate-400">years experience</div>
                  </div>
                </div>
              </div>
              <div className={`overflow-hidden rounded-lg border border-[#1e293b]/50 opacity-0 ${isVisible ? "animate-fade-up" : ""}`} style={{ animationDelay: "0.12s" }}>
                <img src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=800&q=80" alt="Softtrades team" className="w-full h-full object-cover" />
              </div>
            </div>
          </div>
        </section>

        <hr className="border-white/10 max-w-7xl mx-auto" />
        <section className="px-4 pb-24">
          <div className="mx-auto grid max-w-7xl gap-8 rounded-lg border border-slate-800 bg-[#0a152e] p-8 shadow-xl lg:grid-cols-[0.9fr_1.1fr]">
            <div className="overflow-hidden rounded-lg border border-slate-850">
              <img src="https://images.unsplash.com/photo-1531482615713-2afd69097998?w=800&q=80" alt="Team planning in a boardroom" className="h-full w-full object-cover" />
            </div>
            <div className="space-y-5">
              <p className="text-sm font-bold uppercase tracking-[0.22em] text-primary">Operating style</p>
              <h2 className="text-2xl font-black tracking-tight text-white md:text-3xl">Agile production workflow designed for speed and reliability.</h2>
              <p className="text-lg leading-8 text-slate-355">
                Our development structure keeps communication channels flat and execution cycles short. By removing intermediate management layers, our technical directors work directly with active sprint teams to keep code quality consistent across strategy, development, and scaling phases.
              </p>
              <div className="grid gap-4 sm:grid-cols-3">
                {[
                  { value: "Strategy", label: "Requirements & scoping" },
                  { value: "Cadence", label: "Continuous sprint releases" },
                  { value: "Assurance", label: "Strict code review checks" },
                ].map((item) => (
                  <div key={item.value} className="rounded-lg border border-slate-800 bg-slate-900/40 p-4 transition-transform duration-300 hover:-translate-y-1 hover:bg-slate-800/40">
                    <div className="text-lg font-black text-white">{item.value}</div>
                    <div className="text-sm text-slate-400">{item.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <hr className="border-white/10 max-w-7xl mx-auto" />
        <ProblemSolutionSection />
      </div>
    </SiteShell>
  );
};

export default Teams;
