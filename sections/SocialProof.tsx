import { Quote, Star } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { SectionHeader } from "@/components/SectionHeader";
import { StatsCounter } from "@/components/StatsCounter";

const testimonials = [
  {
    quote: "For the first time, our marketing actually feels structured.",
    name: "Aarav Mehta",
    role: "Founder, Home Interiors Studio"
  },
  {
    quote: "We stopped guessing what to post and started getting serious WhatsApp inquiries every week.",
    name: "Nisha Patel",
    role: "Owner, Skin & Laser Clinic"
  },
  {
    quote: "The biggest change was clarity. We finally knew what our ads, page, and follow-up were supposed to do.",
    name: "Rohan Shah",
    role: "Director, Training Institute"
  }
];

const logos = ["UrbanNest", "Skinora", "EduLift", "ClinicPro", "VedaHomes"];

export function SocialProof() {
  return (
    <section id="proof" className="section-pad subtle-grid">
      <div className="container-shell">
        <SectionHeader
          eyebrow="Social Proof"
          title="Built for business owners who want clarity, not marketing theatre."
          description="Real growth starts when campaigns, content, pages, and follow-up stop working in isolation."
        />
        <Reveal>
          <div className="mb-10 grid gap-4 rounded-[8px] border border-slate-200 bg-white p-5 shadow-[0_18px_48px_rgba(15,23,42,0.06)] sm:grid-cols-4">
            <StatsCounter value={120} suffix="%" label="Increase in qualified inquiries for a local service brand" />
            <StatsCounter value={37} suffix="%" label="Lower cost per lead after campaign restructuring" />
            <StatsCounter value={4} suffix="wk" label="Time to identify the strongest campaign angle" />
            <StatsCounter value={68} suffix="%" label="More landing page actions after CTA improvements" />
          </div>
        </Reveal>
        <div className="grid gap-4 lg:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <Reveal key={testimonial.name} delay={index * 0.07}>
              <figure className="premium-card h-full rounded-[8px] p-6">
                <Quote aria-hidden="true" className="h-7 w-7 text-blue-700" />
                <div className="mt-5 flex gap-1 text-amber-500" aria-label="Five star rating">
                  {Array.from({ length: 5 }).map((_, star) => (
                    <Star key={star} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <blockquote className="mt-5 text-lg font-semibold leading-8 text-slate-950">
                  &quot;{testimonial.quote}&quot;
                </blockquote>
                <figcaption className="mt-6 border-t border-slate-200 pt-5">
                  <p className="font-bold text-slate-950">{testimonial.name}</p>
                  <p className="mt-1 text-sm text-slate-500">{testimonial.role}</p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-12">
          <div className="flex flex-col gap-5 rounded-[8px] border border-slate-200 bg-white p-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-slate-500">
              Trusted by growth-minded businesses
            </p>
            <div className="grid flex-1 grid-cols-2 gap-3 sm:grid-cols-5">
              {logos.map((logo) => (
                <div
                  key={logo}
                  className="rounded-[8px] border border-slate-200 bg-slate-50 px-4 py-3 text-center font-[var(--font-manrope)] text-sm font-bold text-slate-500"
                >
                  {logo}
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
