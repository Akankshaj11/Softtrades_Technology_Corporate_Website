import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import heroVideo from "@/assets/hero_vdo.webm";

type HeroStat = {
  value: string;
  label: string;
};

type PageHeroProps = {
  eyebrow: string;
  title: string;
  description: string;
  image: string;
  stats: HeroStat[];
  primaryCta: {
    label: string;
    href: string;
  };
  secondaryCta?: {
    label: string;
    href: string;
  };
  reverse?: boolean;
  showVideo?: boolean;
};

const PageHero = ({
  eyebrow,
  title,
  description,
  image,
  stats,
  primaryCta,
  secondaryCta,
  reverse = false,
  showVideo = true,
}: PageHeroProps) => {
  const titleParts = title.split("Businesses");
  const hasBusinessesWord = titleParts.length > 1;

  return (
    <section className="relative overflow-hidden overflow-x-hidden px-4" style={{ minHeight: "100vh" }}>
      <div className="absolute inset-0 pointer-events-none">
        {showVideo ? (
          <video
            className="absolute inset-0 w-full h-full object-cover"
            autoPlay
            muted
            loop
            playsInline
            aria-hidden="true"
            poster={image}
          >
            <source src={heroVideo} type="video/mp4" />
          </video>
        ) : (
          <img src={image} alt="" aria-hidden="true" className="absolute inset-0 h-full w-full object-cover" />
        )}
        <div className="absolute inset-0 bg-black/60" />
        <div className="absolute -top-20 -right-16 h-72 w-72 rounded-full bg-primary/10 blur-3xl animate-blob" />
        <div className="absolute bottom-0 left-0 h-80 w-80 rounded-full bg-black/10 blur-3xl animate-blob" style={{ animationDelay: "2s" }} />
      </div>

      <div className={`relative z-10 mx-auto flex max-w-7xl items-center pt-10 md:pt-16 ${reverse ? "justify-end" : "justify-start"}`} style={{ minHeight: "100vh" }}>
        <div className="max-w-3xl space-y-8">
          <div className="inline-flex items-center rounded-full border border-primary/15 bg-primary/5 px-4 py-2 text-sm font-semibold text-primary shadow-sm animate-fade-in">
            {eyebrow}
          </div>
          <div className="space-y-5">
            <h1 className="max-w-3xl text-3xl sm:text-4xl font-black tracking-tight text-white md:text-5xl lg:text-6xl animate-fade-up">
              {hasBusinessesWord ? (
                <>
                  {titleParts[0]}
                  <span className="text-primary">Businesses</span>
                  {titleParts.slice(1).join("Businesses")}
                </>
              ) : (
                title
              )}
            </h1>
            <p className="max-w-2xl text-base md:text-lg leading-7 md:leading-8 text-white/85 animate-fade-up" style={{ animationDelay: "0.08s" }}>
              {description}
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row animate-fade-up" style={{ animationDelay: "0.14s" }}>
            <Link
              to={primaryCta.href}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-primary px-4 py-2 sm:px-6 sm:py-3.5 text-sm font-bold text-primary-foreground shadow-lg shadow-primary/20 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl"
            >
              {primaryCta.label}
              <ArrowRight className="h-4 w-4" />
            </Link>
            {secondaryCta && (
              <Link
                to={secondaryCta.href}
                className="w-full sm:w-auto inline-flex items-center justify-center rounded-full border border-border bg-background px-4 py-2 sm:px-6 sm:py-3.5 text-sm font-bold text-foreground transition-all duration-300 hover:border-primary/30 hover:bg-secondary/60 hover:-translate-y-0.5"
              >
                {secondaryCta.label}
              </Link>
            )}
          </div>
          <div className="grid grid-cols-3 gap-2 sm:gap-3 animate-fade-up" style={{ animationDelay: "0.2s" }}>
            {stats.map((stat) => (
              <div key={stat.label} className="min-w-0 rounded-2xl border border-border/60 bg-card/90 px-2 py-2 text-center shadow-sm transition-transform duration-300 hover:-translate-y-1 sm:px-3 sm:py-3">
                <div className="text-lg font-black leading-none text-primary sm:text-2xl">{stat.value}</div>
                <div className="mt-1 text-[10px] font-medium leading-tight text-muted-foreground sm:text-sm">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default PageHero;
