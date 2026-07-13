import SiteShell from "@/components/SiteShell";
import PageHero from "@/components/PageHero";
import ExploreSection from "@/components/ExploreSection";
import WhyChooseUsSection from "@/components/WhyChooseUsSection";
import WhyClientsTrustUs from "@/components/WhyClientsTrustUs";
import { testimonials, processSteps, technologyStack } from "@/content/siteData";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { useState, useEffect } from "react";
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

      <ExploreSection />

      <WhyChooseUsSection />

      <WhyClientsTrustUs />

      {/* Our Process Timeline - Carousel */}
      <section ref={timelineRef} className="px-4 py-24 bg-gradient-to-b from-blue-50 to-blue-100 overflow-hidden">
        <div className={`mx-auto max-w-7xl transition-all duration-750 transform ${
          isTimelineVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}>
          <div className="mb-12 text-center">
            <p className="text-sm font-bold uppercase tracking-[0.22em] text-primary">Our Methodology</p>
            <h2 className="text-3xl font-black tracking-tight text-foreground md:text-4xl">How We Work With You</h2>
          </div>
          
          {/* Timeline Nodes & Connecting Line (Desktop) */}
          <div className="hidden md:block relative w-full pt-10 pb-28">
            {/* Background Line (connects all nodes) */}
            <div className="absolute left-6 right-6 top-[34px] h-1 -translate-y-1/2 bg-border/40 rounded-full" />
            
            {/* Active Colored Progress Line */}
            <div 
              className={`absolute left-6 top-[34px] h-1 -translate-y-1/2 rounded-full transition-all duration-700 ease-in-out ${
                activeNode === 5 ? "bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]" : "bg-primary shadow-[0_0_8px_rgba(59,130,246,0.5)]"
              }`}
              style={{ width: `calc(${(activeNode / 5) * 100}% - 0px)` }}
            />
            
            {/* Nodes Row */}
            <div className="relative flex justify-between items-center w-full">
              {processSteps.map((step, index) => {
                const isActive = index <= activeNode;
                const isCurrent = index === activeNode;
                const isLastNode = index === 5;
                
                // Color config
                let nodeBorderColor = "border-border/60 text-muted-foreground bg-transparent";
                if (isActive) {
                  nodeBorderColor = isLastNode ? "border-emerald-500 text-emerald-500 bg-transparent" : "border-primary text-primary bg-transparent";
                }
                
                let activeNodeBg = "";
                if (isCurrent) {
                  activeNodeBg = isLastNode ? "bg-emerald-500 text-white animate-pulse-ring" : "bg-primary text-white";
                }

                return (
                  <div key={index} className="flex flex-col items-center group relative w-1/6">
                    {/* Node circle */}
                    <button
                      onClick={() => setActiveNode(index)}
                      className={`relative z-10 flex h-12 w-12 items-center justify-center rounded-full border-2 font-extrabold text-sm transition-all duration-500 ${nodeBorderColor} ${activeNodeBg} hover:scale-110`}
                    >
                      {/* Pulse Ring for active node */}
                      {isCurrent && (
                        <span className={`absolute inset-0 rounded-full animate-pulse-ring ${
                          isLastNode ? "bg-emerald-500/30" : "bg-primary/30"
                        }`} />
                      )}
                      {step.number}
                    </button>

                    {/* Step Content */}
                    <div className="absolute top-16 flex flex-col items-center text-center w-[170px] px-2">
                      <h4 className={`font-extrabold text-sm transition-colors duration-300 ${
                        isCurrent ? (isLastNode ? "text-emerald-600" : "text-primary") : "text-foreground"
                      }`}>
                        {step.title}
                      </h4>
                      <p className="text-muted-foreground text-[11px] mt-1.5 leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Timeline Nodes & Connecting Line (Mobile) */}
          <div className="md:hidden relative w-full pl-6 py-4">
            {/* Background Line (Vertical) */}
            <div className="absolute left-6 top-6 bottom-6 w-1 -translate-x-1/2 bg-border/40 rounded-full" />

            {/* Active Colored Progress Line (Vertical) */}
            <div 
              className={`absolute left-6 top-6 w-1 -translate-x-1/2 rounded-full transition-all duration-700 ease-in-out ${
                activeNode === 5 ? "bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]" : "bg-primary shadow-[0_0_8px_rgba(59,130,246,0.5)]"
              }`}
              style={{ height: `calc(${(activeNode / 5) * 100}% - 0px)` }}
            />

            {/* Nodes Stack */}
            <div className="relative space-y-8">
              {processSteps.map((step, index) => {
                const isActive = index <= activeNode;
                const isCurrent = index === activeNode;
                const isLastNode = index === 5;

                // Color config
                let nodeBorderColor = "border-border/60 text-muted-foreground bg-transparent";
                if (isActive) {
                  nodeBorderColor = isLastNode ? "border-emerald-500 text-emerald-500 bg-transparent" : "border-primary text-primary bg-transparent";
                }
                
                let activeNodeBg = "";
                if (isCurrent) {
                  activeNodeBg = isLastNode ? "bg-emerald-500 text-white" : "bg-primary text-white";
                }

                return (
                  <div key={index} className="flex gap-6 items-start relative z-10">
                    {/* Node circle */}
                    <button
                      onClick={() => setActiveNode(index)}
                      className={`relative flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 font-extrabold text-sm transition-all duration-500 ${nodeBorderColor} ${activeNodeBg} hover:scale-105`}
                    >
                      {isCurrent && (
                        <span className={`absolute inset-0 rounded-full animate-pulse-ring ${
                          isLastNode ? "bg-emerald-500/30" : "bg-primary/30"
                        }`} />
                      )}
                      {step.number}
                    </button>

                    {/* Step Content */}
                    <div className="pt-1">
                      <h4 className={`font-extrabold text-base transition-colors duration-300 ${
                        isCurrent ? (isLastNode ? "text-emerald-600" : "text-primary") : "text-foreground"
                      }`}>
                        {step.title}
                      </h4>
                      <p className="text-muted-foreground text-xs mt-1 leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Technology Stack */}
      <section className="px-4 py-24 bg-gradient-to-b from-background to-slate-50">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <p className="text-sm font-bold uppercase tracking-[0.22em] text-primary">Technology & Tools</p>
            <h2 className="text-3xl font-black tracking-tight text-foreground md:text-4xl">Built With Modern Standards</h2>
          </div>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12">
            {technologyStack.map((tech, index) => {
              const IconComponent = iconMap[tech.icon as keyof typeof iconMap];
              const isActive = activeTech === index;
              return (
                <button
                  key={tech.name}
                  type="button"
                  onClick={() => setActiveTech(isActive ? null : index)}
                  className={`group relative flex flex-col items-center justify-center rounded-2xl p-4 transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                    isActive ? "scale-110 bg-primary/10 ring-2 ring-primary/30" : "hover:scale-110"
                  }`}
                  aria-pressed={isActive}
                  aria-label={tech.name}
                >
                  {IconComponent && (
                    <IconComponent
                      size={48}
                      className={`transition-colors duration-300 ${
                        isActive ? "text-primary" : "text-foreground/70 group-hover:text-primary"
                      }`}
                    />
                  )}

                  <span
                    className={`mt-2 text-xs font-semibold transition-all duration-300 ${
                      isActive ? "text-primary opacity-100" : "text-muted-foreground opacity-0 group-hover:opacity-100"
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
    </SiteShell>
  );
};

export default Index;
