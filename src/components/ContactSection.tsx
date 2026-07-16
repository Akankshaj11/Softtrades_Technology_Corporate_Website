import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { useEffect, useState } from "react";
import { Send, Mail, MessageCircle, PhoneCall, MapPinned } from "lucide-react";
import emailjs from "@emailjs/browser";

const ContactSection = () => {
  const { ref, isVisible } = useScrollAnimation();
  const [submitted, setSubmitted] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;
    if (publicKey) {
      try {
        emailjs.init(publicKey);
      } catch (e) {
        // ignore init errors; we'll still try send with explicit key
      }
    }
  }, []);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    setErrorMessage("");
    setIsSending(true);

    const formData = new FormData(form);
    const payload = Object.fromEntries(formData.entries()) as Record<string, string>;

    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;
    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;

    if (!publicKey || !serviceId || !templateId) {
      setErrorMessage("EmailJS is not configured. Please check your environment variables.");
      setIsSending(false);
      return;
    }

    try {
      const templateParams = {
        // Keep canonical keys and add common EmailJS aliases used by templates.
        name: payload.name,
        email: payload.email,
        company: payload.company || "",
        message: payload.message,
        from_name: payload.name,
        from_email: payload.email,
        user_name: payload.name,
        user_email: payload.email,
        reply_to: payload.email,
      };

      await emailjs.send(serviceId, templateId, templateParams, publicKey);

      setSubmitted(true);
      form.reset();
      setTimeout(() => setSubmitted(false), 3000);
    } catch (sendError) {
      setErrorMessage(sendError instanceof Error ? sendError.message : "Unable to send your message right now.");
    } finally {
      setIsSending(false);
    }
  };

  return (
    <section id="contact" className="py-24 px-4 bg-transparent relative overflow-hidden">
      {/* Soft Background Glowing Orb */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] bg-primary/5 rounded-full blur-[80px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-[300px] h-[300px] bg-blue-500/5 rounded-full blur-[90px] pointer-events-none" />

      <div ref={ref} className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-12 lg:gap-16 items-stretch relative z-10">
        
        {/* Left info column */}
        <div className="lg:col-span-5 flex flex-col justify-between h-full space-y-8 lg:space-y-0">
          <div className="space-y-6">
            <span
              className={`inline-block text-xs font-bold uppercase tracking-[0.25em] text-primary bg-primary/10 border border-primary/20 rounded-full px-3 py-1.5 mb-3 opacity-0 ${
                isVisible ? "animate-fade-up" : ""
              }`}
            >
              Get In Touch
            </span>
            <h2
              className={`text-3xl md:text-5xl font-black text-white tracking-tight mb-4 opacity-0 ${
                isVisible ? "animate-fade-up" : ""
              }`}
              style={{ animationDelay: "0.05s" }}
            >
              Let's build <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-cyan-400">something great.</span>
            </h2>
            
          </div>

          {/* Contact Details Grid */}
          <div
            className={`space-y-4 opacity-0 ${isVisible ? "animate-fade-up" : ""}`}
            style={{ animationDelay: "0.15s" }}
          >
            <div className="group rounded-2xl bg-[#0a152e]/50 border border-slate-800 p-4 flex items-center gap-4 transition-all duration-300 hover:border-primary/30 hover:bg-[#14264e]/30 hover:-translate-y-0.5 hover:shadow-lg">
              <div className="w-12 h-12 rounded-xl bg-slate-950/40 border border-slate-800 flex items-center justify-center shadow-inner group-hover:border-primary/20 transition-colors">
                <Mail className="w-5 h-5 text-primary" />
              </div>
              <div>
                <div className="text-xs text-slate-400">Email us directly</div>
                <a href="mailto:hello@softtradestech.com" className="font-semibold text-sm text-slate-200 hover:text-primary transition-colors">
                  hello@softtradestech.com
                </a>
              </div>
            </div>

            <div className="group rounded-2xl bg-[#0a152e]/50 border border-slate-800 p-4 flex items-center gap-4 transition-all duration-300 hover:border-primary/30 hover:bg-[#14264e]/30 hover:-translate-y-0.5 hover:shadow-lg">
              <div className="w-12 h-12 rounded-xl bg-slate-950/40 border border-slate-800 flex items-center justify-center shadow-inner group-hover:border-primary/20 transition-colors">
                <PhoneCall className="w-5 h-5 text-primary" />
              </div>
              <div>
                <div className="text-xs text-slate-400">Call our line</div>
                <a href="tel:+918788883025" className="font-semibold text-sm text-slate-200 hover:text-primary transition-colors">
                  +91 87888 83025
                </a>
              </div>
            </div>

            <div className="group rounded-2xl bg-[#0a152e]/50 border border-slate-800 p-4 flex items-center gap-4 transition-all duration-300 hover:border-primary/30 hover:bg-[#14264e]/30 hover:-translate-y-0.5 hover:shadow-lg">
              <div className="w-12 h-12 rounded-xl bg-slate-950/40 border border-slate-800 flex items-center justify-center shadow-inner group-hover:border-primary/20 transition-colors">
                <MapPinned className="w-5 h-5 text-primary" />
              </div>
              <div>
                <div className="text-xs text-slate-400">Main Office</div>
                <span className="font-semibold text-sm text-slate-200">
                  Pune, Maharashtra, India
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Right form column */}
        <div className="lg:col-span-7 h-full">
          <form
            onSubmit={handleSubmit}
            className={`bg-[#0a152e]/80 border border-slate-800 rounded-3xl p-8 shadow-2xl backdrop-blur-sm h-full flex flex-col justify-between opacity-0 ${
              isVisible ? "animate-fade-up" : ""
            }`}
            style={{ animationDelay: "0.2s" }}
          >
            <div className="space-y-6">
              {/* Structured side-by-side fields */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block ml-1">Your Name</label>
                  <input
                    type="text"
                    name="name"
                    placeholder="Enter name"
                    required
                    className="w-full px-4 py-3.5 rounded-xl bg-slate-950/40 border border-slate-850 focus:outline-none focus:ring-1 focus:ring-primary/30 focus:border-primary/50 transition-all duration-300 text-sm text-slate-200 placeholder:text-slate-550"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block ml-1">Work Email</label>
                  <input
                    type="email"
                    name="email"
                    placeholder="Enter email"
                    required
                    className="w-full px-4 py-3.5 rounded-xl bg-slate-950/40 border border-slate-850 focus:outline-none focus:ring-1 focus:ring-primary/30 focus:border-primary/50 transition-all duration-300 text-sm text-slate-200 placeholder:text-slate-550"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block ml-1">Company / Project Name</label>
                <input
                  type="text"
                  name="company"
                  placeholder="Enter organization or project title"
                  className="w-full px-4 py-3.5 rounded-xl bg-slate-950/40 border border-slate-850 focus:outline-none focus:ring-1 focus:ring-primary/30 focus:border-primary/50 transition-all duration-300 text-sm text-slate-200 placeholder:text-slate-550"
                />
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block ml-1">Your Message</label>
                <textarea
                  rows={4}
                  name="message"
                  required
                  placeholder="Briefly describe the challenge, timeline, and what success looks like."
                  className="w-full px-4 py-3.5 rounded-xl bg-slate-950/40 border border-slate-850 focus:outline-none focus:ring-1 focus:ring-primary/30 focus:border-primary/50 transition-all resize-none duration-300 text-sm text-slate-200 placeholder:text-slate-550"
                />
              </div>
            </div>

            <div className="space-y-4 mt-6">
              {errorMessage ? <p className="text-sm font-medium text-red-500">{errorMessage}</p> : null}
              
              <button
                type="submit"
                disabled={isSending}
                className="w-full bg-gradient-to-r from-primary to-blue-600 hover:from-primary hover:to-blue-500 text-white font-bold py-4 rounded-xl text-base shadow-lg shadow-primary/25 hover:shadow-primary/35 hover:-translate-y-0.5 transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-50 disabled:pointer-events-none"
              >
                {submitted ? (
                  "Thank you! ✓"
                ) : isSending ? (
                  "Sending..."
                ) : (
                  <>
                    Send Message <Send className="w-4 h-4" />
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
