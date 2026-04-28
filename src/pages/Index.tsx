import SiteShell from "@/components/SiteShell";
import PageHero from "@/components/PageHero";
import { whyChooseUs, testimonials, processSteps, technologyStack } from "@/content/siteData";
import { Link } from "react-router-dom";
import { Star } from "lucide-react";
import * as SI from "react-icons/si";

// Map icon names to icon components
const iconMap: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  SiPython: SI.SiPython,
  SiReact: SI.SiReact,
  SiTypescript: SI.SiTypescript,
  SiNodedotjs: SI.SiNodedotjs,
  SiPostgresql: SI.SiPostgresql,
  SiRedis: SI.SiRedis,
  SiAmazon: SI.SiAmazon,
  SiDocker: SI.SiDocker,
  SiKubernetes: SI.SiKubernetes,
  SiGraphql: SI.SiGraphql,
  SiTailwindcss: SI.SiTailwindcss,
  SiGit: SI.SiGit,
};

const Index = () => {
  return (
    <SiteShell>
      <PageHero
        eyebrow="Welcome to Softtrades Technology"
        title="Pioneering Software for Trading & Beyond"
        description="We specialize in high-performance algorithmic trading software, robust forex solutions, and custom applications that drive business growth. Explore our world-class technology solutions."
        image="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&q=80"
        imageAlt="Corporate dashboard hero collage"
        stats={[
          { value: "120+", label: "projects delivered" },
          { value: "4.9/5", label: "client rating" },
          { value: "10+", label: "business domains" },
        ]}
        primaryCta={{ label: "Our Services", href: "/offerings" }}
        secondaryCta={{ label: "View Projects", href: "/projects" }}
      />

      <section className="px-4 py-24 bg-secondary">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <p className="text-sm font-bold uppercase tracking-[0.22em] text-primary">Why Choose Us</p>
            <h2 className="text-3xl font-black tracking-tight text-foreground md:text-4xl">Driven by Performance and Precision</h2>
          </div>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {whyChooseUs.map((item, index) => (
              <div key={index} className="rounded-lg bg-card p-8 shadow-sm flex items-start gap-6 border border-border/50">
                <div className="rounded-full bg-primary/10 p-4 text-primary flex-shrink-0">
                  <item.icon className="h-8 w-8" />
                </div>
                <div>
                  <h3 className="mb-2 text-xl font-bold">{item.title}</h3>
                  <p className="text-muted-foreground">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Client Testimonials Carousel */}
      <section className="px-4 py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <p className="text-sm font-bold uppercase tracking-[0.22em] text-primary">Client Success Stories</p>
            <h2 className="text-3xl font-black tracking-tight text-foreground md:text-4xl">What Our Clients Say</h2>
          </div>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="rounded-lg bg-card p-8 shadow-sm border border-border/50 flex flex-col justify-between min-h-64">
                <div className="mb-1 flex gap-1">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-primary text-primary" />
                  ))}
                </div>
                <p className="mb-2 text-xs leading-tight text-foreground italic">\"{testimonial.quote}\"</p>
                <div>
                  <p className="text-sm font-bold text-foreground leading-tight">{testimonial.name}</p>
                  <p className="text-sm text-muted-foreground">{testimonial.role} at {testimonial.company}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Process Timeline */}
      <section className="px-4 py-24 bg-secondary">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <p className="text-sm font-bold uppercase tracking-[0.22em] text-primary">Our Methodology</p>
            <h2 className="text-3xl font-black tracking-tight text-foreground md:text-4xl">How We Work With You</h2>
          </div>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {processSteps.map((step, index) => (
              <div key={index} className="rounded-lg bg-card p-8 shadow-sm border border-border/50">
                <div className="flex gap-6">
                  <div className="flex-shrink-0">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground font-bold text-lg">
                      {step.number}
                    </div>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-foreground">{step.title}</h3>
                    <p className="text-muted-foreground text-sm">{step.description}</p>
                  </div>
                </div>
              </div>
            ))}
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
