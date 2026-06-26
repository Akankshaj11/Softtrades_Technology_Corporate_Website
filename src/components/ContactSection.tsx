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
    <section id="contact" className="py-28 px-4">
      <div ref={ref} className="max-w-5xl mx-auto grid lg:grid-cols-2 gap-16 items-start">
        {/* Left info */}
        <div>
          <span
            className={`inline-block text-sm font-semibold text-accent uppercase tracking-wider mb-3 opacity-0 ${
              isVisible ? "animate-fade-up" : ""
            }`}
          >
            Contact
          </span>
          <h2
            className={`text-3xl md:text-5xl font-bold mb-5 opacity-0 ${
              isVisible ? "animate-fade-up" : ""
            }`}
            style={{ animationDelay: "0.05s" }}
          >
            Get in <span className="gradient-text">touch</span>
          </h2>
          <p
            className={`text-muted-foreground mb-10 text-lg leading-relaxed opacity-0 ${
              isVisible ? "animate-fade-up" : ""
            }`}
            style={{ animationDelay: "0.1s" }}
          >
            Share your product goals, timeline, or support requirement and our team will respond with a clear next step.
          </p>

          <div
            className={`space-y-5 opacity-0 ${isVisible ? "animate-fade-up" : ""}`}
            style={{ animationDelay: "0.15s" }}
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-secondary flex items-center justify-center">
                <Mail className="w-5 h-5 text-accent" />
              </div>
              <div>
                <div className="text-sm text-muted-foreground">Email us at</div>
                <a href="mailto:hello@softtradestech.com" className="font-semibold text-foreground hover:text-accent transition-colors">
                  hello@softtradestech.com
                </a>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-secondary flex items-center justify-center">
                <MessageCircle className="w-5 h-5 text-accent" />
              </div>
              <div>
                <div className="text-sm text-muted-foreground">Chat with us on</div>
                <a href="https://wa.me/918788883025" className="font-semibold text-foreground hover:text-accent transition-colors">WhatsApp</a>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-secondary flex items-center justify-center">
                <PhoneCall className="w-5 h-5 text-accent" />
              </div>
              <div>
                <div className="text-sm text-muted-foreground">Call us</div>
                <a href="tel:+918788883025" className="font-semibold text-foreground hover:text-accent transition-colors">+91 87888 83025</a>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-secondary flex items-center justify-center">
                <MapPinned className="w-5 h-5 text-accent" />
              </div>
              <div>
                <div className="text-sm text-muted-foreground">Location</div>
                <span className="font-semibold text-foreground">Pune, Maharashtra, India</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right form */}
        <form
          onSubmit={handleSubmit}
          className={`bg-card rounded-3xl p-8 card-shadow border border-border/50 space-y-5 opacity-0 ${
            isVisible ? "animate-fade-up" : ""
          }`}
          style={{ animationDelay: "0.2s" }}
        >
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            required
            className="w-full px-5 py-3.5 rounded-xl bg-secondary/60 border border-border focus:outline-none focus:ring-2 focus:ring-accent/30 transition-all text-sm text-foreground placeholder:text-foreground/60"
          />
          <input
            type="email"
            name="email"
            placeholder="Work Email"
            required
            className="w-full px-5 py-3.5 rounded-xl bg-secondary/60 border border-border focus:outline-none focus:ring-2 focus:ring-accent/30 transition-all text-sm text-foreground placeholder:text-foreground/60"
          />
          <input
            type="text"
            name="company"
            placeholder="Company / Project Name"
            className="w-full px-5 py-3.5 rounded-xl bg-secondary/60 border border-border focus:outline-none focus:ring-2 focus:ring-accent/30 transition-all text-sm text-foreground placeholder:text-foreground/60"
          />
          <textarea
            rows={4}
            name="message"
            required
            placeholder="Briefly describe the challenge, timeline, and what success looks like."
            className="w-full px-5 py-3.5 rounded-xl bg-secondary/60 border border-border focus:outline-none focus:ring-2 focus:ring-accent/30 transition-all resize-none text-sm text-foreground placeholder:text-foreground/60"
          />
          {errorMessage ? <p className="text-sm font-medium text-red-500">{errorMessage}</p> : null}
          <button
            type="submit"
            disabled={isSending}
            className="w-full gradient-primary-bg text-primary-foreground font-semibold py-4 rounded-xl text-base shadow-lg shadow-primary/20 hover:opacity-95 hover:-translate-y-0.5 transition-all duration-200 flex items-center justify-center gap-2"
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
        </form>
      </div>
    </section>
  );
};

export default ContactSection;
