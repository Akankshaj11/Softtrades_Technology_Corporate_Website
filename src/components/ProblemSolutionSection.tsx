import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import atul_nagane_img from "@/assets/atul_nagane.jpeg";
import akanksha_jedhe_img from "@/assets/akanksha_jedhe.png";
import priyanka_bhosale_img from "@/assets/priyanka_bhosale.jpeg";

const teamMembers = [
  {
    name: "Atul Nagane",
    designation: "CEO",
    photo: atul_nagane_img,
    summary: "Leads product vision, client consulting, and long-term solution strategy across finance and enterprise software.",
  },
  {
    name: "Priyanka Bhosale",
    designation: "CFO",
    photo: priyanka_bhosale_img,
    summary: "Leads financial planning, budgeting, and governance to keep delivery sustainable, cash flow healthy, and business decisions aligned with long-term growth.",
  },
  {
    name: "Akanksha Jedhe",
    designation: "Full Stack Developer",
    photo: akanksha_jedhe_img,
    summary: "Drives architecture, delivery systems, and engineering quality across web platforms and custom software builds.",
  },
];

const ProblemSolutionSection = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="teams" className="py-28 px-4 bg-muted/40">
      <div ref={ref} className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <span className={`inline-block text-sm font-semibold text-primary uppercase tracking-wider mb-3 opacity-0 ${isVisible ? "animate-fade-up" : ""}`}>
            Teams
          </span>
          <h2 className={`text-3xl md:text-5xl font-extrabold mb-5 opacity-0 ${isVisible ? "animate-fade-up" : ""}`} style={{ animationDelay: "0.05s" }}>
            Built by a <span className="gradient-text">specialized leadership team</span>
          </h2>
          <p className={`text-muted-foreground max-w-2xl mx-auto text-lg opacity-0 ${isVisible ? "animate-fade-up" : ""}`} style={{ animationDelay: "0.1s" }}>
            Softtrades Technology brings together strategy, engineering, automation, and design leaders to deliver dependable software products from concept to launch.
          </p>
        </div>

        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-4">
          {teamMembers.map((member, index) => (
            <article
              key={member.name}
              className={`bg-card rounded-2xl border border-border/50 card-shadow hover:card-shadow-hover transition-all duration-500 overflow-hidden opacity-0 ${isVisible ? "animate-fade-up" : ""}`}
              style={{ animationDelay: `${0.12 + index * 0.08}s` }}
            >
              <div className="p-3">
                <div className="aspect-[3.4/3] overflow-hidden rounded-xl bg-secondary/50">
                  <img src={member.photo} alt={member.name} className="w-full h-full object-cover" />
                </div>
              </div>
              <div className="p-4">
                <p className="text-[11px] uppercase tracking-[0.2em] text-primary font-semibold mb-2">Softtrades Team</p>
                <h3 className="text-lg font-bold text-foreground mb-1">{member.name}</h3>
                <p className="text-xs font-semibold text-accent mb-3">{member.designation}</p>
                <p className="text-sm text-muted-foreground leading-6">{member.summary}</p>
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
