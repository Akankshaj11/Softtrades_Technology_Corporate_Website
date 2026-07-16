import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { translations } from "@/i18n/translations";

const OurStorySection = () => {
  const { ref, isVisible } = useScrollAnimation();
  const t = translations.ourStory;

  return (
    <section id="our-story" className="py-12 px-4 bg-muted/40">
      <div ref={ref} className="max-w-7xl mx-auto">
        <div className="grid gap-12 md:grid-cols-2 items-center">
          {/* Left: Text Content */}
          <div className="space-y-6 order-1">
            <span
              className={`inline-block text-sm font-semibold text-primary uppercase tracking-wider opacity-0 ${
                isVisible ? "animate-fade-up" : ""
              }`}
            >
              {t.badge.en}
            </span>

            <h2
              className={`text-3xl md:text-4xl font-extrabold leading-tight opacity-0 ${
                isVisible ? "animate-fade-up" : ""
              }`}
              style={{ animationDelay: "0.05s" }}
            >
              {t.headline.en}
            </h2>

            <div
              className={`space-y-4 opacity-0 ${isVisible ? "animate-fade-up" : ""}`}
              style={{ animationDelay: "0.1s" }}
            >
              {t.paragraphs.en.map((para, i) => (
                <p key={i} className="text-muted-foreground text-lg leading-relaxed">
                  {para}
                </p>
              ))}
            </div>
          </div>

          {/* Right: Image */}
          <div
            className={`overflow-hidden rounded-2xl opacity-0 order-2 ${
              isVisible ? "animate-fade-up" : ""
            }`}
            style={{ animationDelay: "0.15s" }}
          >
            <img
              src={t.image.en}
              alt="Softtrades Technology journey"
              className="w-full h-full object-cover aspect-square"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default OurStorySection;
