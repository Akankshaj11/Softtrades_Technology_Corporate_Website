import SiteShell from "@/components/SiteShell";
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
    <article className="h-full overflow-hidden rounded-lg border border-slate-800 bg-[#0a152e] shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:bg-[#14264e] hover:border-primary/30">
      <div className="grid h-full gap-0 md:grid-cols-[0.95fr_1.05fr]">
        <div className="relative w-full overflow-hidden bg-slate-950 md:min-h-[320px] max-md:flex max-md:items-center max-md:justify-center max-md:aspect-[6/5] max-sm:aspect-[16/10] max-md:p-1">
          <img
            src={images[index]}
            alt={project.title}
            className="h-full w-full max-md:object-contain md:absolute md:inset-0 md:object-cover"
          />
          <div className="absolute left-4 top-4 rounded-full bg-slate-900/90 px-3 py-1 text-xs font-bold uppercase tracking-[0.18em] text-primary shadow-sm backdrop-blur border border-slate-850">
            {project.tag}
          </div>

          <>
            <button onClick={prev} aria-label="Previous image" className="absolute left-3 top-1/2 -translate-y-1/2 z-10 rounded-full bg-slate-900/80 p-2 shadow hover:bg-slate-800">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" className="h-6 w-6 text-white" aria-hidden="true">
                  <path d="M15 18l-6-6 6-6" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
              <button onClick={next} aria-label="Next image" className="absolute right-3 top-1/2 -translate-y-1/2 z-10 rounded-full bg-slate-900/80 p-2 shadow hover:bg-slate-800">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" className="h-6 w-6 text-white" aria-hidden="true">
                  <path d="M9 6l6 6-6 6" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
          </>
        </div>
        <div className="space-y-5 p-6 md:p-8">
          <div>
            <h3 className="text-2xl font-bold text-white">{project.title}</h3>
            <p className="mt-3 text-sm leading-7 text-slate-350">{project.description}</p>
          </div>
          <div className="flex flex-wrap gap-2">
            {project.metrics.map((metric: string) => (
              <span key={metric} className="rounded-full border border-slate-800 bg-slate-900/60 px-3 py-1 text-xs font-semibold text-slate-300">
                {metric}
              </span>
            ))}
          </div>
          <div className="rounded-lg border border-slate-800 bg-slate-900/40 p-4 text-sm leading-7 text-slate-400">
            {project.details}
          </div>
          {project.url && (
            <div className="pt-2">
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-primary/10 border border-primary/20 px-4 py-2 text-sm font-semibold text-primary hover:bg-primary/20 transition-all duration-300"
              >
                <span>Visit Live Site</span>
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
                  <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                  <polyline points="15 3 21 3 21 9" />
                  <line x1="10" y1="14" x2="21" y2="3" />
                </svg>
              </a>
            </div>
          )}
        </div>
      </div>
    </article>
  );
};

const Projects = () => {
  const { ref, isVisible } = useScrollAnimation();
  return (
    <SiteShell animatePage={false}>
      <div className="bg-gradient-to-b from-[#0a152e] to-[#020813] min-h-screen text-slate-200">
        {/* Custom Hero for Projects Page */}
        <section ref={ref} className="px-4 pt-24 pb-12 mt-12 bg-transparent">
          <div className="mx-auto max-w-7xl">
            <div className="grid gap-12 md:grid-cols-2 items-center">
              <div className={`relative overflow-hidden rounded-lg border border-[#1e293b]/50 opacity-0 h-[320px] sm:h-[380px] md:h-[420px] lg:h-[410px] w-full ${isVisible ? "animate-fade-up" : ""}`} style={{ animationDelay: "0.05s" }}>
                <img src={laptopTradingImg} alt="Project showcase" className="w-full h-full object-cover" />
              </div>
              <div className={`space-y-6 opacity-0 ${isVisible ? "animate-fade-up" : ""}`} style={{ animationDelay: "0.12s" }}>
                <div>
                  <p className="text-sm font-bold uppercase tracking-[0.22em] text-primary mb-2">Our Work</p>
                  <h1 className="text-4xl md:text-5xl font-black tracking-tight text-white">Delivery Snapshots & Case Studies</h1>
                </div>
                <p className="text-lg text-slate-350 leading-relaxed">At Softtrades Technology, we take pride in developing scalable, reliable, and performance-driven software solutions tailored to unique business requirements. Our portfolio reflects our commitment to innovation, precision, and long-term client success across multiple industries. From enterprise platforms and trading systems to web and mobile applications, every project is built with a focus on quality, security, and user experience.</p>
                <a href="#projects" className="inline-block bg-primary text-white px-6 py-3 rounded-lg font-semibold hover:opacity-90 transition-opacity">Explore Projects</a>
              </div>
            </div>
          </div>
        </section>

        <hr className="border-white/10 max-w-7xl mx-auto" />
        <section id="projects" className="px-4 py-24">
          <div className="mx-auto max-w-7xl">
            <div className="mb-16 flex flex-col gap-3 text-center max-w-2xl mx-auto">
              <p className="text-sm font-bold uppercase tracking-[0.22em] text-primary">Featured Projects</p>
              <h2 className="text-3xl font-black tracking-tight text-white md:text-4xl">Proven software solutions engineered for business growth</h2>
            </div>
            <div className="grid gap-8 grid-cols-1">
              {projectCards.map((project) => (
                <ProjectCard key={project.title} project={project as any} />
              ))}
            </div>
          </div>
        </section>
      </div>
    </SiteShell>
  );
};

export default Projects;








