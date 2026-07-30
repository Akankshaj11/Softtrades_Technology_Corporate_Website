import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { ArrowRight, Zap } from "lucide-react";
import { Link } from "react-router-dom";
import { translations } from "@/i18n/translations";

const CTASection = () => {
  const { ref, isVisible } = useScrollAnimation();
  const t = translations.cta;

  return (
    <section className="py-24 px-4 bg-transparent">
      <div ref={ref} className="max-w-7xl mx-auto">
        <div
          className={`bg-[#0a152e] border border-slate-800 rounded-3xl p-12 md:p-16 text-center relative overflow-hidden shadow-2xl opacity-0 ${isVisible ? "animate-scale-in" : ""}`}
        >
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute -top-20 -right-20 w-[300px] h-[300px] bg-primary/5 rounded-full blur-[60px]" />
            <div className="absolute -bottom-20 -left-20 w-[200px] h-[200px] bg-primary/5 rounded-full blur-[40px]" />
          </div>

          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/20 rounded-full px-4 py-2 mb-6">
              <Zap className="w-4 h-4 text-primary" />
              <span className="text-primary text-sm font-medium">{t.badge.en}</span>
            </div>

            <h2 className="text-2xl md:text-4xl font-black text-white mb-5 leading-tight">
              {t.headline1.en}<br />
              {t.headline2.en}
            </h2>

            <p className="text-slate-400 text-lg mb-10 max-w-xl mx-auto">
              {t.subtitle.en}
            </p>

            <div className="flex justify-center">
              <Link to="/careers" className="bg-primary text-white font-bold px-10 py-4 rounded-full text-lg hover:bg-primary/90 hover:scale-[1.03] transition-all duration-300 shadow-lg flex items-center gap-2 mx-auto">
                  {t.button.en}
                  <ArrowRight className="w-5 h-5" />
              </Link>
            </div>

            <p className="text-slate-500 text-sm mt-6">
              {t.trust.en}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
