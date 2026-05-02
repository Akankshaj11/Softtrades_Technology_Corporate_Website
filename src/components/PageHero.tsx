import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import heroVideo from "@/assets/hero_vdo.mp4";

type HeroStat = {
  value: string;
  label: string;
};

type PageHeroProps = {
  eyebrow: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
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
};

const PageHero = ({
  eyebrow,
  title,
  description,
  image,
  imageAlt,
  stats,
  primaryCta,
  secondaryCta,
  reverse = false,
}: PageHeroProps) => {
  return (
    <section className="relative overflow-hidden px-4" style={{ minHeight: "100vh" }}>
      <div className="absolute inset-0 pointer-events-none">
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
        <div className="absolute inset-0 bg-white/55" />
        <div className="absolute -top-20 -right-16 h-72 w-72 rounded-full bg-primary/10 blur-3xl animate-blob" />
        <div className="absolute bottom-0 left-0 h-80 w-80 rounded-full bg-secondary/80 blur-3xl animate-blob" style={{ animationDelay: "2s" }} />
      </div>

      <div className={`relative z-10 mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2 ${reverse ? "lg:[&>*:first-child]:order-2" : ""}`} style={{ minHeight: "100vh" }}>
        <div className="space-y-8">
          <div className="inline-flex items-center rounded-full border border-primary/15 bg-primary/5 px-4 py-2 text-sm font-semibold text-primary shadow-sm animate-fade-in">
            {eyebrow}
          </div>
          <div className="space-y-5">
            <h1 className="max-w-3xl text-4xl font-black tracking-tight text-foreground md:text-5xl lg:text-6xl animate-fade-up">
              {title}
            </h1>
            <p className="max-w-2xl text-lg leading-8 text-muted-foreground animate-fade-up" style={{ animationDelay: "0.08s" }}>
              {description}
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row animate-fade-up" style={{ animationDelay: "0.14s" }}>
            <Link
              to={primaryCta.href}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-bold text-primary-foreground shadow-lg shadow-primary/20 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl"
            >
              {primaryCta.label}
              <ArrowRight className="h-4 w-4" />
            </Link>
            {secondaryCta && (
              <Link
                to={secondaryCta.href}
                className="inline-flex items-center justify-center rounded-full border border-border bg-background px-6 py-3.5 text-sm font-bold text-foreground transition-all duration-300 hover:border-primary/30 hover:bg-secondary/60 hover:-translate-y-0.5"
              >
                {secondaryCta.label}
              </Link>
            )}
          </div>
          <div className="grid gap-4 sm:grid-cols-3 animate-fade-up" style={{ animationDelay: "0.2s" }}>
            {stats.map((stat) => (
              <div key={stat.label} className="rounded-2xl border border-border/60 bg-card/90 p-4 shadow-sm transition-transform duration-300 hover:-translate-y-1">
                <div className="text-2xl font-black text-foreground">{stat.value}</div>
                <div className="mt-1 text-sm text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="relative animate-scale-in" style={{ animationDelay: "0.08s" }}>
          <div className="absolute inset-6 rounded-[2.5rem] bg-primary/10 blur-3xl animate-float" />
          <div className="relative overflow-hidden rounded-[2.25rem] border border-border/60 bg-card p-4 shadow-[0_24px_70px_-24px_hsl(208_75%_22%_/.35)]">
            <img src={image} alt={imageAlt} className="h-full w-full rounded-[1.75rem] object-cover" />
            <div className="absolute right-6 top-6 rounded-2xl border border-border/70 bg-background/90 px-4 py-3 shadow-lg backdrop-blur animate-float">
              <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-muted-foreground">Corporate delivery</p>
              <p className="mt-1 text-sm font-semibold text-foreground">From Concept to Scalable Reality.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PageHero;
