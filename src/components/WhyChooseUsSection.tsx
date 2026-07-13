import { useEffect, useState, useRef } from "react";
import { whyChooseUs } from "@/content/siteData";
import "./WhyChooseUsSection.css";

const WhyChooseUsSection = () => {
  const [isInView, setIsInView] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const sectionRef = useRef<HTMLDivElement>(null);

  const prev = () => setActiveIndex((prevIndex) => (prevIndex - 1 + 3) % 3);
  const next = () => setActiveIndex((prevIndex) => (prevIndex + 1) % 3);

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
  }, [isInView]);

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
    <section ref={sectionRef} className="px-4 py-24 bg-gradient-to-b from-blue-50 to-blue-100 overflow-hidden">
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
            className={`text-3xl font-black tracking-tight text-foreground md:text-4xl ${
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
          <div className="relative h-[280px] w-full overflow-visible my-8">
            {whyChooseUs.map((item, index) => {
              const offset = (index - activeIndex + 3) % 3;
              const normalizedOffset = offset > 1 ? offset - 3 : offset;

              const isCenter = normalizedOffset === 0;
              const isLeft = normalizedOffset === -1;
              const isRight = normalizedOffset === 1;

              return (
                <div
                  key={index}
                  onClick={() => {
                    if (isLeft) prev();
                    if (isRight) next();
                  }}
                  style={{
                    transform: `translateX(calc(-50% + ${normalizedOffset * 115}%)) scale(${isCenter ? 1.05 : 0.9})`,
                  }}
                  className={`absolute top-0 left-1/2 w-[85%] md:w-[31%] h-full transition-all duration-500 ease-in-out cursor-pointer flex flex-col items-center text-center rounded-2xl bg-card p-6 md:p-8 border ${
                    isCenter
                      ? "border-primary shadow-xl opacity-100 ring-4 ring-primary/10 z-10"
                      : "border-border/50 opacity-0 md:opacity-50 z-0 pointer-events-none md:pointer-events-auto hover:md:opacity-75"
                  }`}
                >
                  <div className={`rounded-full p-4 mb-5 transition-colors duration-300 ${
                    isCenter ? "bg-primary text-primary-foreground" : "bg-primary/10 text-primary"
                  }`}>
                    <item.icon className="h-7 w-7" />
                  </div>
                  <h3 className={`mb-3 text-lg md:text-xl font-extrabold text-foreground transition-colors duration-300 ${
                    isCenter ? "text-primary" : "text-foreground"
                  }`}>
                    {item.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Navigation Indicators */}
          <div className="flex justify-center gap-2 mt-6">
            {whyChooseUs.map((_, index) => (
              <button
                key={index}
                onClick={() => setActiveIndex(index)}
                className={`h-2.5 rounded-full transition-all duration-300 ${
                  index === activeIndex ? "bg-primary w-8" : "bg-border w-2.5"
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
