import SiteShell from "@/components/SiteShell";
import FeaturesSection from "@/components/FeaturesSection";

const Offerings = () => {
  return (
    <SiteShell animatePage={false}>
      <div className="bg-gradient-to-b from-[#0a152e] to-[#020813] min-h-screen text-slate-200 pt-[36px]">
        <FeaturesSection />
      </div>
    </SiteShell>
  );
};

export default Offerings;
