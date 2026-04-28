import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { Store, Briefcase, Stethoscope, Home, Car, GraduationCap } from "lucide-react";
import { translations } from "@/i18n/translations";

const ucIcons = [Store, Briefcase, Stethoscope, Home, Car, GraduationCap];

const UseCasesSection = () => {
  const { ref, isVisible } = useScrollAnimation();
  const t = translations.useCases;
  const items = t.items.en;

  return (
    <section id="contact-us" className="py-28 px-4">
      <div ref={ref} className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <span className={`inline-block text-sm font-semibold text-primary uppercase tracking-wider mb-3 opacity-0 ${isVisible ? "animate-fade-up" : ""}`}>
            {t.badge.en}
          </span>
          <h2 className={`text-3xl md:text-5xl font-extrabold mb-5 opacity-0 ${isVisible ? "animate-fade-up" : ""}`} style={{ animationDelay: "0.05s" }}>
            {t.headline1.en}<span className="gradient-text">{t.headlineHighlight.en}</span>
          </h2>
          <p className={`text-muted-foreground max-w-2xl mx-auto text-lg opacity-0 ${isVisible ? "animate-fade-up" : ""}`} style={{ animationDelay: "0.1s" }}>
            {t.subtitle.en}
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 items-start mb-12">
          {items.map((uc, i) => {
            const Icon = ucIcons[i];
            return (
              <div
                key={i}
                className={`bg-card rounded-2xl p-7 border border-border/50 hover:border-primary/20 card-shadow hover:card-shadow-hover transition-all duration-500 hover:-translate-y-1 opacity-0 ${isVisible ? "animate-fade-up" : ""}`}
                style={{ animationDelay: `${0.12 + i * 0.07}s` }}
              >
                <div className="w-12 h-12 rounded-xl bg-primary/8 flex items-center justify-center mb-5">
                  <Icon className="w-5 h-5 text-primary" />
                </div>
                <h3 className="text-base font-bold mb-3">{uc.title}</h3>
                <div className="bg-muted rounded-xl p-3 mb-4 border-l-3 border-l-primary/30">
                  <p className="text-sm text-muted-foreground italic">{uc.example}</p>
                </div>
                <p className="text-sm font-semibold text-accent">→ {uc.result}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default UseCasesSection;
