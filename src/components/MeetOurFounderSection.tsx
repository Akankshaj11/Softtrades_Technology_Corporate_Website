





import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { translations } from "@/i18n/translations";
import founderimg from "@/assets/atul_nagane.jpeg";

const MeetOurFounderSection = () => {
  const { ref, isVisible } = useScrollAnimation();
  const t = translations.meetOurFounder;

  return (
    <section id="meet-founder" className="py-16 px-4 bg-transparent">
      <div ref={ref} className="max-w-7xl mx-auto">
        <div className="space-y-12">
          
          {/* Top Section */}
          <div className="grid gap-8 md:grid-cols-[auto_1fr] items-start">
            
            {/* Image */}
            <div
              className={`mx-auto w-full max-w-[300px] overflow-hidden rounded-lg border border-[#1e293b]/50 bg-[#0a152e] shadow-sm opacity-0 md:mx-0 md:-mt-4 ${
                isVisible ? "animate-fade-up" : ""
              }`}
              style={{ animationDelay: "0.12s" }}
            >
              <img
                src={founderimg}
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
                <h2 className="text-2xl md:text-3xl font-extrabold leading-tight text-white mb-3">
                  {t.name.en}
                </h2>

                <p className="text-lg font-semibold text-primary mb-4">
                  {t.title.en}
                </p>

                <p className="text-slate-300 text-lg leading-relaxed">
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
            <h3 className="text-xl font-extrabold text-white mb-8">
              {t.expertiseTitle.en}
            </h3>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {t.expertise.en.map((item, i) => (
                <div
                  key={i}
                  className="rounded-lg border border-slate-800 bg-[#0a152e] p-6 hover:bg-[#14264e] transition-all duration-300"
                >
                  <h4 className="text-base font-bold text-white mb-2">
                    {item.title}
                  </h4>

                  <p className="text-slate-400 leading-relaxed">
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
