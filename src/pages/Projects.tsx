import SiteShell from "@/components/SiteShell";
import { projectCards } from "@/content/siteData";
import laptopTradingImg from "@/assets/laptop_trading.png";
import { useState, useEffect } from "react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const ProjectCard = ({ project, onImageClick }: { project: any; onImageClick: (index: number) => void }) => {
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
            className="h-full w-full object-contain md:absolute md:inset-0 cursor-zoom-in hover:opacity-95 transition-all duration-300"
            onClick={() => onImageClick(index)}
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

const Lightbox = ({
  images,
  initialIndex,
  title,
  onClose,
}: {
  images: string[];
  initialIndex: number;
  title: string;
  onClose: () => void;
}) => {
  const [index, setIndex] = useState(initialIndex);
  const [scale, setScale] = useState(1);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });

  const len = images.length;

  const resetZoom = () => {
    setScale(1);
    setPosition({ x: 0, y: 0 });
  };

  const handlePrev = () => {
    resetZoom();
    setIndex((i) => (i - 1 + len) % len);
  };

  const handleNext = () => {
    resetZoom();
    setIndex((i) => (i + 1) % len);
  };

  const zoomIn = () => setScale((s) => Math.min(s + 0.5, 4));
  const zoomOut = () => {
    setScale((s) => {
      const nextScale = Math.max(s - 0.5, 1);
      if (nextScale === 1) setPosition({ x: 0, y: 0 });
      return nextScale;
    });
  };

  useEffect(() => {
    document.body.style.overflow = "hidden";
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") handlePrev();
      if (e.key === "ArrowRight") handleNext();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [index, scale]);

  const handleMouseDown = (e: React.MouseEvent) => {
    if (scale === 1) return;
    e.preventDefault();
    setIsDragging(true);
    setDragStart({ x: e.clientX - position.x, y: e.clientY - position.y });
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging || scale === 1) return;
    e.preventDefault();
    setPosition({
      x: e.clientX - dragStart.x,
      y: e.clientY - dragStart.y,
    });
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    if (scale === 1 || e.touches.length !== 1) return;
    const touch = e.touches[0];
    setIsDragging(true);
    setDragStart({ x: touch.clientX - position.x, y: touch.clientY - position.y });
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isDragging || scale === 1 || e.touches.length !== 1) return;
    const touch = e.touches[0];
    setPosition({
      x: touch.clientX - dragStart.x,
      y: touch.clientY - dragStart.y,
    });
  };

  const handleMouseUpOrLeave = () => setIsDragging(false);

  return (
    <div
      className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-md select-none transition-opacity duration-300"
      onClick={onClose}
    >
      {/* Main full-screen wrapper for image */}
      <div
        className="absolute inset-0 flex items-center justify-center overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <img
          src={images[index]}
          alt={title}
          className={`max-w-[85vw] max-h-[80vh] object-contain transition-transform duration-150 ease-out select-none rounded shadow-2xl ${
            isDragging ? "cursor-grabbing" : scale > 1 ? "cursor-grab" : "cursor-zoom-in"
          }`}
          style={{
            transform: `translate(${position.x}px, ${position.y}px) scale(${scale})`,
          }}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUpOrLeave}
          onMouseLeave={handleMouseUpOrLeave}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleMouseUpOrLeave}
          onClick={() => {
            if (scale === 1) {
              setScale(2.5);
            } else {
              resetZoom();
            }
          }}
        />
      </div>

      {/* Left Arrow - Absolute overlay */}
      {len > 1 && (
        <button
          onClick={(e) => {
            e.stopPropagation();
            handlePrev();
          }}
          className="absolute left-6 top-1/2 -translate-y-1/2 z-20 rounded-full bg-slate-900/60 p-4 border border-slate-800 text-white hover:bg-slate-800 transition-all duration-300 opacity-80 hover:opacity-100 max-sm:left-2"
          aria-label="Previous slide"
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" className="h-6 w-6">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
          </svg>
        </button>
      )}

      {/* Right Arrow - Absolute overlay */}
      {len > 1 && (
        <button
          onClick={(e) => {
            e.stopPropagation();
            handleNext();
          }}
          className="absolute right-6 top-1/2 -translate-y-1/2 z-20 rounded-full bg-slate-900/60 p-4 border border-slate-800 text-white hover:bg-slate-800 transition-all duration-300 opacity-80 hover:opacity-100 max-sm:right-2"
          aria-label="Next slide"
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" className="h-6 w-6">
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
          </svg>
        </button>
      )}

      {/* Top bar - Absolute overlay */}
      <div
        className="absolute top-0 left-0 right-0 flex items-center justify-between p-6 bg-gradient-to-b from-black/80 to-transparent z-20"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="text-left">
          <h4 className="text-lg font-bold text-white tracking-wide">{title}</h4>
          <p className="text-xs text-slate-400 mt-1">
            Slide {index + 1} of {len}
          </p>
        </div>
        <button
          onClick={onClose}
          className="rounded-full bg-slate-900/60 p-3 text-slate-300 border border-slate-800 hover:text-white hover:bg-slate-800 transition-all duration-300"
          aria-label="Close lightbox"
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" className="h-6 w-6">
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      {/* Bottom control pill - Absolute overlay */}
      <div
        className="absolute bottom-0 left-0 right-0 flex items-center justify-center pb-8 pt-4 bg-gradient-to-t from-black/80 to-transparent z-20"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-4 rounded-full border border-slate-800 bg-slate-900/90 px-6 py-3 shadow-2xl backdrop-blur-md">
          {/* Zoom Out */}
          <button
            onClick={zoomOut}
            disabled={scale <= 1}
            className="p-1 text-slate-400 hover:text-white disabled:opacity-30 disabled:hover:text-slate-400 transition-colors"
            title="Zoom Out"
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2.5" stroke="currentColor" className="h-5 w-5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 12h-15" />
            </svg>
          </button>

          {/* Scale Display */}
          <span className="min-w-[60px] text-center text-sm font-bold text-slate-200">
            {Math.round(scale * 100)}%
          </span>

          {/* Zoom In */}
          <button
            onClick={zoomIn}
            disabled={scale >= 4}
            className="p-1 text-slate-400 hover:text-white disabled:opacity-30 disabled:hover:text-slate-400 transition-colors"
            title="Zoom In"
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2.5" stroke="currentColor" className="h-5 w-5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
            </svg>
          </button>

          {/* Divider */}
          <div className="h-5 w-[1px] bg-slate-800"></div>

          {/* Reset */}
          <button
            onClick={resetZoom}
            disabled={scale === 1 && position.x === 0 && position.y === 0}
            className="p-1 text-slate-400 hover:text-white disabled:opacity-30 disabled:hover:text-slate-400 transition-colors"
            title="Reset Zoom"
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" className="h-5 w-5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0013.803-3.7M4.031 9.865a8.25 8.25 0 0113.803-3.7l3.181 3.182m0-4.991v4.99" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
};

const Projects = () => {
  const { ref, isVisible } = useScrollAnimation();
  const [activeLightbox, setActiveLightbox] = useState<{
    images: string[];
    index: number;
    title: string;
  } | null>(null);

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
                <ProjectCard
                  key={project.title}
                  project={project as any}
                  onImageClick={(index) =>
                    setActiveLightbox({
                      images: "images" in project ? (project as any).images : [(project as any).image],
                      index,
                      title: project.title,
                    })
                  }
                />
              ))}
            </div>
          </div>
        </section>

        {activeLightbox && (
          <Lightbox
            images={activeLightbox.images}
            initialIndex={activeLightbox.index}
            title={activeLightbox.title}
            onClose={() => setActiveLightbox(null)}
          />
        )}
      </div>
    </SiteShell>
  );
};

export default Projects;








