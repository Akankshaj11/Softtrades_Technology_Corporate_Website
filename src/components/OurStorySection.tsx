import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { translations } from "@/i18n/translations";

const OurStorySection = () => {
  const { ref, isVisible } = useScrollAnimation();
  const t = translations.ourStory;

  return (
    <section id="our-story" className="py-16 px-4 bg-transparent">
      <div ref={ref} className="max-w-7xl mx-auto">
        <div className="grid gap-12 md:grid-cols-2 items-start">
          {/* Left: Image (first on desktop, second on mobile) */}
          <div
            className={`overflow-hidden rounded-lg border border-[#1e293b]/50 opacity-0 order-2 md:order-1 max-w-[calc(100%-40px)] ${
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

          {/* Right: Text Content (second on desktop, first on mobile) */}
          <div className="space-y-6 order-1 md:order-2">
            <span
              className={`inline-block text-sm font-semibold text-primary uppercase tracking-wider opacity-0 ${
                isVisible ? "animate-fade-up" : ""
              }`}
            >
              {t.badge.en}
            </span>

            <h2
              className={`text-2xl md:text-3xl font-extrabold leading-tight text-white opacity-0 ${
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
                <p key={i} className="text-slate-400 text-lg leading-relaxed">
                  {para}
                </p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OurStorySection;
