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
      className="min-w-0 rounded-lg border border-white/50 bg-gradient-to-br from-white/[0.28] to-white/[0.12] px-2 py-4 text-center shadow-md backdrop-blur-md transition-all duration-500 ease-out hover:-translate-y-1 hover:from-white/[0.38] hover:to-white/[0.20] hover:border-white/70 shadow-[inset_0_1px_3px_rgba(255,255,255,0.4)] relative overflow-hidden sm:px-3 sm:py-5"
    >
      {/* Permanent Top Blue Accent Line */}
      <div className="absolute top-0 left-0 right-0 h-[3px] bg-primary" />
      
      <div className="text-xl font-black leading-none text-white sm:text-2xl mb-1.5 transition-all duration-300">{display}</div>
      <div className="text-[9px] font-bold uppercase tracking-wider text-slate-200/80 sm:text-[10px] leading-tight">{label}</div>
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
    <section className="relative overflow-hidden overflow-x-hidden px-4 h-screen w-full">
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
        className={`relative z-10 mx-auto flex max-w-7xl items-center h-full w-full pt-16 md:pt-20 ${reverse ? "justify-end" : "justify-start"}`}
      >
        <div className="max-w-3xl space-y-5 md:space-y-8 pb-16 md:pb-20">
          <div className="inline-flex animate-fade-in items-center rounded-lg border border-white/30 bg-gradient-to-br from-white/[0.20] to-white/[0.08] px-4 py-2 text-xs sm:text-sm font-bold text-white shadow-md backdrop-blur-md shadow-[inset_0_1px_2px_rgba(255,255,255,0.2)]">
            <span className="mr-2 inline-block h-2 w-2 animate-pulse rounded-full bg-primary" />
            {eyebrow}
          </div>

          <div className="space-y-5">
            <h1 className="max-w-3xl animate-fade-up text-2xl font-black tracking-tight text-white sm:text-3xl md:text-4xl lg:text-5xl">
              {hasBusinessesWord ? (
                <>
                  {titleParts[0]}
                  <span className="bg-gradient-to-r from-primary via-blue-500 to-teal-400 bg-clip-text text-transparent">
                    Businesses
                  </span>
                  {titleParts.slice(1).join("Businesses")}
                </>
              ) : (
                title
              )}
            </h1>
            <p
              className="max-w-2xl animate-fade-up text-sm leading-relaxed text-white/85 sm:text-base"
              style={{ animationDelay: "0.08s" }}
            >
              {description}
            </p>
          </div>

          <div className="flex animate-fade-up flex-col gap-3 sm:flex-row" style={{ animationDelay: "0.14s" }}>
            <Link
              to={primaryCta.href}
              className="group relative inline-flex w-full items-center justify-center gap-2 overflow-hidden rounded-lg bg-primary px-4 py-2.5 text-sm font-bold text-primary-foreground shadow-lg shadow-primary/30 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl sm:w-auto sm:px-6 sm:py-3.5"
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
                className="inline-flex w-full items-center justify-center rounded-lg border border-white/50 bg-gradient-to-br from-white/[0.28] to-white/[0.12] px-4 py-2.5 text-sm font-bold text-white backdrop-blur-sm shadow-md shadow-[inset_0_1px_2px_rgba(255,255,255,0.3)] transition-all duration-300 hover:-translate-y-0.5 hover:border-white/70 hover:from-white/[0.38] hover:to-white/[0.20] sm:w-auto sm:px-6 sm:py-3.5"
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
