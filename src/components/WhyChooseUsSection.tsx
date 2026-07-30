import { useEffect, useState, useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { whyChooseUs } from "@/content/siteData";
import "./WhyChooseUsSection.css";

const WhyChooseUsSection = () => {
  const [isInView, setIsInView] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const sectionRef = useRef<HTMLDivElement>(null);

  const N = whyChooseUs.length;
  const prev = () => setActiveIndex((prevIndex) => (prevIndex - 1 + N) % N);
  const next = () => setActiveIndex((prevIndex) => (prevIndex + 1) % N);

  // Auto-slide effect when in view
  useEffect(() => {
    if (!isInView) {
      setActiveIndex(0); // Reset when scrolled out of view
      return;
    }
    const timer = setInterval(() => {
      next();
    }, 5000);
    return () => clearInterval(timer);
  }, [isInView, N]);

  // Intersection Observer for scroll animation
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting);
      },
      { threshold: 0.1 }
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

  return (
    <section ref={sectionRef} className="px-4 py-24 bg-transparent overflow-hidden">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 text-center">
          <p 
            className={`text-sm font-bold uppercase tracking-[0.22em] text-primary ${
              isInView ? "animate-fadeIn" : "opacity-0"
            }`} 
            style={{ animationDelay: isInView ? "0.1s" : undefined }}
          >
            Why Choose Us
          </p>
          <h2 
            className={`text-2xl font-black tracking-tight text-white md:text-3xl ${
              isInView ? "animate-slideUp" : "opacity-0"
            }`}
            style={{ animationDelay: isInView ? "0.2s" : undefined }}
          >
            Driven by Performance and Precision
          </h2>
        </div>

        <div className={`relative mx-auto max-w-5xl px-4 transition-all duration-750 ${
          isInView ? "animate-slideUp" : "opacity-0"
        }`}>
          {/* Slider container with relative positioning and fixed height */}
          <div className="relative w-full overflow-visible my-8 flex items-center justify-center">
            {/* Left Chevron Button */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                prev();
              }}
              className="absolute left-[-15px] md:left-[-50px] z-20 flex h-10 w-10 md:h-12 md:w-12 items-center justify-center rounded-full border border-slate-800 bg-slate-900/90 shadow-lg text-slate-300 hover:bg-primary hover:text-white hover:border-primary hover:scale-105 active:scale-95 transition-all duration-300"
              aria-label="Previous slide"
            >
              <ChevronLeft className="h-5 w-5 md:h-6 md:w-6" />
            </button>

            {/* Carousel Track container */}
            <div className="relative w-full h-[320px] md:h-[300px] overflow-visible">
              {whyChooseUs.map((item, index) => {
                const offset = (index - activeIndex + N) % N;
                let normalizedOffset = offset;
                if (offset > (N - 1) / 2) {
                  normalizedOffset = offset - N;
                }

                const isCenter = normalizedOffset === 0;
                const isLeft = normalizedOffset === -1;
                const isRight = normalizedOffset === 1;
                const isVisible = isCenter || isLeft || isRight;

                // Restrict cards that are far away from active view
                let translateXVal = normalizedOffset * 115;
                if (normalizedOffset < -1) translateXVal = -230;
                if (normalizedOffset > 1) translateXVal = 230;

                return (
                  <div
                    key={index}
                    onClick={() => {
                      if (isLeft) prev();
                      if (isRight) next();
                    }}
                    style={{
                      transform: `translateX(calc(-50% + ${translateXVal}%)) scale(${isCenter ? 1.05 : 0.95})`,
                    }}
                    className={`absolute top-0 left-1/2 w-[85%] md:w-[31%] h-full transition-all duration-500 ease-in-out cursor-pointer flex flex-col justify-start rounded-lg p-6 md:p-8 border overflow-hidden group ${
                      isCenter
                        ? "border-primary/50 shadow-[0_20px_50px_rgba(59,130,246,0.2)] shadow-[inset_0_1px_1.5px_rgba(255,255,255,0.15)] opacity-100 z-10 bg-[#14264e]"
                        : isVisible
                          ? "border-slate-800 bg-[#0a152e] opacity-40 md:opacity-50 z-0 pointer-events-none md:pointer-events-auto hover:md:opacity-80 shadow-md"
                          : "opacity-0 pointer-events-none z-[-1] scale-75"
                    }`}
                  >
                    {/* Top Accent Gradient Line */}
                    <div className={`absolute top-0 left-0 right-0 h-[4px] transition-all duration-500 ${
                      isCenter ? "bg-gradient-to-r from-primary via-blue-500 to-cyan-400" : "bg-transparent"
                    }`} />

                    {/* Background Index Number */}
                    <div className={`absolute right-6 top-6 text-5xl md:text-6xl font-black select-none pointer-events-none tracking-tighter transition-all duration-500 ${
                      isCenter ? "text-primary/[0.08] scale-100 group-hover:text-primary/[0.15] group-hover:scale-110" : "text-white/[0.03] scale-95"
                    }`}>
                      {String(index + 1).padStart(2, '0')}
                    </div>

                    <div>
                      {/* Icon Box */}
                      <div className={`inline-flex items-center justify-center rounded-lg p-3 mb-6 transition-all duration-500 ${
                        isCenter 
                          ? "bg-gradient-to-br from-primary to-blue-600 text-white shadow-md shadow-primary/20 scale-110 group-hover:-translate-y-1" 
                          : "bg-slate-800/80 border border-slate-700 text-primary"
                      }`}>
                        <item.icon className="h-6 w-6" />
                      </div>

                      {/* Header & Description */}
                      <h3 className={`mb-3 text-base md:text-lg font-bold tracking-tight text-left transition-colors duration-300 ${
                        isCenter ? "text-white" : "text-slate-200"
                      }`}>
                        {item.title}
                      </h3>
                      <p className={`text-sm text-left leading-relaxed ${
                        isCenter ? "text-slate-300" : "text-slate-400"
                      }`}>
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Right Chevron Button */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                next();
              }}
              className="absolute right-[-15px] md:right-[-50px] z-20 flex h-10 w-10 md:h-12 md:w-12 items-center justify-center rounded-full border border-slate-800 bg-slate-900/90 shadow-lg text-slate-300 hover:bg-primary hover:text-white hover:border-primary hover:scale-105 active:scale-95 transition-all duration-300"
              aria-label="Next slide"
            >
              <ChevronRight className="h-5 w-5 md:h-6 md:w-6" />
            </button>
          </div>

          {/* Navigation Indicators */}
          <div className="flex justify-center gap-2 mt-6">
            {whyChooseUs.map((_, index) => (
              <button
                key={index}
                onClick={() => setActiveIndex(index)}
                className={`h-2.5 rounded-full transition-all duration-300 ${
                  index === activeIndex ? "bg-primary w-8" : "bg-slate-800 w-2.5 hover:bg-slate-700"
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUsSection;
