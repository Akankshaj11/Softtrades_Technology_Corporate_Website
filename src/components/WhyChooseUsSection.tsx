import { useEffect, useState, useRef } from "react";
import { whyChooseUs } from "@/content/siteData";
import "./WhyChooseUsSection.css";

const carouselImages = [
  "https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=1200&q=80",
  "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=1200&q=80",
  "https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=1200&q=80",
];

const WhyChooseUsSection = () => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isInView, setIsInView] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  // Intersection Observer for scroll animation
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
          observer.unobserve(entry.target);
        }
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

  // Auto-slide images every 3 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % carouselImages.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section ref={sectionRef} className="px-4 py-24 bg-secondary">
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

        <div 
          className={`rounded-lg bg-card border border-border/50 shadow-sm overflow-hidden ${
            isInView ? "animate-slideUp" : "opacity-0"
          }`}
          style={{ animationDelay: isInView ? "0.3s" : undefined }}
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 items-stretch">
            {/* Left Side - Cards Stack */}
            <div className="flex flex-col gap-6 p-8">
              {whyChooseUs.map((item, index) => (
                <div
                  key={index}
                  className={`rounded-lg bg-secondary p-6 shadow-sm flex items-start gap-6 border border-border/50 hover:shadow-md hover:border-primary/50 transition-all duration-300 group ${
                    isInView ? "animate-slideInLeft" : "opacity-0"
                  }`}
                  style={{ animationDelay: isInView ? `${0.4 + index * 0.1}s` : undefined }}
                >
                  <div className="rounded-full bg-primary/10 p-4 text-primary flex-shrink-0 group-hover:bg-primary/20 group-hover:scale-110 transition-all duration-300">
                    <item.icon className="h-8 w-8" />
                  </div>
                  <div className="flex-1">
                    <h3 className="mb-2 text-xl font-bold group-hover:text-primary transition-colors duration-300">{item.title}</h3>
                    <p className="text-muted-foreground text-sm">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Right Side - Auto-sliding Image Carousel */}
            <div className="flex items-center justify-center py-8 pr-8">
              <div 
                className={`relative w-full h-full rounded-lg overflow-hidden ${
                  isInView ? "animate-slideInRight" : "opacity-0"
                }`}
                style={{ animationDelay: isInView ? "0.4s" : undefined }}
              >
                {/* Image Container with smooth transition */}
                <div className="relative w-full h-full">
                  {carouselImages.map((image, index) => (
                    <div
                      key={index}
                      className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                        index === currentImageIndex ? "opacity-100" : "opacity-0"
                      }`}
                    >
                      <img
                        src={image}
                        alt={`Slide ${index + 1}`}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  ))}
                </div>

                {/* Slide Indicators - subtle dots at bottom */}
                <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-2">
                  {carouselImages.map((_, index) => (
                    <button
                      key={index}
                      type="button"
                      aria-label={`Go to slide ${index + 1}`}
                      onClick={() => setCurrentImageIndex(index)}
                      className={`h-2 rounded-full transition-all duration-300 ${
                        index === currentImageIndex ? "w-6 bg-white" : "w-2 bg-white/40 hover:bg-white/70"
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUsSection;
