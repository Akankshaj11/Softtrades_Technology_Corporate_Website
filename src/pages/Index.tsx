import SiteShell from "@/components/SiteShell";
import PageHero from "@/components/PageHero";
import WhyChooseUsSection from "@/components/WhyChooseUsSection";
import WhyClientsTrustUs from "@/components/WhyClientsTrustUs";
import { testimonials, processSteps, technologyStack } from "@/content/siteData";
import { useIsMobile } from "@/hooks/use-mobile";
import { Link } from "react-router-dom";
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
  const [currentSlide, setCurrentSlide] = useState(0);
  const isMobile = useIsMobile();
  const totalSlides = isMobile ? Math.max(1, processSteps.length) : Math.max(1, processSteps.length - 2);
  const slideWidth = isMobile ? 100 : 100 / 3;

  useEffect(() => {
    setCurrentSlide((prev) => Math.min(prev, totalSlides - 1));
  }, [totalSlides]);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % totalSlides);
    }, 5000); // Change slide every 5 seconds

    return () => clearInterval(interval);
  }, []);
  return (
    <SiteShell animatePage={false}>
      <PageHero
        eyebrow="Welcome to Softtrades Technology"
        title="Delivering Scalable Software Solutions for Modern Businesses"
        description="We design and develop high-performance web, mobile, and enterprise applications that help organizations operate efficiently, adapt quickly, and grow sustainably."
        image="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&q=80"
        stats={[
          { value: "120+", label: "projects delivered" },
          { value: "4.9/5", label: "client rating" },
          { value: "10+", label: "business domains" },
        ]}
        primaryCta={{ label: "Our Services", href: "/offerings" }}
        secondaryCta={{ label: "View Projects", href: "/projects" }}
      />

      <WhyChooseUsSection />

      <WhyClientsTrustUs />

      {/* Our Process Timeline - Carousel */}
      <section className="px-4 py-24 bg-secondary">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <p className="text-sm font-bold uppercase tracking-[0.22em] text-primary">Our Methodology</p>
            <h2 className="text-3xl font-black tracking-tight text-foreground md:text-4xl">How We Work With You</h2>
          </div>
          
          {/* Carousel Container */}
          <div className="relative overflow-hidden">
            <div className="flex transition-transform duration-500 ease-in-out" style={{ transform: `translateX(-${currentSlide * slideWidth}%)` }}>
              {processSteps.map((step, index) => (
                <div key={index} className="min-w-full px-1.5 sm:min-w-[33.333333%] sm:flex sm:justify-center sm:px-2">
                  <div className="w-full rounded-lg bg-card p-8 shadow-sm border border-border/50">
                    <div className="space-y-3">
                      <div className="flex items-center gap-3 sm:gap-4">
                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-primary-foreground font-bold text-base sm:h-12 sm:w-12 sm:text-lg">
                          {step.number}
                        </div>
                        <h3 className="text-base font-bold text-foreground sm:text-lg">{step.title}</h3>
                      </div>
                      <p className="text-sm text-muted-foreground">{step.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Carousel Indicators */}
            <div className="mt-8 flex justify-center gap-2">
              {Array.from({ length: totalSlides }).map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentSlide(index)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    index === currentSlide ? "bg-primary w-8" : "bg-border w-2"
                  }`}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Technology Stack */}
      <section className="px-4 py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <p className="text-sm font-bold uppercase tracking-[0.22em] text-primary">Technology & Tools</p>
            <h2 className="text-3xl font-black tracking-tight text-foreground md:text-4xl">Built With Modern Standards</h2>
          </div>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12">
            {technologyStack.map((tech, index) => {
              const IconComponent = iconMap[tech.icon as keyof typeof iconMap];
              return (
                <div
                  key={index}
                  className="group relative flex flex-col items-center justify-center cursor-pointer transition-transform duration-300 hover:scale-110"
                >
                  {/* Icon */}
                  {IconComponent && (
                    <IconComponent size={48} className="text-foreground/70 group-hover:text-primary transition-colors duration-300" />
                  )}
                  
                  {/* Hover Tooltip */}
                  <div className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                    <div className="bg-foreground text-background px-3 py-1.5 rounded-lg text-sm font-semibold whitespace-nowrap shadow-lg">
                      {tech.name}
                      <div className="absolute top-full left-1/2 -translate-x-1/2 -translate-y-1 border-4 border-transparent border-t-foreground"></div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </SiteShell>
  );
};

export default Index;
