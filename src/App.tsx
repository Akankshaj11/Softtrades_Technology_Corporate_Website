import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useEffect } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { LanguageProvider } from "@/i18n/LanguageContext";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { softtradesLogo } from "@/lib/branding";
import Index from "./pages/Index.tsx";
import Teams from "./pages/Teams.tsx";
import About from "./pages/About.tsx";
import Offerings from "./pages/Offerings.tsx";
import Projects from "./pages/Projects.tsx";
import Careers from "./pages/Careers.tsx";
import AddJob from "./pages/AddJob.tsx";
import Reviews from "./pages/Reviews.tsx";
import Contact from "./pages/Contact.tsx";
import NotFound from "./pages/NotFound.tsx";

const queryClient = new QueryClient();

const setHeadAsset = (selector: string, attribute: "href" | "content", value: string) => {
  const element = document.querySelector(selector) as HTMLLinkElement | HTMLMetaElement | null;

  if (element) {
    element.setAttribute(attribute, value);
    return;
  }

  if (attribute === "href") {
    const link = document.createElement("link");
    const relMatch = selector.match(/rel="([^"]+)"/);
    const typeMatch = selector.match(/type="([^"]+)"/);

    if (relMatch) {
      link.rel = relMatch[1];
    }

    if (typeMatch) {
      link.type = typeMatch[1];
    }

    link.href = value;
    document.head.appendChild(link);
    return;
  }

  const meta = document.createElement("meta");
  const attrMatch = selector.match(/(property|name)="([^"]+)"/);

  if (attrMatch) {
    meta.setAttribute(attrMatch[1], attrMatch[2]);
  }

  meta.content = value;
  document.head.appendChild(meta);
};

const BrandAssets = () => {
  useEffect(() => {
    setHeadAsset('link[rel="icon"]', "href", "/favicon.ico");
    setHeadAsset('link[rel="apple-touch-icon"]', "href", "/favicon.ico");
    const manifest = {
      name: "Softtrades Technology",
      short_name: "Softtrades",
      start_url: "/",
      display: "standalone",
      background_color: "#0f0d1a",
      theme_color: "#7c4dff",
      icons: [
        {
          src: "/favicon.ico",
          sizes: "any",
          type: "image/x-icon",
          purpose: "any maskable",
        },
      ],
    };
    const manifestUrl = URL.createObjectURL(
      new Blob([JSON.stringify(manifest)], { type: "application/manifest+json" }),
    );

    setHeadAsset('link[rel="manifest"]', "href", manifestUrl);
    setHeadAsset('meta[property="og:image"]', "content", softtradesLogo);
    setHeadAsset('meta[name="twitter:image"]', "content", softtradesLogo);

    return () => URL.revokeObjectURL(manifestUrl);
  }, []);

  return null;
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <LanguageProvider>
      <BrandAssets />
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/teams" element={<Teams />} />
            <Route path="/about" element={<About />} />
            <Route path="/careers" element={<Careers />} />
            <Route path="/admin/add-job" element={<AddJob />} />
            <Route path="/offerings" element={<Offerings />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/reviews" element={<Reviews />} />
            <Route path="/contact" element={<Contact />} />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </LanguageProvider>
  </QueryClientProvider>
);

export default App;
