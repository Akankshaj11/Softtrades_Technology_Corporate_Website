import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { teamMembers } from "@/content/siteData";

const ProblemSolutionSection = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="teams" className="pt-12 pb-28 px-4 bg-transparent">
      <div ref={ref} className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <span className={`inline-block text-sm font-semibold text-primary uppercase tracking-wider mb-3 opacity-0 ${isVisible ? "animate-fade-up" : ""}`}>
            Teams
          </span>
          <h2 className={`text-2xl md:text-4xl font-extrabold text-white mb-5 opacity-0 ${isVisible ? "animate-fade-up" : ""}`} style={{ animationDelay: "0.05s" }}>
            Built by a specialized leadership team
          </h2>
          
        </div>

        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-4">
          {teamMembers.map((member, index) => (
            <article
              key={member.name}
              className={`overflow-hidden rounded-lg border border-slate-800 bg-[#0a152e] hover:bg-[#14264e] transition-all duration-300 opacity-0 ${isVisible ? "animate-fade-up" : ""}`}
              style={{ animationDelay: `${0.12 + index * 0.08}s` }}
            >
              <div className="p-3">
                <div className="aspect-[3.4/3] overflow-hidden rounded-lg bg-slate-950/50">
                  <img src={member.photo} alt={member.name} className="w-full h-full object-cover animate-image-reveal" />
                </div>
              </div>
              <div className="p-4">
                <p className="text-[11px] uppercase tracking-[0.2em] text-primary font-semibold mb-2">Softtrades Team</p>
                <h3 className="text-base font-bold text-white mb-1">{member.name}</h3>
                <p className="text-xs font-semibold text-primary mb-3">{member.designation}</p>
                <p className="text-sm text-slate-400 leading-6">{member.summary}</p>
              </div>
            </article>
          ))}
        </div>

        <div className={`text-center mt-12 opacity-0 ${isVisible ? "animate-fade-up" : ""}`} style={{ animationDelay: "0.35s" }}>
          <Link to="/offerings" className="inline-flex items-center gap-2 text-primary font-semibold hover:gap-3 transition-all">
            Explore our offerings <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ProblemSolutionSection;
