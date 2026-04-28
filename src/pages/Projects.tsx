import SiteShell from "@/components/SiteShell";
import ProductHighlightsSection from "@/components/ProductHighlightsSection";
import { projectCards } from "@/content/siteData";

const Projects = () => {
  return (
    <SiteShell>
      {/* Custom Hero for Projects Page */}
      <section className="px-4 pt-24 pb-12 bg-primary/5">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-12 md:grid-cols-2 items-center">
            <div className="overflow-hidden rounded-2xl">
              <img src="https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&q=80" alt="Project showcase" className="w-full h-full object-cover" />
            </div>
            <div className="space-y-6">
              <div>
                <p className="text-sm font-bold uppercase tracking-[0.22em] text-primary mb-2">Our Work</p>
                <h1 className="text-4xl md:text-5xl font-black tracking-tight text-foreground">Delivery Snapshots & Case Studies</h1>
              </div>
              <p className="text-lg text-muted-foreground leading-relaxed">The project gallery combines polished images, dashboard frames, and demo reels to showcase the breadth of our work and the quality we consistently deliver.</p>
              <div className="space-y-3">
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
              </div>
              <a href="#projects" className="inline-block bg-primary text-primary-foreground px-6 py-3 rounded-lg font-semibold hover:opacity-90 transition-opacity">Explore Projects</a>
            </div>
          </div>
        </div>
      </section>

      <ProductHighlightsSection />

      <section className="px-4 pb-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 flex flex-col gap-3">
            <p className="text-sm font-bold uppercase tracking-[0.22em] text-primary">Selected work</p>
            <h2 className="text-3xl font-black tracking-tight text-foreground md:text-4xl">Screens, systems, and a motion demo all in one gallery.</h2>
          </div>
          <div className="grid gap-8 lg:grid-cols-2">
            {projectCards.map((project) => (
              <article key={project.title} className="overflow-hidden rounded-[2rem] border border-border/60 bg-card/90 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
                <div className="grid gap-0 md:grid-cols-[0.95fr_1.05fr]">
                  <div className="relative min-h-[280px] overflow-hidden bg-muted">
                    {project.video ? (
                      <video controls poster={project.image} className="h-full w-full object-cover">
                        <source src={project.video} type="video/mp4" />
                      </video>
                    ) : (
                      <img src={project.image} alt={project.title} className="h-full w-full object-cover" />
                    )}
                    <div className="absolute left-4 top-4 rounded-full bg-background/90 px-3 py-1 text-xs font-bold uppercase tracking-[0.18em] text-primary shadow-sm backdrop-blur">
                      {project.tag}
                    </div>
                  </div>
                  <div className="space-y-5 p-6 md:p-8">
                    <div>
                      <h3 className="text-2xl font-bold text-foreground">{project.title}</h3>
                      <p className="mt-3 text-sm leading-7 text-muted-foreground">{project.description}</p>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {project.metrics.map((metric) => (
                        <span key={metric} className="rounded-full border border-border/60 bg-muted/50 px-3 py-1 text-xs font-semibold text-foreground">
                          {metric}
                        </span>
                      ))}
                    </div>
                    <div className="rounded-2xl border border-border/60 bg-muted/40 p-4 text-sm leading-7 text-muted-foreground">
                      Each project card is framed with a clean blue-grey visual language and subtle motion so it feels like a professional corporate showcase.
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </SiteShell>
  );
};

export default Projects;
