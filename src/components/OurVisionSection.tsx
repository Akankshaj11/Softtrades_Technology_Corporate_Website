import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { Check } from "lucide-react";
import { translations } from "@/i18n/translations";

const OurVisionSection = () => {
  const { ref, isVisible } = useScrollAnimation();
  const tv = translations.ourVision;

  const missionItems = [
    "Build domain-specific products optimized for speed",
    "Establish clear accountability and sprint ownership",
    "Reduce system complexity to ensure maintainability",
    "Deliver secure, integration-ready API pipelines"
  ];

  return (
    <section id="our-vision-mission" className="py-16 px-4 bg-transparent">
      <div ref={ref} className="max-w-7xl mx-auto">
        <div className="grid gap-8 md:grid-cols-2">
          
          {/* Card 1: Our Vision */}
          <div
            className={`rounded-lg border border-slate-800 bg-[#0a152e] p-8 shadow-xl flex flex-col justify-between opacity-0 ${
              isVisible ? "animate-fade-up" : ""
            }`}
            style={{ animationDelay: "0.05s" }}
          >
            <div>
              <span className="inline-block text-xs font-semibold text-primary uppercase tracking-[0.2em] mb-4">
                {tv.badge.en}
              </span>
              <h2 className="text-2xl md:text-3xl font-extrabold leading-snug text-white mb-6">
                {tv.headline.en}
              </h2>
              <p className="text-xs uppercase tracking-wider text-slate-400 mb-6 font-bold">
                {tv.subtitle.en}
              </p>
              
              <div className="space-y-4">
                {tv.items.en.map((item, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <p className="text-sm text-slate-350 leading-relaxed">{item}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Card 2: Our Mission */}
          <div
            className={`rounded-lg border border-slate-800 bg-[#0a152e] p-8 shadow-xl flex flex-col justify-between opacity-0 ${
              isVisible ? "animate-fade-up" : ""
            }`}
            style={{ animationDelay: "0.15s" }}
          >
            <div>
              <span className="inline-block text-xs font-semibold text-primary uppercase tracking-[0.2em] mb-4">
                Our Mission
              </span>
              <h2 className="text-2xl md:text-3xl font-extrabold leading-snug text-white mb-6">
                We deliver reliable software through technical precision and transparent communication.
              </h2>
              <p className="text-xs uppercase tracking-wider text-slate-400 mb-6 font-bold">
                Core actions:
              </p>
              
              <div className="space-y-4">
                {missionItems.map((item, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <p className="text-sm text-slate-355 leading-relaxed">{item}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default OurVisionSection;
