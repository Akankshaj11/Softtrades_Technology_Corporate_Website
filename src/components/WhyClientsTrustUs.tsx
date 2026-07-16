import { useEffect, useState, useRef } from "react";
import { Star } from "lucide-react";
import { testimonials, trustFeatures } from "@/content/siteData";
import { softtradesLogo } from "@/lib/branding";
import "./WhyClientsTrustUs.css";

const WhyClientsTrustUs = () => {
  const [isInView, setIsInView] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  const [rightStarsCount, setRightStarsCount] = useState(0);
  const [leftStarsCount, setLeftStarsCount] = useState(0);
  const [clientRating, setClientRating] = useState(0.0);
  const [showFollowUp, setShowFollowUp] = useState(false);

  // Intersection Observer for scroll animation
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting);
      },
      { threshold: 0.1 },
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  // Staged rating animations: trigger when the section comes into view
  useEffect(() => {
    if (!isInView) {
      setRightStarsCount(0);
      setLeftStarsCount(0);
      setClientRating(0.0);
      setShowFollowUp(false);
      return;
    }

    // Phase 1: Fill right testimonial stars one by one (120ms per star)
    let rightTimer = setInterval(() => {
      setRightStarsCount((prev) => {
        if (prev >= 5) {
          clearInterval(rightTimer);
          return 5;
        }
        return prev + 1;
      });
    }, 120);

    return () => clearInterval(rightTimer);
  }, [isInView]);

  // Phase 2: Starts once right testimonial stars are fully filled
  useEffect(() => {
    if (rightStarsCount < 5) return;

    // Fill left average rating stars one by one (120ms per star)
    let leftTimer = setInterval(() => {
      setLeftStarsCount((prev) => {
        if (prev >= 5) {
          clearInterval(leftTimer);
          return 5;
        }
        return prev + 1;
      });
    }, 120);

    // Count up average client rating from 0.0 to 4.9 over 1 second
    let startTimestamp: number | null = null;
    const duration = 1000;
    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      const currentVal = Number((progress * 4.9).toFixed(1));
      setClientRating(currentVal);
      if (progress < 1) {
        window.requestAnimationFrame(step);
      } else {
        setClientRating(4.9);
        setShowFollowUp(true); // Phase 3: Pop up the 100% follow-up rate block
      }
    };
    window.requestAnimationFrame(step);

    return () => {
      clearInterval(leftTimer);
    };
  }, [rightStarsCount]);

  return (
    <section ref={sectionRef} className="px-4 py-24 bg-transparent">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 text-center">
          <p 
            className={`text-sm font-bold uppercase tracking-[0.22em] text-primary ${
              isInView ? "animate-fadeIn" : "opacity-0"
            }`} 
            style={{ animationDelay: isInView ? "0.1s" : undefined }}
          >
            Our Strengths
          </p>
          <h2 
            className={`text-3xl font-black tracking-tight text-white md:text-4xl ${
              isInView ? "animate-slideUp" : "opacity-0"
            }`}
            style={{ animationDelay: isInView ? "0.2s" : undefined }}
          >
            Why Clients Trust Us
          </h2>
          {/* <p 
            className={`mt-4 text-lg text-slate-400 max-w-2xl mx-auto ${
              isInView ? "animate-fadeIn" : "opacity-0"
            }`}
            style={{ animationDelay: isInView ? "0.25s" : undefined }}
          >
            We combine speed, quality, and reliability to deliver exceptional software solutions that exceed expectations.
          </p> */}
        </div>

        <div className="mb-16 grid grid-cols-1 lg:grid-cols-[0.9fr_1.1fr] gap-8 items-stretch">
          <div
            className={`flex h-full flex-col items-center justify-center text-center rounded-lg bg-slate-950/40 backdrop-blur-md p-8 shadow-md border border-slate-850 ${
              isInView ? "animate-slideUp" : "opacity-0"
            }`}
            style={{ animationDelay: isInView ? "0.3s" : undefined }}
          >
            <img
              src={softtradesLogo}
              alt="Softtrades Technology"
              className="h-16 w-auto mb-8 animate-fade-in brightness-90 contrast-125"
            />

            <div className="mb-6 flex items-center justify-center gap-8">
              <div className="text-center min-w-[130px]">
                <div className="text-5xl font-black text-white mb-2 transition-all duration-300">
                  {clientRating === 0 ? "0/5" : `${clientRating.toFixed(1)}/5`}
                </div>
                <p className="text-slate-400 text-xs font-semibold uppercase tracking-wider">Average Client Rating</p>
              </div>

              <div className={`text-left transition-all duration-500 ease-out transform min-w-[130px] ${
                showFollowUp ? "opacity-100 translate-x-0 scale-100" : "opacity-0 -translate-x-4 scale-95 pointer-events-none"
              }`}>
                <div className="text-5xl font-black text-white mb-2">100%</div>
                <p className="text-slate-400 text-xs font-semibold uppercase tracking-wider">Follow-up Rate</p>
              </div>
            </div>

            <div className="flex gap-2 justify-center">
              {Array.from({ length: 5 }).map((_, i) => {
                const isFilled = i < leftStarsCount;
                return (
                  <Star
                    key={i}
                    className={`h-6 w-6 transition-all duration-300 ${
                      isFilled
                        ? "fill-yellow-400 text-yellow-400 scale-110"
                        : "text-slate-700/30 fill-transparent scale-100"
                    }`}
                  />
                );
              })}
            </div>
          </div>

          <div className="grid h-full grid-cols-1 md:grid-cols-3 gap-4 items-stretch">
            {testimonials.slice(0, 3).map((testimonial, index) => (
              <div
                key={index}
                className={`relative overflow-hidden h-full rounded-lg bg-slate-950/40 backdrop-blur-md p-6 shadow-md border border-slate-850 hover:shadow-xl hover:scale-[1.02] hover:bg-slate-900/40 hover:border-slate-800 transition-all duration-500 ease-out group flex flex-col ${
                  isInView ? "animate-slideUp" : "opacity-0"
                }`}
                style={{
                  animationDelay: isInView
                    ? `${0.35 + index * 0.08}s`
                    : undefined,
                }}
              >
                {/* Permanent Top Accent Line */}
                <div className="absolute top-0 left-0 right-0 h-[3px] bg-primary" />

                <div className="flex gap-1 mb-3">
                  {Array.from({ length: 5 }).map((_, starIndex) => {
                    const isFilled =
                      starIndex < Math.min(testimonial.rating, rightStarsCount);
                    return (
                      <Star
                        key={starIndex}
                        className={`h-4 w-4 transition-all duration-300 ${
                          isFilled
                            ? "fill-yellow-400 text-yellow-400 scale-110"
                            : "text-slate-700/30 fill-transparent scale-100"
                        }`}
                      />
                    );
                  })}
                </div>

                <p className="text-sm text-slate-300 italic mb-4 leading-relaxed">
                  "{testimonial.quote}"
                </p>

                <div className="mt-auto border-t border-white/10 pt-3">
                  <p className="font-bold text-sm text-white">
                    {testimonial.name}
                  </p>
                  <p className="text-xs text-slate-400">{testimonial.role}</p>
                  <p className="text-xs text-primary font-semibold mt-1">
                    {testimonial.company}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Features Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {trustFeatures.map((feature, index) => {
            const IconComponent = feature.icon;
            return (
              <div
                key={index}
                className={`group relative overflow-hidden rounded-lg bg-slate-950/40 backdrop-blur-md p-6 border border-slate-850 hover:bg-slate-900/40 hover:border-slate-800 hover:shadow-[0_12px_30px_rgba(59,130,246,0.15)] transition-all duration-300 ${
                  isInView ? "animate-slideUp" : "opacity-0"
                }`}
                style={{
                  animationDelay: isInView
                    ? `${0.45 + index * 0.08}s`
                    : undefined,
                }}
              >
                {/* Permanent Top Accent Line */}
                <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-primary to-blue-500" />

                {/* Background Index Number */}
                <div className="absolute right-6 top-6 text-4xl font-black select-none pointer-events-none tracking-tighter text-primary/[0.04] group-hover:text-primary/[0.08] group-hover:scale-105 transition-all duration-500">
                  {String(index + 1).padStart(2, "0")}
                </div>

                {/* Accent glow on hover */}
                <div className="absolute inset-0 -z-10 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                <div className="flex items-center gap-4 mb-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground group-hover:scale-110 transition-all duration-300">
                    <IconComponent className="h-6 w-6" />
                  </div>
                  <h3 className="font-extrabold text-base text-white group-hover:text-primary transition-colors duration-300">
                    {feature.title}
                  </h3>
                </div>

                <p className="text-sm text-slate-400 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WhyClientsTrustUs;
