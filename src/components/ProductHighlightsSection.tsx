


import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { useLanguage } from "@/i18n/LanguageContext";
import { translations } from "@/i18n/translations";

const imgs = [
  "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=900&q=80",
  "https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?w=900&q=80",
  "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=900&q=80",
];

const ProductHighlightsSection = () => {
  const { ref, isVisible } = useScrollAnimation();
  const { lang } = useLanguage();
  const t = translations.productHighlights;
  const screens = t.screens[lang];

  return (
    <section className="py-28 px-4 gradient-bg relative overflow-hidden">
      {/* Background Blur Effects */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-primary/10 rounded-full blur-[100px]" />
        <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-accent/8 rounded-full blur-[80px]" />
      </div>

      <div ref={ref} className="relative z-10 max-w-6xl mx-auto">
        {/* Heading Section */}
        <div className="text-center mb-16">
          <span
            className={`inline-block text-sm font-semibold uppercase tracking-wider mb-3 opacity-0 ${
              isVisible ? "animate-fade-up" : ""
            }`}
            style={{ color: "hsl(250, 85%, 70%)" }}
          >
            {t.badge[lang]}
          </span>

          <h2
            className={`text-3xl md:text-5xl font-extrabold text-foreground mb-5 opacity-0 ${
              isVisible ? "animate-fade-up" : ""
            }`}
            style={{ animationDelay: "0.05s" }}
          >
            {t.headline1[lang]}{" "}
            <span
              style={{
                backgroundImage:
                  "linear-gradient(135deg, hsl(250, 85%, 70%), hsl(170, 80%, 55%))",
              }}
              className="bg-clip-text text-transparent"
            >
              {t.headlineHighlight[lang]}
            </span>{" "}
            {t.headline2[lang]}
          </h2>

          <p
            className={`text-muted-foreground max-w-2xl mx-auto text-lg opacity-0 ${
              isVisible ? "animate-fade-up" : ""
            }`}
            style={{ animationDelay: "0.1s" }}
          >
            {t.subtitle[lang]}
          </p>
        </div>

        {/* Screens Section */}
        <div className="grid md:grid-cols-3 gap-8">
          {screens.map((s, i) => (
            <div
              key={i}
              className={`text-center opacity-0 ${
                isVisible ? "animate-fade-up" : ""
              }`}
              style={{ animationDelay: `${0.15 + i * 0.12}s` }}
            >
              {/* Image */}
              <div className="mx-auto w-[220px] md:w-[200px] lg:w-[240px] rounded-[2rem] overflow-hidden shadow-2xl border-[5px] border-border mb-6 hover:scale-105 transition-transform duration-500">
                <img
                  src={imgs[i]}
                  alt={s.title}
                  className="w-full h-auto"
                />
              </div>

              {/* Title */}
              <h3 className="text-base font-bold text-foreground mb-2">
                {s.title}
              </h3>

              {/* Description */}
              <p className="text-muted-foreground text-sm leading-relaxed max-w-[260px] mx-auto">
                {s.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductHighlightsSection;