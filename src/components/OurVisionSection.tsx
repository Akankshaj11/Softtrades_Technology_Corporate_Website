import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { Check } from "lucide-react";
import { translations } from "@/i18n/translations";

const OurVisionSection = () => {
  const { ref, isVisible } = useScrollAnimation();
  const t = translations.ourVision;

  return (
    <section id="our-vision" className="py-28 px-4">
      <div ref={ref} className="max-w-5xl mx-auto">
        <div className="mb-12">
          <span
            className={`inline-block text-sm font-semibold text-primary uppercase tracking-wider mb-3 opacity-0 ${
              isVisible ? "animate-fade-up" : ""
            }`}
          >
            {t.badge.en}
          </span>
          <h2
            className={`text-3xl md:text-4xl font-extrabold leading-tight mb-6 opacity-0 ${
              isVisible ? "animate-fade-up" : ""
            }`}
            style={{ animationDelay: "0.05s" }}
          >
            {t.headline.en}
          </h2>
          <p
            className={`text-lg text-muted-foreground mb-8 opacity-0 ${
              isVisible ? "animate-fade-up" : ""
            }`}
            style={{ animationDelay: "0.1s" }}
          >
            {t.subtitle.en}
          </p>
        </div>

        <div
          className={`space-y-4 opacity-0 ${isVisible ? "animate-fade-up" : ""}`}
          style={{ animationDelay: "0.15s" }}
        >
          {t.items.en.map((item, i) => (
            <div
              key={i}
              className="flex items-start gap-4 p-4 rounded-lg border border-border/60 bg-card/50 hover:bg-card transition-colors"
            >
              <Check className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
              <p className="text-muted-foreground">{item}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default OurVisionSection;
