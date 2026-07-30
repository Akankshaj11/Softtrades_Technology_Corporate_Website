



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
  Cloud,
  Users,
  Terminal,
  BarChart3,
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
  Cloud,
  Users,
  Terminal,
  BarChart3,
];

const FeaturesSection = () => {
  const { ref, isVisible } = useScrollAnimation();
  const t = translations.features;
  const items = t.items.en;

  return (
    <section id="offerings" className="py-28 px-4 bg-transparent">
      <div ref={ref} className="max-w-7xl mx-auto">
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
            className={`text-3xl md:text-4xl font-black tracking-tight text-white mb-5 opacity-0 ${
              isVisible ? "animate-fade-up" : ""
            }`}
            style={{ animationDelay: "0.05s" }}
          >
            {t.headline1.en} {t.headlineHighlight.en}
          </h2>

          {t.subtitle.en && (
            <p
              className={`text-slate-400 max-w-2xl mx-auto text-lg opacity-0 ${
                isVisible ? "animate-fade-up" : ""
              }`}
              style={{ animationDelay: "0.1s" }}
            >
              {t.subtitle.en}
            </p>
          )}
        </div>

        {/* Full Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-12">
          {items.map((f, i) => {
            const Icon = icons[i % icons.length]; // fallback safety

            return (
              <div
                key={i}
                className={`group bg-[#0a152e] rounded-lg p-6 border border-slate-800 hover:border-primary/20 hover:bg-[#14264e] transition-all duration-500 hover:-translate-y-1 opacity-0 ${
                  isVisible ? "animate-fade-up" : ""
                }`}
                style={{ animationDelay: `${0.12 + i * 0.06}s` }}
              >
                {/* Icon & Title Row */}
                <div className="flex items-center gap-4 mb-5">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center group-hover:scale-110 transition-transform duration-300 flex-shrink-0">
                    <Icon className="w-5 h-5 text-primary" />
                  </div>
                  <h3 className="text-sm font-bold text-white leading-snug">
                    {f.title}
                  </h3>
                </div>

                {/* Description */}
                <p className="text-slate-400 text-sm leading-relaxed">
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
