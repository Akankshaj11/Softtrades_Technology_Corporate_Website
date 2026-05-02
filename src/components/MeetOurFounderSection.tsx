





import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { translations } from "@/i18n/translations";

const MeetOurFounderSection = () => {
  const { ref, isVisible } = useScrollAnimation();
  const t = translations.meetOurFounder;

  return (
    <section id="meet-founder" className="py-8 px-4 bg-muted/40">
      <div ref={ref} className="max-w-7xl mx-auto">
        <div className="space-y-12">
          
          {/* Top Section */}
          <div className="grid gap-8 md:grid-cols-[auto_1fr] items-start">
            
            {/* Image */}
            <div
              className={`mx-auto w-full max-w-[300px] overflow-hidden rounded-3xl border border-border/60 bg-card shadow-sm opacity-0 md:mx-0 md:-mt-4 ${
                isVisible ? "animate-fade-up" : ""
              }`}
              style={{ animationDelay: "0.12s" }}
            >
              <img
                src="https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=900&q=80"
                alt="Softtrades founder portrait"
                className="aspect-square w-full object-cover md:h-[300px] md:w-[300px]"
              />
            </div>

            {/* Text Content */}
            <div className="md:pl-2">
              <span
                className={`inline-block text-sm font-semibold text-primary uppercase tracking-wider mb-3 opacity-0 ${
                  isVisible ? "animate-fade-up" : ""
                }`}
              >
                {t.badge.en}
              </span>

              <div
                className={`opacity-0 ${
                  isVisible ? "animate-fade-up" : ""
                }`}
                style={{ animationDelay: "0.05s" }}
              >
                <h2 className="text-3xl md:text-4xl font-extrabold leading-tight mb-3">
                  {t.name.en}
                </h2>

                <p className="text-lg font-semibold text-primary mb-4">
                  {t.title.en}
                </p>

                <p className="text-muted-foreground text-lg leading-relaxed">
                  {t.name.en} {t.intro.en}
                </p>
              </div>
            </div>
          </div>

          {/* Expertise Section */}
          <div
            className={`opacity-0 ${
              isVisible ? "animate-fade-up" : ""
            }`}
            style={{ animationDelay: "0.1s" }}
          >
            <h3 className="text-2xl font-extrabold mb-8">
              {t.expertiseTitle.en}
            </h3>

            <div className="grid gap-8 sm:grid-cols-2">
              {t.expertise.en.map((item, i) => (
                <div
                  key={i}
                  className="rounded-lg border border-border/60 bg-card/50 p-6 hover:bg-card transition-colors"
                >
                  <h4 className="text-lg font-bold text-foreground mb-2">
                    {item.title}
                  </h4>

                  <p className="text-muted-foreground leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default MeetOurFounderSection;
