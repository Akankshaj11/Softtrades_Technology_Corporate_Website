import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { useState } from "react";
import { Send, Mail, MessageCircle } from "lucide-react";

const ContactSection = () => {
  const { ref, isVisible } = useScrollAnimation();
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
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
            Ready to automate your messaging? We'd love to hear from you.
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
                <a href="mailto:autosmsapk@gmail.com" className="font-semibold text-foreground hover:text-accent transition-colors">
                  autosmsapk@gmail.com
                </a>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-secondary flex items-center justify-center">
                <MessageCircle className="w-5 h-5 text-accent" />
              </div>
              <div>
                <div className="text-sm text-muted-foreground">Chat with us on</div>
                <span className="font-semibold text-foreground">WhatsApp</span>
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
            placeholder="Your Name"
            required
            className="w-full px-5 py-3.5 rounded-xl bg-secondary/50 border border-border focus:outline-none focus:ring-2 focus:ring-accent/30 transition-all text-sm"
          />
          <input
            type="email"
            placeholder="Your Email"
            required
            className="w-full px-5 py-3.5 rounded-xl bg-secondary/50 border border-border focus:outline-none focus:ring-2 focus:ring-accent/30 transition-all text-sm"
          />
          <input
            type="text"
            placeholder="WhatsApp Number (optional)"
            className="w-full px-5 py-3.5 rounded-xl bg-secondary/50 border border-border focus:outline-none focus:ring-2 focus:ring-accent/30 transition-all text-sm"
          />
          <textarea
            rows={4}
            placeholder="Your message..."
            className="w-full px-5 py-3.5 rounded-xl bg-secondary/50 border border-border focus:outline-none focus:ring-2 focus:ring-accent/30 transition-all resize-none text-sm"
          />
          <button
            type="submit"
            className="w-full gradient-bg text-primary-foreground font-semibold py-4 rounded-xl text-base hover:opacity-90 transition-all duration-200 flex items-center justify-center gap-2"
          >
            {submitted ? (
              "Thank you! ✓"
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
