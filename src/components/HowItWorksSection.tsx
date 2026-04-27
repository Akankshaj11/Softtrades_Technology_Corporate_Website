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

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((s, i) => {
            const Icon = stepIcons[i];
            return (
              <div
                key={i}
                className={`relative bg-card rounded-2xl p-7 border border-border/50 text-center opacity-0 ${isVisible ? "animate-fade-up" : ""}`}
                style={{ animationDelay: `${0.15 + i * 0.1}s` }}
              >
                <div className="text-5xl font-black text-primary/8 absolute top-4 right-5">{stepNums[i]}</div>
                <div className="w-14 h-14 rounded-2xl gradient-primary-bg flex items-center justify-center mx-auto mb-5 shadow-md">
                  <Icon className="w-6 h-6 text-primary-foreground" />
                </div>
                <h3 className="text-base font-bold mb-2">{s.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{s.description}</p>
                {i < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-3 w-6 h-0.5 bg-border" />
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
