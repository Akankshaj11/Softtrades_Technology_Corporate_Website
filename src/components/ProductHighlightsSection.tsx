import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { useLanguage } from "@/i18n/LanguageContext";
import { translations } from "@/i18n/translations";

const imgs = [
  {
    src: "https://images.unsplash.com/photo-1526628953301-3e589a6a8b74?q=80&w=1106&auto=format&fit=crop",
    alt: "Dashboard reporting screen with live metrics",
  },
  {
    src: "https://images.unsplash.com/photo-1686061594225-3e92c0cd51b0?q=80&w=1171&auto=format&fit=crop",
    alt: "Automation controls dashboard with workflow data and process monitoring",
  },
  {
    src: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1174&auto=format&fit=crop",
    alt: "Testing and validation dashboard showing test runs and result charts",
  },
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
              <div className="soft-frame mx-auto w-[220px] md:w-[200px] lg:w-[240px] rounded-[2rem] overflow-hidden mb-6 hover:scale-105 transition-transform duration-500 bg-background/60 aspect-[4/3]">
                <img
                  src={imgs[i].src}
                  alt={imgs[i].alt}
                  className="h-full w-full object-cover"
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