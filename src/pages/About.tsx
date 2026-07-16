import SiteShell from "@/components/SiteShell";
import OurStorySection from "@/components/OurStorySection";
import OurVisionSection from "@/components/OurVisionSection";
import MeetOurFounderSection from "@/components/MeetOurFounderSection";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const About = () => {
  const { ref, isVisible } = useScrollAnimation();
  return (
    <SiteShell>
      {/* Custom Hero for About Page */}
      <section ref={ref} className="px-4 pt-24 pb-12 mt-12">
        <div className="mx-auto max-w-7xl">
          {/* Centered Heading Section */}
          <div className="text-center mb-12">
            <span
              className={`inline-block text-sm font-bold uppercase tracking-[0.22em] text-primary mb-2 opacity-0 ${
                isVisible ? "animate-fade-up" : ""
              }`}
            >
              About Us
            </span>
            <h1
              className={`text-4xl md:text-5xl font-black tracking-tight text-foreground opacity-0 ${
                isVisible ? "animate-fade-up" : ""
              }`}
              style={{ animationDelay: "0.05s" }}
            >
              Who We Are
            </h1>
          </div>

          <div className="grid gap-12 lg:grid-cols-2 items-center">
            {/* Left side: group of four workplace images of people working (aspect-square) */}
            <div
              className={`grid grid-cols-2 gap-4 order-2 lg:order-1 opacity-0 w-full max-w-md sm:max-w-lg lg:max-w-xl mx-auto lg:ml-0 lg:mr-auto ${
                isVisible ? "animate-fade-up" : ""
              }`}
              style={{ animationDelay: "0.15s" }}
            >
              <div className="overflow-hidden rounded-2xl border border-border/50 shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1">
                <img
                  src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=400&q=80"
                  alt="Softtrades team collaboration"
                  className="w-full aspect-square object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="overflow-hidden rounded-2xl border border-border/50 shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1">
                <img
                  src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=400&q=80"
                  alt="Softtrades workspace discussion"
                  className="w-full aspect-square object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="overflow-hidden rounded-2xl border border-border/50 shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1">
                <img
                  src="https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=400&q=80"
                  alt="Softtrades team project work"
                  className="w-full aspect-square object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="overflow-hidden rounded-2xl border border-border/50 shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1">
                <img
                  src="https://images.unsplash.com/photo-1531538606174-0f90ff5dce83?w=400&q=80"
                  alt="Softtrades developers working"
                  className="w-full aspect-square object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
            </div>

            {/* Right side: Who We Are paragraph */}
            <div
              className={`space-y-6 order-1 lg:order-2 opacity-0 ${
                isVisible ? "animate-fade-up" : ""
              }`}
              style={{ animationDelay: "0.1s" }}
            >
              <p className="text-lg text-muted-foreground leading-relaxed">
                <b>Softtrades Technology Pvt Ltd</b> builds high-performance, scalable web applications, mobile platforms, and algorithmic trading systems. We combine technical excellence with domain expertise to deliver reliable software engineered for real-world performance.
              </p>
            </div>
          </div>
        </div>
      </section>

      <OurStorySection />
      <OurVisionSection />
      <MeetOurFounderSection />
    </SiteShell>
  );
};

export default About;
