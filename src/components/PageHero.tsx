import { useEffect, useRef, useState } from "react";
import { ArrowRight, ChevronDown } from "lucide-react";
import { Link } from "react-router-dom";
import heroVideo from "@/assets/hero_vdo.webm";
import { parseStatValue, useCountUp } from "@/hooks/useCountUp";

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

const AnimatedStat = ({ value, label }: HeroStat) => {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);
  const parsed = parseStatValue(value);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setActive(true);
          observer.disconnect();
        }
      },
      { threshold: 0.4 },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const count = useCountUp(parsed?.value ?? 0, active && parsed !== null, 1400, parsed?.decimals ?? 0);

  const display = parsed
    ? `${parsed.prefix}${parsed.decimals > 0 ? count.toFixed(parsed.decimals) : count}${parsed.suffix}`
    : value;

  return (
    <div
      ref={ref}
      className="min-w-0 rounded-2xl border border-white/15 bg-white/10 px-2 py-2 text-center shadow-lg backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:bg-white/15 sm:px-3 sm:py-3"
    >
      <div className="text-lg font-black leading-none text-white sm:text-2xl">{display}</div>
      <div className="mt-1 text-[10px] font-medium leading-tight text-white/75 sm:text-sm">{label}</div>
    </div>
  );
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
            className="absolute inset-0 h-full w-full object-cover"
            autoPlay
            muted
            loop
            playsInline
            aria-hidden="true"
            poster={image}
          >
            <source src={heroVideo} type="video/webm" />
          </video>
        ) : (
          <img src={image} alt="" aria-hidden="true" className="absolute inset-0 h-full w-full object-cover" />
        )}
        <div className="absolute inset-0 bg-gradient-to-br from-black/75 via-black/55 to-accent/40" />
        <div className="absolute -top-20 -right-16 h-72 w-72 rounded-full bg-primary/20 blur-3xl animate-blob" />
        <div
          className="absolute bottom-0 left-0 h-80 w-80 rounded-full bg-primary/10 blur-3xl animate-blob"
          style={{ animationDelay: "2s" }}
        />
      </div>

      <div
        className={`relative z-10 mx-auto flex max-w-7xl items-center pt-24 md:pt-28 ${reverse ? "justify-end" : "justify-start"}`}
        style={{ minHeight: "100vh" }}
      >
        <div className="max-w-3xl space-y-8 pb-24">
          <div className="inline-flex animate-fade-in items-center rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-semibold text-white shadow-lg backdrop-blur-md">
            <span className="mr-2 inline-block h-2 w-2 animate-pulse rounded-full bg-primary" />
            {eyebrow}
          </div>

          <div className="space-y-5">
            <h1 className="max-w-3xl animate-fade-up text-3xl font-black tracking-tight text-white sm:text-4xl md:text-5xl lg:text-6xl">
              {hasBusinessesWord ? (
                <>
                  {titleParts[0]}
                  <span className="bg-gradient-to-r from-primary via-[hsl(323_79%_53%)] to-[hsl(36_96%_56%)] bg-clip-text text-transparent">
                    Businesses
                  </span>
                  {titleParts.slice(1).join("Businesses")}
                </>
              ) : (
                title
              )}
            </h1>
            <p
              className="max-w-2xl animate-fade-up text-base leading-7 text-white/85 md:text-lg md:leading-8"
              style={{ animationDelay: "0.08s" }}
            >
              {description}
            </p>
          </div>

          <div className="flex animate-fade-up flex-col gap-3 sm:flex-row" style={{ animationDelay: "0.14s" }}>
            <Link
              to={primaryCta.href}
              className="group relative inline-flex w-full items-center justify-center gap-2 overflow-hidden rounded-full bg-primary px-4 py-2.5 text-sm font-bold text-primary-foreground shadow-lg shadow-primary/30 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl sm:w-auto sm:px-6 sm:py-3.5"
            >
              <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
              <span className="relative flex items-center gap-2">
                {primaryCta.label}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
            {secondaryCta && (
              <Link
                to={secondaryCta.href}
                className="inline-flex w-full items-center justify-center rounded-full border border-white/25 bg-white/10 px-4 py-2.5 text-sm font-bold text-white backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-white/40 hover:bg-white/20 sm:w-auto sm:px-6 sm:py-3.5"
              >
                {secondaryCta.label}
              </Link>
            )}
          </div>

          <div className="grid animate-fade-up grid-cols-3 gap-2 sm:gap-3" style={{ animationDelay: "0.2s" }}>
            {stats.map((stat) => (
              <AnimatedStat key={stat.label} {...stat} />
            ))}
          </div>
        </div>
      </div>

      <a
        href="#explore"
        aria-label="Scroll to explore section"
        className="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-1 text-white/70 transition-colors hover:text-white"
      >
        <span className="text-[10px] font-semibold uppercase tracking-[0.25em]">Explore</span>
        <ChevronDown className="h-6 w-6 animate-bounce" />
      </a>
    </section>
  );
};

export default PageHero;
