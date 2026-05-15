import { BadgeCheck, ChartNoAxesCombined, MessageSquareText, ShieldCheck, Star, Target } from "lucide-react";
import { Button } from "@/components/Button";
import { Reveal } from "@/components/Reveal";
import { site } from "@/lib/constants";

const promises = [
  {
    icon: Target,
    title: "Clear Growth Plan",
    text: "Know exactly what to fix first so your marketing stops feeling random."
  },
  {
    icon: MessageSquareText,
    title: "Better Inquiries",
    text: "Create a simple path from online attention to real conversations."
  },
  {
    icon: ChartNoAxesCombined,
    title: "Track What Matters",
    text: "Focus on leads, cost, follow-up, and sales conversations."
  }
];

const proof = [
  "Meta ads and lead funnel strategy",
  "Conversion-focused landing pages",
  "WhatsApp inquiry flow",
  "Transparent reporting"
];

const testimonials = [
  {
    quote: "For the first time, our marketing actually feels structured.",
    name: "Service Business Owner"
  },
  {
    quote: "We finally understood why people were viewing but not contacting us.",
    name: "Clinic Founder"
  }
];

export function SimpleTrust() {
  return (
    <section id="trust" className="section-pad bg-white">
      <div className="container-shell">
        <Reveal className="mx-auto mb-12 max-w-3xl text-center">
          <p className="mb-4 text-sm font-bold uppercase tracking-[0.18em] text-blue-700">
            Simple, Trusted, Results-Focused
          </p>
          <h2 className="font-[var(--font-manrope)] text-3xl font-bold leading-tight text-slate-950 sm:text-4xl lg:text-5xl">
            You do not need more noise. You need a clear system that brings serious leads.
          </h2>
          <p className="mt-5 text-base leading-8 text-slate-600 sm:text-lg">
            I help business owners become more visible, more trusted, and easier to contact online.
          </p>
        </Reveal>

        <div className="grid gap-4 lg:grid-cols-3">
          {promises.map((item, index) => (
            <Reveal key={item.title} delay={index * 0.06}>
              <article className="premium-card h-full rounded-[8px] p-6">
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-[8px] bg-blue-50 text-blue-700">
                  <item.icon aria-hidden="true" className="h-5 w-5" />
                </div>
                <h3 className="font-[var(--font-manrope)] text-xl font-bold text-slate-950">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">{item.text}</p>
              </article>
            </Reveal>
          ))}
        </div>

        <div id="proof" className="mt-10 grid gap-5 lg:grid-cols-[0.85fr_1.15fr]">
          <Reveal>
            <div className="rounded-[8px] border border-slate-200 bg-slate-50 p-6">
              <div className="flex items-center gap-2 text-sm font-bold uppercase tracking-[0.16em] text-teal-700">
                <ShieldCheck aria-hidden="true" className="h-4 w-4" />
                What builds trust
              </div>
              <div className="mt-5 grid gap-3">
                {proof.map((item) => (
                  <div key={item} className="flex items-center gap-3 rounded-[8px] bg-white p-3 text-sm font-semibold text-slate-700">
                    <BadgeCheck aria-hidden="true" className="h-4 w-4 shrink-0 text-blue-700" />
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="grid h-full gap-4 sm:grid-cols-2">
              {testimonials.map((item) => (
                <figure key={item.name} className="rounded-[8px] border border-slate-200 bg-white p-6 shadow-sm">
                  <div className="mb-4 flex gap-1 text-amber-500">
                    {Array.from({ length: 5 }).map((_, index) => (
                      <Star key={index} aria-hidden="true" className="h-4 w-4 fill-current" />
                    ))}
                  </div>
                  <blockquote className="text-lg font-semibold leading-8 text-slate-950">
                    &quot;{item.quote}&quot;
                  </blockquote>
                  <figcaption className="mt-5 text-sm font-bold text-slate-500">{item.name}</figcaption>
                </figure>
              ))}
            </div>
          </Reveal>
        </div>

        <Reveal className="mt-10 text-center">
          <Button href={site.booking}>Book Free Strategy Call</Button>
        </Reveal>
      </div>
    </section>
  );
}
