import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { Bot } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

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
    aria-label="Chat with our bot"
    className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-primary via-primary/90 to-accent text-accent-foreground shadow-lg shadow-primary/25 transition-transform duration-300 hover:scale-110"
  >
    <Bot className="h-7 w-7" />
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
