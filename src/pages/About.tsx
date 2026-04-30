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
          <div className="grid gap-12 md:grid-cols-2 items-center">
            <div className="space-y-6">
              <div
                className={`opacity-0 ${isVisible ? "animate-fade-up" : ""}`}
              >
                <p className="text-sm font-bold uppercase tracking-[0.22em] text-primary mb-2">About Us</p>
                <h1 className="text-4xl md:text-5xl font-black tracking-tight text-foreground">Who We Are</h1>
              </div>
              <p
                className={`text-lg text-muted-foreground leading-relaxed opacity-0 ${
                  isVisible ? "animate-fade-up" : ""
                }`}
                style={{ animationDelay: "0.1s" }}
              >
                <b>Softtrades Technology Pvt Ltd </b>is a modern software solutions company focused on building scalable, high-performance, and reliable digital systems for businesses across industries. We specialize in designing and developing web applications, mobile platforms, enterprise systems, and domain-specific solutions that are engineered for real-world performance. Our approach combines strong technical expertise with a deep understanding of business needs, allowing us to deliver software that is not only functional but also impactful. With a commitment to precision, quality, and long-term value, we partner with organizations to help them innovate, streamline operations, and scale efficiently in a competitive digital landscape.
              </p>
             
            </div>
            <div
              className={`overflow-hidden rounded-2xl opacity-0 ${
                isVisible ? "animate-fade-up" : ""
              }`}
              style={{ animationDelay: "0.15s" }}
            >
              <img src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&q=80" alt="Softtrades company growth" className="w-full h-full object-cover" />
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
