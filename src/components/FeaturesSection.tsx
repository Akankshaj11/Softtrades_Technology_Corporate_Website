



import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import {
  MessageSquare,
  PhoneCall,
  Clock,
  FileText,
  Link2,
  Smartphone,
  Zap,
  Shield,
} from "lucide-react";
import { translations } from "@/i18n/translations";

const icons = [
  PhoneCall,
  MessageSquare,
  Clock,
  FileText,
  Link2,
  Smartphone,
  Zap,
  Shield,
];

const FeaturesSection = () => {
  const { ref, isVisible } = useScrollAnimation();
  const t = translations.features;
  const items = t.items.en;

  return (
    <section id="offerings" className="py-28 px-4">
      <div ref={ref} className="max-w-6xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-16">
          <span
            className={`inline-block text-sm font-semibold text-primary uppercase tracking-wider mb-3 opacity-0 ${
              isVisible ? "animate-fade-up" : ""
            }`}
          >
            {t.badge.en}
          </span>

          <h2
            className={`text-3xl md:text-5xl font-extrabold mb-5 opacity-0 ${
              isVisible ? "animate-fade-up" : ""
            }`}
            style={{ animationDelay: "0.05s" }}
          >
            {t.headline1.en}{" "}
            <span className="gradient-text">
              {t.headlineHighlight.en}
            </span>
          </h2>

          <p
            className={`text-muted-foreground max-w-2xl mx-auto text-lg opacity-0 ${
              isVisible ? "animate-fade-up" : ""
            }`}
            style={{ animationDelay: "0.1s" }}
          >
            {t.subtitle.en}
          </p>
        </div>

        {/* Full Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-12">
          {items.map((f, i) => {
            const Icon = icons[i % icons.length]; // fallback safety

            return (
              <div
                key={i}
                className={`group bg-card rounded-2xl p-6 border border-border/50 hover:border-primary/20 card-shadow hover:card-shadow-hover transition-all duration-500 hover:-translate-y-1 opacity-0 ${
                  isVisible ? "animate-fade-up" : ""
                }`}
                style={{ animationDelay: `${0.12 + i * 0.06}s` }}
              >
                {/* Icon */}
                <div className="w-12 h-12 rounded-xl bg-primary/8 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300">
                  <Icon className="w-5 h-5 text-primary" />
                </div>

                {/* Title */}
                <h3 className="text-base font-bold mb-2">
                  {f.title}
                </h3>

                {/* Description */}
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {f.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
