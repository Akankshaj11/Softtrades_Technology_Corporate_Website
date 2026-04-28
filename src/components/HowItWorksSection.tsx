import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { Download, Settings, PhoneCall, Rocket } from "lucide-react";
import { translations } from "@/i18n/translations";

const stepIcons = [Download, Settings, PhoneCall, Rocket];
const stepNums = ["01", "02", "03", "04"];

const HowItWorksSection = () => {
  const { ref, isVisible } = useScrollAnimation();
  const t = translations.howItWorks;
  const steps = t.steps.en;

  return (
    <section id="about-us" className="py-28 px-4 bg-muted/40">
      <div ref={ref} className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <span className={`inline-block text-sm font-semibold text-primary uppercase tracking-wider mb-3 opacity-0 ${isVisible ? "animate-fade-up" : ""}`}>
            {t.badge.en}
          </span>
          <h2 className={`text-3xl md:text-5xl font-extrabold mb-5 opacity-0 ${isVisible ? "animate-fade-up" : ""}`} style={{ animationDelay: "0.05s" }}>
            {t.headline1.en}<span className="gradient-text">{t.headlineHighlight.en}</span>
          </h2>
          <p className={`text-muted-foreground max-w-xl mx-auto text-lg opacity-0 ${isVisible ? "animate-fade-up" : ""}`} style={{ animationDelay: "0.1s" }}>
            {t.subtitle.en}
          </p>
        </div>

        <div className="flex justify-between items-center gap-8">
          {steps.map((s, i) => {
            const Icon = stepIcons[i];
            return (
              <div
                key={i}
                className={`relative flex flex-col items-center text-center opacity-0 ${isVisible ? "animate-fade-up" : ""}`}
                style={{ animationDelay: `${0.15 + i * 0.1}s` }}
              >
                {/* Number badge */}
                <div className="relative mb-4">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary text-primary-foreground font-bold text-lg">
                    {stepNums[i]}
                  </div>
                  <div className="absolute -top-2 -right-2 bg-primary text-primary-foreground text-xs font-bold px-2 py-1 rounded-full">
                    {stepNums[i]}
                  </div>
                </div>

                {/* Icon */}
                <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                  <Icon className="w-6 h-6 text-primary" />
                </div>

                {/* Title */}
                <h3 className="text-lg font-bold text-foreground mb-2">{s.title}</h3>

                {/* Description */}
                <p className="text-muted-foreground text-sm leading-relaxed">{s.description}</p>

                {/* Dotted line connector */}
                {i < steps.length - 1 && (
                  <div className="absolute top-8 left-1/2 w-full h-0.5 border-t border-dashed border-border/50 -z-10"></div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;
