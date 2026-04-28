import { Star } from "lucide-react";
import SiteShell from "@/components/SiteShell";
import { reviews, contactMethods } from "@/content/siteData";

const Reviews = () => {
  return (
    <SiteShell>
      {/* Custom Hero for Reviews Page */}
      <section className="px-4 pt-24 pb-12">
        <div className="mx-auto max-w-7xl">
          <div className="text-center space-y-6">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.22em] text-primary mb-2">Social Proof</p>
              <h1 className="text-4xl md:text-5xl font-black tracking-tight text-foreground">Client Testimonials & Ratings</h1>
            </div>
            <p className="text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto">These sample testimonials show the tone we aim for: steady communication, clear milestones, and outputs that feel polished and dependable.</p>
            <div className="flex flex-wrap justify-center gap-8 pt-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-primary">4.9/5</div>
                <div className="text-sm text-muted-foreground">average rating</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary">100%</div>
                <div className="text-sm text-muted-foreground">follow-up rate</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary">3+</div>
                <div className="text-sm text-muted-foreground">featured reviews</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 pb-24">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-6 lg:grid-cols-3">
            {reviews.map((review) => (
              <article key={review.name} className="rounded-[2rem] border border-border/60 bg-card/90 p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
                <div className="mb-4 flex items-center gap-1 text-amber-400">
                  {Array.from({ length: review.rating }).map((_, index) => (
                    <Star key={index} className="h-5 w-5 fill-current" />
                  ))}
                </div>
                <p className="text-sm leading-7 text-muted-foreground">“{review.quote}”</p>
                <div className="mt-6 border-t border-border/60 pt-4">
                  <h3 className="text-lg font-bold text-foreground">{review.name}</h3>
                  <p className="text-sm text-primary">{review.company}</p>
                  <p className="mt-2 text-xs uppercase tracking-[0.2em] text-muted-foreground">{review.role}</p>
                  <p className="mt-3 text-sm leading-6 text-muted-foreground">{review.contact}</p>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-10 grid gap-6 rounded-[2rem] border border-border/60 bg-muted/30 p-6 lg:grid-cols-4">
            {contactMethods.map((method) => (
              <a key={method.label} href={method.href} className="rounded-2xl border border-border/60 bg-card/90 p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
                <div className="text-sm font-bold uppercase tracking-[0.2em] text-primary">{method.label}</div>
                <div className="mt-2 text-base font-semibold text-foreground">{method.value}</div>
              </a>
            ))}
          </div>
        </div>
      </section>
    </SiteShell>
  );
};

export default Reviews;
