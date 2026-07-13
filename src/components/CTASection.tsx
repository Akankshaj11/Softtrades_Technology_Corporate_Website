import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { ArrowRight, Zap } from "lucide-react";
import { Link } from "react-router-dom";
import { translations } from "@/i18n/translations";

const CTASection = () => {
  const { ref, isVisible } = useScrollAnimation();
  const t = translations.cta;

  return (
    <section className="py-28 px-4 bg-gradient-to-b from-blue-50 to-background">
      <div ref={ref} className="max-w-4xl mx-auto">
        <div
          className={`gradient-primary-bg rounded-3xl p-12 md:p-16 text-center relative overflow-hidden opacity-0 ${isVisible ? "animate-scale-in" : ""}`}
        >
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute -top-20 -right-20 w-[300px] h-[300px] bg-primary-foreground/5 rounded-full blur-[60px]" />
            <div className="absolute -bottom-20 -left-20 w-[200px] h-[200px] bg-primary-foreground/5 rounded-full blur-[40px]" />
          </div>

          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 bg-primary-foreground/10 rounded-full px-4 py-2 mb-6">
              <Zap className="w-4 h-4 text-primary-foreground" />
              <span className="text-primary-foreground/80 text-sm font-medium">{t.badge.en}</span>
            </div>

            <h2 className="text-3xl md:text-5xl font-black text-primary-foreground mb-5 leading-tight">
              {t.headline1.en}<br />
              {t.headline2.en}
            </h2>

            <p className="text-primary-foreground/60 text-lg mb-10 max-w-xl mx-auto">
              {t.subtitle.en}
            </p>

            <div className="flex justify-center">
              <Link to="/careers" className="bg-primary-foreground text-primary font-bold px-10 py-4 rounded-full text-lg hover:scale-[1.03] transition-transform duration-300 shadow-lg flex items-center gap-2 mx-auto">
                  {t.button.en}
                  <ArrowRight className="w-5 h-5" />
              </Link>
            </div>

            <p className="text-primary-foreground/40 text-sm mt-6">
              {t.trust.en}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
