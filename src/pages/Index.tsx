import SiteShell from "@/components/SiteShell";
import PageHero from "@/components/PageHero";
import WhyChooseUsSection from "@/components/WhyChooseUsSection";
import WhyClientsTrustUs from "@/components/WhyClientsTrustUs";
import { testimonials, processSteps, technologyStack } from "@/content/siteData";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { useState, useEffect, Fragment } from "react";
import { FaAws } from "react-icons/fa6";
import {
  SiGit,
  SiGraphql,
  SiKubernetes,
  SiNodedotjs,
  SiPostgresql,
  SiPython,
  SiReact,
  SiRedis,
  SiTailwindcss,
  SiTypescript,
  SiDocker,
} from "react-icons/si";

// Map icon names to icon components
const iconMap: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  SiPython,
  SiReact,
  SiTypescript,
  SiNodedotjs,
  SiPostgresql,
  SiRedis,
  FaAws,
  SiDocker,
  SiKubernetes,
  SiGraphql,
  SiTailwindcss,
  SiGit,
};

const Index = () => {
  const [activeTech, setActiveTech] = useState<number | null>(null);
  const [activeNode, setActiveNode] = useState(0);
  const { ref: timelineRef, isVisible: isTimelineVisible } = useScrollAnimation(0.1);

  // Auto-advance the active step in a loop when in view
  useEffect(() => {
    if (!isTimelineVisible) {
      setActiveNode(0); // Reset when scrolled out of view
      return;
    }
    const interval = setInterval(() => {
      setActiveNode((prev) => (prev + 1) % 6);
    }, 4000);

    return () => clearInterval(interval);
  }, [isTimelineVisible]);

  const [highlightedNode, setHighlightedNode] = useState(0);

  // Sync highlightedNode with activeNode after a delay to match line transition
  useEffect(() => {
    // Unhighlight the previous card instantly as the transition begins
    setHighlightedNode(-1);

    if (activeNode === 0) {
      setHighlightedNode(0);
      return;
    }
    const timer = setTimeout(() => {
      setHighlightedNode(activeNode);
    }, 500); // 500ms matches the moment the sliding line touches the next card's left edge (approx 57% of 1s transition)
    return () => clearTimeout(timer);
  }, [activeNode]);
  return (
    <SiteShell animatePage={false}>
      <PageHero
        eyebrow="Welcome to Softtrades Technology"
        title="Delivering Scalable Software Solutions for Modern Businesses"
        description="We design and develop high-performance web, mobile, and enterprise applications that help organizations operate efficiently, adapt quickly, and grow sustainably."
        image="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&q=80"
        stats={[
          { value: "5+", label: "projects delivered" },
          { value: "4.9/5", label: "client rating" },
          { value: "10+", label: "technical domains" },
        ]}
        primaryCta={{ label: "Our Services", href: "/offerings" }}
        secondaryCta={{ label: "View Projects", href: "/projects" }}
      />

      <div className="bg-gradient-to-b from-[#0a152e] to-[#020813]">
        <WhyClientsTrustUs />

        <hr className="border-white/40 max-w-7xl mx-auto" />

        <WhyChooseUsSection />

        <hr className="border-white/40 max-w-7xl mx-auto" />

        {/* Our Process Timeline - Slide Section */}
        <section ref={timelineRef} className="px-4 py-24 bg-transparent overflow-hidden text-slate-200 relative min-h-[550px] flex flex-col justify-center">
        <div className={`mx-auto w-full max-w-7xl relative z-10 transition-all duration-750 transform ${
          isTimelineVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}>
          
          <div className="mb-12 text-center">
            <p className="text-sm font-bold uppercase tracking-[0.22em] text-primary">Our Methodology</p>
            <h2 className="text-2xl font-black tracking-tight text-white md:text-3xl">How We Work With You</h2>
          </div>

          {/* Scrolling Horizontal Timeline Track */}
          <div 
            className="relative w-full flex flex-col md:flex-row items-center justify-between z-10"
          >
            {processSteps.map((step, index) => {
              const isActive = index <= activeNode;
              const isCurrent = index === highlightedNode;
              const isLastNode = index === 5;

              // Card styling based on active state (copied from Why Choose Us!)
              let cardBorderClass = "border-slate-850 shadow-sm";
              let cardBgClass = "bg-[#0a152e]"; // Solid dark blue background to hide the line behind the card
              let badgeBorderClass = "border-slate-700 text-slate-400 bg-[#0a152e]";
              let badgeGlow = "";

              if (isCurrent) {
                if (isLastNode) {
                  cardBorderClass = "border-emerald-500/50 shadow-[0_8px_30px_rgba(16,185,129,0.15)] shadow-[inset_0_1px_1.5px_rgba(255,255,255,0.15)]";
                  cardBgClass = "bg-[#0b281f]"; // Solid dark emerald blue background
                  badgeBorderClass = "border-emerald-500 text-emerald-400 bg-[#0b281f]";
                  badgeGlow = "shadow-[0_0_12px_rgba(16,185,129,0.4)]";
                } else {
                  cardBorderClass = "border-primary/50 shadow-[0_8px_30px_rgba(59,130,246,0.15)] shadow-[inset_0_1px_1.5px_rgba(255,255,255,0.15)]";
                  cardBgClass = "bg-[#14264e]"; // Solid dark blue active background
                  badgeBorderClass = "border-primary text-primary bg-[#14264e]";
                  badgeGlow = "shadow-[0_0_12px_rgba(59,130,246,0.4)]";
                }
              }

              return (
                <Fragment key={index}>
                  {/* Card Element */}
                  <button
                    data-step-index={index}
                    onClick={() => setActiveNode(index)}
                    className={`w-[280px] md:w-[155px] lg:w-[185px] h-[240px] md:h-[260px] shrink-0 rounded-lg p-6 border flex flex-col justify-between items-center text-center transition-all duration-500 select-none relative z-10 focus:outline-none ${cardBorderClass} ${cardBgClass} ${isCurrent ? 'scale-105' : 'scale-95'}`}
                  >
                    {/* Top Accent Gradient Line */}
                    <div className={`absolute top-0 left-0 right-0 h-[4px] transition-all duration-500 rounded-t-lg ${
                      isCurrent ? "bg-gradient-to-r from-primary via-blue-500 to-cyan-400" : "bg-transparent"
                    }`} />

                    {/* Card Title */}
                    <h3 className={`text-sm md:text-[13px] font-extrabold tracking-tight transition-colors duration-300 ${isCurrent ? 'text-white' : 'text-slate-300'}`}>
                      {step.title}
                    </h3>

                    {/* Step Badge Centered */}
                    <div className={`flex h-10 w-10 items-center justify-center rounded-full border-2 font-black text-xs transition-all duration-500 relative z-20 ${badgeBorderClass} ${badgeGlow}`}>
                      {isCurrent && (
                        <span className={`absolute inset-0 rounded-full animate-pulse-ring ${
                          isLastNode ? "bg-emerald-500/30" : "bg-primary/30"
                        }`} />
                      )}
                      {step.number}
                    </div>

                    {/* Card Description */}
                    <p className={`text-xs md:text-[11px] leading-relaxed md:leading-normal max-w-[240px] transition-colors duration-300 ${isCurrent ? 'text-slate-200' : 'text-slate-400'}`}>
                      {step.description}
                    </p>
                  </button>

                  {/* Inter-card Gap Connecting Line (Rendered only between cards, up to index 4) */}
                  {index < 5 && (
                    <>
                      {/* Desktop Horizontal Line */}
                      <div className="hidden md:block h-[3px] flex-grow min-w-[12px] bg-slate-800 relative rounded-full z-0 mx-2">
                        <div 
                          className={`absolute left-0 top-0 bottom-0 transition-all duration-1000 ease-in-out rounded-full ${
                            activeNode === 5 && index === 4 ? "bg-emerald-500 shadow-[0_0_8px_#10b981]" : "bg-primary shadow-[0_0_8px_#3b82f6]"
                          }`}
                          style={{ width: activeNode >= index + 1 ? "100%" : "0%" }}
                        />
                      </div>
                      
                      {/* Mobile Vertical Line */}
                      <div className="md:hidden w-[3px] h-12 bg-slate-800 relative rounded-full z-0 my-2">
                        <div 
                          className={`absolute top-0 left-0 right-0 transition-all duration-1000 ease-in-out rounded-full ${
                            activeNode === 5 && index === 4 ? "bg-emerald-500 shadow-[0_0_8px_#10b981]" : "bg-primary shadow-[0_0_8px_#3b82f6]"
                          }`}
                          style={{ height: activeNode >= index + 1 ? "100%" : "0%" }}
                        />
                      </div>
                    </>
                  )}
                </Fragment>
              );
            })}
          </div>

          {/* Dot Indicators */}
          <div className="flex justify-center gap-3 mt-6">
            {processSteps.map((_, index) => (
              <button
                key={index}
                onClick={() => setActiveNode(index)}
                className={`h-3 rounded-full transition-all duration-300 ${
                  index === activeNode ? (index === 5 ? "bg-emerald-500 w-10" : "bg-primary w-10") : "bg-slate-800 w-3 hover:bg-slate-700"
                }`}
                aria-label={`Go to step ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </section>

      <hr className="border-white/40 max-w-7xl mx-auto" />

        {/* Technology Stack */}
        <section className="px-4 py-24 bg-transparent text-white">
          <div className="mx-auto max-w-7xl">
            <div className="mb-12 text-center">
              <p className="text-sm font-bold uppercase tracking-[0.22em] text-primary">Technology & Tools</p>
              <h2 className="text-2xl font-black tracking-tight text-white md:text-3xl">Built With Modern Standards</h2>
            </div>
            <div className="flex flex-wrap justify-center items-center gap-6 md:gap-8">
              {technologyStack.map((tech, index) => {
                const IconComponent = iconMap[tech.icon as keyof typeof iconMap];
                const isActive = activeTech === index;
                return (
                  <button
                    key={tech.name}
                    type="button"
                    onClick={() => setActiveTech(isActive ? null : index)}
                    className={`group relative flex flex-col items-center justify-center rounded-lg border w-28 h-28 sm:w-32 sm:h-32 transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary overflow-hidden shadow-md hover:shadow-lg ${
                      isActive 
                        ? "scale-105 bg-slate-900 border-primary/50 shadow-[0_8px_30px_rgba(59,130,246,0.15)]" 
                        : "bg-slate-950/40 border-slate-850 hover:border-slate-800 hover:bg-slate-900/40"
                    }`}
                    aria-pressed={isActive}
                    aria-label={tech.name}
                  >
                    {/* Permanent Top Blue Accent Line */}
                    <div className="absolute top-0 left-0 right-0 h-[2.5px] bg-primary" />

                    {IconComponent && (
                      <IconComponent
                        size={40}
                        className={`transition-colors duration-300 ${
                          isActive ? "text-primary scale-110" : "text-slate-400 group-hover:text-primary group-hover:scale-110"
                        }`}
                      />
                    )}

                    <span
                      className={`mt-3 text-[10px] sm:text-xs font-bold uppercase tracking-wider transition-all duration-300 ${
                        isActive ? "text-primary" : "text-slate-400 group-hover:text-primary"
                      }`}
                    >
                      {tech.name}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

      </div>
    </SiteShell>
  );
};

export default Index;
