import { useEffect, useState, useRef } from "react";
import { Star } from "lucide-react";
import { testimonials } from "@/content/siteData";
import { softtradesLogo } from "@/lib/branding";
import "./ClientRatingsSection.css";

const ClientRatingsSection = () => {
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

  return (
    <section ref={sectionRef} className="px-4 py-24 bg-secondary">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-2 items-center -ml-50 lg:-ml-20">
          {/* Left Side - Logo and Rating */}
          <div className={`flex flex-col items-center justify-center text-center gradient-primary-bg text-primary-foreground rounded-lg p-8 shadow-md ${
            isInView ? "animate-slideUp" : "opacity-0"
          }`} style={{ animationDelay: isInView ? "0.15s" : undefined }}>
            <img
              src={softtradesLogo}
              alt="Softtrades Technology"
              className={`h-16 w-auto mb-8 ${isInView ? "animate-fadeIn" : "opacity-0"}`}
              style={{ animationDelay: isInView ? "0.25s" : undefined }}
            />
            
            <div className={`mb-6 flex items-center justify-center gap-20 ${isInView ? "animate-scaleIn" : "opacity-0"}`} style={{ animationDelay: isInView ? "0.35s" : undefined }}>
              <div>
                <div className="text-5xl font-black text-primary-foreground mb-2">4.9/5</div>
                <p className="text-primary-foreground text-sm">Average Client Rating</p>
              </div>

              <div className="text-left">
                <div className="text-5xl font-black text-primary-foreground mb-2">100%</div>
                <p className="text-primary-foreground text-sm">Follow-up Rate</p>
              </div>
            </div>

            {/* Yellow Stars */}
            <div className={`flex gap-2 justify-center ${isInView ? "animate-fadeIn" : "opacity-0"}`} style={{ animationDelay: isInView ? "0.45s" : undefined }}>
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className={`h-6 w-6 ${
                    i < 5 ? "fill-yellow-400 text-yellow-400" : "fill-gray-300 text-gray-300"
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Right Side - Testimonial Cards */}
          <div className="grid grid-cols-3 gap-4 justify-start">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className={`rounded-lg bg-card p-6 shadow-sm border border-border/20 hover:shadow-lg transition-all duration-300 group ${
                  isInView ? "animate-slideInRight" : "opacity-0"
                }`}
                style={{ animationDelay: isInView ? `${0.35 + index * 0.12}s` : undefined }}
              >
                {/* Stars */}
                <div className="flex gap-1 mb-3">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>

                {/* Quote */}
                <p className="text-sm text-foreground italic mb-4">
                  "{testimonial.quote}"
                </p>

                {/* Client Info */}
                <div className="border-t border-border/30 pt-3">
                  <p className="font-bold text-sm text-foreground">{testimonial.name}</p>
                  <p className="text-xs text-muted-foreground">{testimonial.role}</p>
                  <p className="text-xs text-primary font-semibold mt-1">{testimonial.company}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ClientRatingsSection;
