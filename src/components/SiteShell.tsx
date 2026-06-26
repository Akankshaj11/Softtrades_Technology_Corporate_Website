import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { MessageCircle } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ScrollProgressBar from "@/components/ScrollProgressBar";

const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [pathname]);

  return null;
};

const WhatsAppButton = () => (
  <a
    href="https://wa.me/918788883025?text=Hi%20Softtrades%2C%20I%20want%20to%20discuss%20a%20project"
    target="_blank"
    rel="noopener noreferrer"
    aria-label="Chat on WhatsApp"
    title="Chat on WhatsApp"
    className="group fixed bottom-6 right-6 z-50"
  >
    <span className="absolute inset-0 rounded-full bg-primary/30 animate-pulse-ring" />
    <span className="relative flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-[#25D366] to-[#128C7E] text-white shadow-lg shadow-[#25D366]/30 transition-transform duration-300 group-hover:scale-110">
      <MessageCircle className="h-7 w-7" />
    </span>
    <span className="pointer-events-none absolute right-full mr-3 top-1/2 hidden -translate-y-1/2 whitespace-nowrap rounded-lg bg-foreground px-3 py-1.5 text-xs font-semibold text-background opacity-0 shadow-lg transition-opacity group-hover:opacity-100 md:block">
      WhatsApp us
    </span>
  </a>
);

const PageTransition = ({ children, animate = true }: { children: React.ReactNode; animate?: boolean }) => {
  const { pathname } = useLocation();

  if (!animate) {
    return <>{children}</>;
  }

  return (
    <div key={pathname} className="animate-page-enter">
      {children}
    </div>
  );
};

const SiteShell = ({ children, animatePage = true }: { children: React.ReactNode; animatePage?: boolean }) => {
  return (
    <div className="min-h-screen overflow-x-hidden bg-background text-foreground">
      <ScrollProgressBar />
      <ScrollToTop />
      <Navbar />
      <main className="relative">
        <PageTransition animate={animatePage}>{children}</PageTransition>
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default SiteShell;
