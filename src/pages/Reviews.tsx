import { Star } from "lucide-react";
import SiteShell from "@/components/SiteShell";
import { reviews, contactMethods } from "@/content/siteData";

const reviewContactMethods = contactMethods.map((method) =>
  method.label === "Email"
    ? { ...method, value: "hello@softtradestech.com", href: "mailto:hello@softtradestech.com" }
    : method,
);

const Reviews = () => {
  return (
    <SiteShell animatePage={false}>
      <div className="bg-gradient-to-b from-[#0a152e] to-[#020813] min-h-screen text-slate-200">
        {/* Custom Hero for Reviews Page */}
        <section className="px-4 pt-24 pb-12 mt-12 bg-transparent">
          <div className="mx-auto max-w-7xl">
            <div className="text-center space-y-6">
              <div>
                <p className="text-sm font-bold uppercase tracking-[0.22em] text-primary mb-2">Social Proof</p>
                <h1 className="text-3xl md:text-4xl font-black tracking-tight text-white">Client Testimonials & Ratings</h1>
              </div>
              <p className="text-lg text-slate-350 leading-relaxed max-w-2xl mx-auto">These sample testimonials show the tone we aim for: steady communication, clear milestones, and outputs that feel polished and dependable.</p>
              <div className="flex flex-wrap justify-center gap-8 pt-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary">4.9/5</div>
                  <div className="text-sm text-slate-400">average rating</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary">100%</div>
                  <div className="text-sm text-slate-400">follow-up rate</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary">3+</div>
                  <div className="text-sm text-slate-400">featured reviews</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="px-4 pb-24">
          <div className="mx-auto max-w-7xl">
            <div className="grid gap-6 lg:grid-cols-3">
              {reviews.map((review) => (
                <article key={review.name} className="flex h-full flex-col rounded-lg border border-slate-800 bg-[#0a152e] p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:bg-[#14264e] hover:border-primary/30">
                  <div className="mb-3 flex items-center gap-1 text-amber-400">
                    {Array.from({ length: review.rating }).map((_, index) => (
                      <Star key={index} className="h-4 w-4 fill-current" />
                    ))}
                  </div>
                  <p className="min-h-[4.75rem] flex-1 text-sm leading-6 text-slate-300">“{review.quote}”</p>
                  <div className="mt-4 border-t border-slate-800 pt-3">
                    <h3 className="text-base font-bold text-white">{review.name}</h3>
                    <p className="text-sm text-primary">{review.company}</p>
                  </div>
                </article>
              ))}
            </div>

            <div className="mt-10 grid gap-6 rounded-lg border border-slate-800 bg-slate-900/30 p-6 lg:grid-cols-4">
              {reviewContactMethods.map((method) => (
                <a key={method.label} href={method.href} className="rounded-lg border border-slate-800 bg-[#0a152e] p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:bg-[#14264e] hover:border-primary/30">
                  <div className="text-sm font-bold uppercase tracking-[0.2em] text-primary">{method.label}</div>
                  <div className="mt-2 text-base font-semibold text-white">{method.value}</div>
                </a>
              ))}
            </div>
          </div>
        </section>
      </div>
    </SiteShell>
  );
};

export default Reviews;
