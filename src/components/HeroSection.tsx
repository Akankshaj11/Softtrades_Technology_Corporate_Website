import { ArrowRight, Sparkles } from "lucide-react";
import { translations } from "@/i18n/translations";

const HeroSection = () => {
  const t = translations.hero;

  return (
    <header id="home" className="relative overflow-hidden gradient-bg min-h-screen flex items-center px-4 pt-20">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-32 -right-32 w-[600px] h-[600px] bg-primary/10 rounded-full blur-[120px] animate-blob" />
        <div className="absolute -bottom-40 -left-32 w-[500px] h-[500px] bg-accent/8 rounded-full blur-[100px] animate-blob" style={{ animationDelay: "3s" }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-primary/5 rounded-full blur-[80px] animate-float" />
      </div>

      <div className="absolute inset-0 animate-shimmer pointer-events-none" />

      <div className="relative z-10 max-w-6xl mx-auto w-full">
        <div>
          <div className="inline-flex items-center gap-2 bg-primary/15 backdrop-blur-sm rounded-full px-4 py-2 mb-8 animate-fade-in border border-primary/20">
            <Sparkles className="w-4 h-4 text-primary" />
            <span className="text-primary-foreground/80 text-sm font-medium">{t.badge.en}</span>
          </div>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-primary-foreground mb-6 leading-[1.08] animate-fade-up tracking-tight">
            {t.headline1.en}
            <span className="block gradient-text" style={{ backgroundImage: "linear-gradient(135deg, hsl(250, 85%, 70%), hsl(170, 80%, 55%))" }}>
              {t.headline2.en}
            </span>
          </h1>

          <p className="text-lg text-primary-foreground/60 mb-10 max-w-lg leading-relaxed opacity-0 animate-fade-up" style={{ animationDelay: "0.15s" }}>
            {t.description.en}
          </p>

          <div className="flex flex-col sm:flex-row gap-4 opacity-0 animate-fade-up" style={{ animationDelay: "0.3s" }}>
            <a href="#offerings">
              <button className="gradient-primary-bg text-primary-foreground font-bold px-8 py-4 rounded-full text-base hover:scale-[1.03] transition-transform duration-300 shadow-lg flex items-center gap-2">
                {t.cta1.en}
                <ArrowRight className="w-5 h-5" />
              </button>
            </a>
          </div>

          <div className="mt-14 flex flex-wrap gap-8 opacity-0 animate-fade-up" style={{ animationDelay: "0.45s" }}>
            {[
              { value: "120+", label: t.users.en },
              { value: "70+", label: t.smsSent.en },
              { value: "4.9★", label: t.rated.en },
            ].map((s) => (
              <div key={s.label}>
                <div className="text-2xl font-extrabold text-primary-foreground">{s.value}</div>
                <div className="text-primary-foreground/40 text-sm mt-0.5">{s.label}</div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </header>
  );
};

export default HeroSection;
