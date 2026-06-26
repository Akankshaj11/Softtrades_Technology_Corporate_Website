import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { homeCards } from "@/content/siteData";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const ExploreSection = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="explore" ref={ref} className="relative px-4 py-24">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 text-center">
          <p
            className={`text-sm font-bold uppercase tracking-[0.22em] text-primary opacity-0 ${isVisible ? "animate-fade-up" : ""}`}
          >
            Explore Softtrades
          </p>
          <h2
            className={`mt-3 text-3xl font-black tracking-tight text-foreground md:text-4xl opacity-0 ${isVisible ? "animate-fade-up" : ""}`}
            style={{ animationDelay: "0.06s" }}
          >
            Everything in one place
          </h2>
          <p
            className={`mx-auto mt-4 max-w-2xl text-lg text-muted-foreground opacity-0 ${isVisible ? "animate-fade-up" : ""}`}
            style={{ animationDelay: "0.1s" }}
          >
            Jump straight to teams, services, projects, and contact — built for clarity and fast discovery.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {homeCards.map((card, index) => (
            <Link
              key={card.href}
              to={card.href}
              className={`group interactive-card relative overflow-hidden rounded-[1.75rem] border border-border/60 bg-card/90 opacity-0 shadow-sm ${isVisible ? "animate-fade-up" : ""}`}
              style={{ animationDelay: `${0.12 + index * 0.07}s` }}
            >
              <div className="relative h-44 overflow-hidden">
                <img
                  src={card.image}
                  alt=""
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-accent/90 via-accent/40 to-transparent" />
                <span className="absolute left-4 top-4 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-white backdrop-blur-sm">
                  {card.accent}
                </span>
              </div>

              <div className="space-y-3 p-6">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="text-xl font-bold text-foreground transition-colors group-hover:text-primary">
                    {card.title}
                  </h3>
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary transition-all duration-300 group-hover:scale-110 group-hover:bg-primary group-hover:text-primary-foreground">
                    <ArrowUpRight className="h-5 w-5 transition-transform duration-300 group-hover:rotate-12" />
                  </span>
                </div>
                <p className="text-sm leading-relaxed text-muted-foreground">{card.description}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExploreSection;
