import SiteShell from "@/components/SiteShell";
import ProductHighlightsSection from "@/components/ProductHighlightsSection";
import { projectCards } from "@/content/siteData";
import laptopTradingImg from "@/assets/laptop_trading.png";
import { useState } from "react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const ProjectCard = ({ project }: { project: any }) => {
  const images = "images" in project ? (project as any).images : [(project as any).image];
  const initialIndex = (project as any).initialIndex || 0;
  const [index, setIndex] = useState(initialIndex);
  const len = images.length;

  const prev = () => setIndex((i) => (i - 1 + len) % len);
  const next = () => setIndex((i) => (i + 1) % len);

  return (
    <article className="h-full overflow-hidden rounded-[2rem] border border-border/60 bg-card/90 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
      <div className="grid h-full gap-0 md:grid-cols-[0.95fr_1.05fr]">
        <div className="relative w-full overflow-hidden bg-muted md:min-h-[320px] max-md:flex max-md:items-center max-md:justify-center max-md:aspect-[6/5] max-sm:aspect-[16/10] max-md:p-1">
          <img
            src={images[index]}
            alt={project.title}
            className="h-full w-full max-md:object-contain md:absolute md:inset-0 md:object-cover"
          />
          <div className="absolute left-4 top-4 rounded-full bg-background/90 px-3 py-1 text-xs font-bold uppercase tracking-[0.18em] text-primary shadow-sm backdrop-blur">
            {project.tag}
          </div>

          <>
            <button onClick={prev} aria-label="Previous image" className="absolute left-3 top-1/2 -translate-y-1/2 z-10 rounded-full bg-background/80 p-2 shadow hover:bg-background/100">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" className="h-6 w-6 text-foreground" aria-hidden="true">
                  <path d="M15 18l-6-6 6-6" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
              <button onClick={next} aria-label="Next image" className="absolute right-3 top-1/2 -translate-y-1/2 z-10 rounded-full bg-background/80 p-2 shadow hover:bg-background/100">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" className="h-6 w-6 text-foreground" aria-hidden="true">
                  <path d="M9 6l6 6-6 6" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
            {len > 1 && (
              <div className="absolute right-4 top-4">
                <span className="sr-only">Multiple images</span>
                <div className="rounded-md bg-background/90 p-1 shadow-sm backdrop-blur">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" className="h-5 w-5 text-foreground" aria-hidden="true">
                    <rect x="3" y="7" width="13" height="11" rx="1.5" strokeWidth="1.5" />
                    <rect x="8" y="3" width="13" height="11" rx="1.5" strokeWidth="1.5" />
                  </svg>
                </div>
              </div>
            )}
          </>
        </div>
        <div className="space-y-5 p-6 md:p-8">
          <div>
            <h3 className="text-2xl font-bold text-foreground">{project.title}</h3>
            <p className="mt-3 text-sm leading-7 text-muted-foreground">{project.description}</p>
          </div>
          <div className="flex flex-wrap gap-2">
            {project.metrics.map((metric: string) => (
              <span key={metric} className="rounded-full border border-border/60 bg-muted/50 px-3 py-1 text-xs font-semibold text-foreground">
                {metric}
              </span>
            ))}
          </div>
          <div className="rounded-2xl border border-border/60 bg-muted/40 p-4 text-sm leading-7 text-muted-foreground">
            {project.details}
          </div>
        </div>
      </div>
    </article>
  );
};

const Projects = () => {
  const { ref, isVisible } = useScrollAnimation();
  return (
    <SiteShell>
      {/* Custom Hero for Projects Page */}
      <section ref={ref} className="px-4 pt-24 pb-12 mt-12 bg-primary/5">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-12 md:grid-cols-2 items-center">
            <div className={`relative overflow-hidden rounded-2xl opacity-0 ${isVisible ? "animate-fade-up" : ""}`} style={{ animationDelay: "0.05s" }}>
              <img src={laptopTradingImg} alt="Project showcase" className="w-full h-full object-cover" />
            </div>
            <div className={`space-y-6 opacity-0 ${isVisible ? "animate-fade-up" : ""}`} style={{ animationDelay: "0.12s" }}>
              <div>
                <p className="text-sm font-bold uppercase tracking-[0.22em] text-primary mb-2">Our Work</p>
                <h1 className="text-4xl md:text-5xl font-black tracking-tight text-foreground">Delivery Snapshots & Case Studies</h1>
              </div>
              <p className="text-lg text-muted-foreground leading-relaxed">At Softtrades Technology, we take pride in developing scalable, reliable, and performance-driven software solutions tailored to unique business requirements. Our portfolio reflects our commitment to innovation, precision, and long-term client success across multiple industries. From enterprise platforms and trading systems to web and mobile applications, every project is built with a focus on quality, security, and user experience.</p>
              {/* <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="h-2 w-2 rounded-full bg-primary"></div>
                  <span className="text-muted-foreground">40+ release cycles delivered</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="h-2 w-2 rounded-full bg-primary"></div>
                  <span className="text-muted-foreground">3 media formats: screens, videos, analytics</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="h-2 w-2 rounded-full bg-primary"></div>
                  <span className="text-muted-foreground">Interactive demo reel for pitches</span>
                </div>
              </div> */}
              <a href="#projects" className="inline-block bg-primary text-primary-foreground px-6 py-3 rounded-lg font-semibold hover:opacity-90 transition-opacity">Explore Projects</a>
            </div>
          </div>
        </div>
      </section>

      <ProductHighlightsSection />

      <section id="projects" className="px-4 pb-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 flex flex-col gap-3">
            <p className="text-sm font-bold uppercase tracking-[0.22em] text-primary">Selected work</p>
            <h2 className="text-3xl font-black tracking-tight text-foreground md:text-4xl">Screens, systems, and a motion demo all in one gallery.</h2>
          </div>
          <div className="grid gap-8 lg:grid-cols-2">
            {projectCards.map((project) => (
              <ProjectCard key={project.title} project={project as any} />
            ))}
          </div>
        </div>
      </section>
    </SiteShell>
  );
};

export default Projects;








