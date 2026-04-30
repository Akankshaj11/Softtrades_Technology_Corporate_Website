import { useEffect, useState, useRef } from "react";
import { Star, Zap, Award, Rocket, Clock, Shield, Users } from "lucide-react";
import { testimonials } from "@/content/siteData";
import { softtradesLogo } from "@/lib/branding";
import "./WhyClientsTrustUs.css";

const trustFeatures = [
  {
    icon: Rocket,
    title: "Quick Deployment",
    description: "We deliver solutions rapidly without compromising on quality. Get your product to market faster with our agile development approach.",
  },
  {
    icon: Award,
    title: "Quality Solutions",
    description: "Every project undergoes rigorous testing and quality assurance. We maintain the highest standards in code quality and performance.",
  },
  {
    icon: Clock,
    title: "On-Time Delivery",
    description: "We respect your timelines and deliver projects on schedule. Predictable delivery is our commitment to every client.",
  },
  {
    icon: Shield,
    title: "Secure & Reliable",
    description: "Enterprise-grade security and 99.9% uptime reliability. Your data and application are protected with industry best practices.",
  },
  {
    icon: Users,
    title: "Dedicated Support",
    description: "Round-the-clock support from our expert team. We're always available to help and optimize your solution.",
  },
  {
    icon: Zap,
    title: "Performance Optimized",
    description: "Lightning-fast applications built with modern technologies. We optimize every aspect for speed and efficiency.",
  },
];

const WhyClientsTrustUs = () => {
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
    <section ref={sectionRef} className="px-4 py-24 bg-card">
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
            className={`text-3xl font-black tracking-tight text-foreground md:text-4xl ${
              isInView ? "animate-slideUp" : "opacity-0"
            }`}
            style={{ animationDelay: isInView ? "0.2s" : undefined }}
          >
            Why Clients Trust Us
          </h2>
          <p 
            className={`mt-4 text-lg text-muted-foreground max-w-2xl mx-auto ${
              isInView ? "animate-fadeIn" : "opacity-0"
            }`}
            style={{ animationDelay: isInView ? "0.25s" : undefined }}
          >
            We combine speed, quality, and reliability to deliver exceptional software solutions that exceed expectations.
          </p>
        </div>

        <div className="mb-16 grid grid-cols-1 lg:grid-cols-[0.9fr_1.1fr] gap-8 items-stretch">
          <div
            className={`flex h-full flex-col items-center justify-center text-center rounded-lg bg-accent p-8 shadow-sm border border-border/20 ${
              isInView ? "animate-slideUp" : "opacity-0"
            }`}
            style={{ animationDelay: isInView ? "0.3s" : undefined }}
          >
            <img
              src={softtradesLogo}
              alt="Softtrades Technology"
              className="h-16 w-auto mb-8"
            />

            <div className="mb-6 flex items-center justify-center gap-6">
              <div>
                <div className="text-5xl font-black text-white mb-2">4.9/5</div>
                <p className="text-white text-sm">Average Client Rating</p>
              </div>

              <div className="text-left">
                <div className="text-5xl font-black text-white mb-2">100%</div>
                <p className="text-white text-sm">Follow-up Rate</p>
              </div>
            </div>

            <div className="flex gap-2 justify-center">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className="h-6 w-6 fill-yellow-400 text-yellow-400"
                />
              ))}
            </div>
          </div>

          <div className="grid h-full grid-cols-1 md:grid-cols-3 gap-4 items-stretch">
            {testimonials.slice(0, 3).map((testimonial, index) => (
              <div
                key={index}
                className={`h-full rounded-lg bg-secondary p-6 shadow-sm border border-border/20 hover:shadow-xl hover:scale-105 transition-all duration-300 group flex flex-col ${
                  isInView ? "animate-slideUp" : "opacity-0"
                }`}
                style={{ animationDelay: isInView ? `${0.35 + index * 0.08}s` : undefined }}
              >
                <div className="flex gap-1 mb-3">
                  {Array.from({ length: testimonial.rating }).map((_, starIndex) => (
                    <Star key={starIndex} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>

                <p className="text-sm text-foreground italic mb-4 leading-relaxed">
                  "{testimonial.quote}"
                </p>

                <div className="mt-auto border-t border-border/30 pt-3">
                  <p className="font-bold text-sm text-foreground">{testimonial.name}</p>
                  <p className="text-xs text-muted-foreground">{testimonial.role}</p>
                  <p className="text-xs text-primary font-semibold mt-1">{testimonial.company}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {trustFeatures.map((feature, index) => (
            <div
              key={index}
              className={`rounded-lg bg-secondary p-8 shadow-sm border border-border/20 hover:shadow-xl hover:scale-105 transition-all duration-300 flex flex-col group ${
                isInView ? "animate-slideUp" : "opacity-0"
              }`}
              style={{ animationDelay: isInView ? `${0.3 + index * 0.08}s` : undefined }}
            >
              {/* Icon and Title Row */}
              <div className="flex items-center gap-4 mb-4">
                <div className="rounded-full bg-primary/10 p-4 text-primary flex-shrink-0 group-hover:bg-primary/20 group-hover:scale-110 transition-all duration-300">
                  <feature.icon className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors duration-300">
                  {feature.title}
                </h3>
              </div>

              {/* Description */}
              <p className="text-muted-foreground text-sm leading-relaxed">
                {feature.description}
              </p>

              {/* Bottom accent line on hover */}
              <div className="mt-4 h-1 w-0 bg-gradient-to-r from-primary to-primary/50 group-hover:w-full transition-all duration-500"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyClientsTrustUs;
