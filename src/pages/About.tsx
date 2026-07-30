import SiteShell from "@/components/SiteShell";
import OurStorySection from "@/components/OurStorySection";
import OurVisionSection from "@/components/OurVisionSection";
import MeetOurFounderSection from "@/components/MeetOurFounderSection";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const About = () => {
  const { ref, isVisible } = useScrollAnimation();
  return (
    <SiteShell animatePage={false}>
      <div className="bg-gradient-to-b from-[#0a152e] to-[#020813] min-h-screen text-slate-200">
        {/* Custom Hero for About Page */}
        <section ref={ref} className="px-4 pt-24 pb-12 mt-12 bg-transparent">
          <div className="mx-auto max-w-7xl">
            <div className="grid gap-12 lg:grid-cols-2 items-start">
              {/* Left side: group of four workplace images of people working (aspect-square) */}
              <div
                className={`grid grid-cols-2 gap-4 order-2 lg:order-1 opacity-0 w-full max-w-md sm:max-w-lg lg:max-w-xl mx-auto lg:ml-0 lg:mr-auto ${
                  isVisible ? "animate-fade-up" : ""
                }`}
                style={{ animationDelay: "0.15s" }}
              >
                <div className="overflow-hidden rounded-lg border border-[#1e293b]/50 shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1">
                  <img
                    src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=400&q=80"
                    alt="Softtrades team collaboration"
                    className="w-full aspect-square object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="overflow-hidden rounded-lg border border-[#1e293b]/50 shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1">
                  <img
                    src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=400&q=80"
                    alt="Softtrades workspace discussion"
                    className="w-full aspect-square object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="overflow-hidden rounded-lg border border-[#1e293b]/50 shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1">
                  <img
                    src="https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=400&q=80"
                    alt="Softtrades team project work"
                    className="w-full aspect-square object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="overflow-hidden rounded-lg border border-[#1e293b]/50 shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1">
                  <img
                    src="https://images.unsplash.com/photo-1531538606174-0f90ff5dce83?w=400&q=80"
                    alt="Softtrades developers working"
                    className="w-full aspect-square object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
              </div>

              {/* Right side: Headings and Who We Are paragraph */}
              <div
                className={`space-y-6 order-1 lg:order-2 opacity-0 ${
                  isVisible ? "animate-fade-up" : ""
                }`}
                style={{ animationDelay: "0.1s" }}
              >
                <div>
                  <span className="inline-block text-sm font-bold uppercase tracking-[0.22em] text-primary mb-2">
                    Who We Are
                  </span>
                  <h1 className="text-3xl md:text-4xl font-black tracking-tight text-white">
                    About Us
                  </h1>
                </div>

                <p className="text-lg text-slate-350 leading-relaxed">
                  <b>Softtrades Technology Pvt Ltd</b> builds high-performance, scalable web applications, mobile platforms, and algorithmic trading systems. We combine technical excellence with domain expertise to deliver reliable software engineered for real-world performance.
                </p>

                <p className="text-sm text-slate-400 leading-relaxed">
                  We operate as dedicated product partners, engineering robust backend pipelines and user-focused interfaces. Our teams establish structured code review cycles and delivery cadences to keep engineering quality transparent.
                </p>

                <div className="grid gap-4 sm:grid-cols-2 pt-4">
                  {[
                    { title: "Latency Optimization", desc: "Engineered for speed, microsecond accuracy, and real-time streams." },
                    { title: "Resilient Architecture", desc: "Microservices design built for high availability and failover reliability." },
                    { title: "CI/CD & Automated Testing", desc: "Automated pipelines ensuring continuous testing and stable releases." },
                    { title: "API & Data Integration", desc: "Secure connection protocols for enterprise and trading services." },
                  ].map((item) => (
                    <div key={item.title} className="flex gap-3 p-3.5 rounded-lg border border-slate-800 bg-[#0a152e]/50">
                      <span className="flex h-5 w-5 items-center justify-center rounded-full bg-primary/10 text-primary mt-0.5 flex-shrink-0 font-bold text-xs">
                        ✓
                      </span>
                      <div>
                        <h4 className="text-sm font-bold text-white">{item.title}</h4>
                        <p className="text-xs text-slate-400 mt-1 leading-relaxed">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <hr className="border-white/10 max-w-7xl mx-auto" />
        <OurStorySection />

        <hr className="border-white/10 max-w-7xl mx-auto" />
        <OurVisionSection />

        <hr className="border-white/10 max-w-7xl mx-auto" />
        <MeetOurFounderSection />
      </div>
    </SiteShell>
  );
};

export default About;
