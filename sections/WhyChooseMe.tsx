import { Eye, Handshake, LineChart, ShieldCheck } from "lucide-react";
import { Button } from "@/components/Button";
import { Reveal } from "@/components/Reveal";
import { site } from "@/lib/constants";

const reasons = [
  {
    icon: LineChart,
    title: "ROI-focused",
    text: "Creative decisions, campaign structure, and page changes are judged by business impact."
  },
  {
    icon: Eye,
    title: "Transparent",
    text: "You get clear priorities, readable reporting, and honest guidance about what the data means."
  },
  {
    icon: ShieldCheck,
    title: "Strategic",
    text: "The work starts with positioning, audience psychology, offer clarity, and funnel design."
  },
  {
    icon: Handshake,
    title: "Business-minded",
    text: "Marketing is connected to your sales process, capacity, margins, and real growth constraints."
  }
];

export function WhyChooseMe() {
  return (
    <section className="section-pad bg-slate-50">
      <div className="container-shell grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr]">
        <Reveal>
          <p className="mb-4 text-sm font-bold uppercase tracking-[0.18em] text-blue-700">
            Why Choose Me
          </p>
          <h2 className="font-[var(--font-manrope)] text-3xl font-bold leading-tight text-slate-950 sm:text-4xl lg:text-5xl">
            You do not want marketing. You want predictable growth.
          </h2>
          <p className="mt-6 text-lg leading-8 text-slate-600">
            Generic agencies often sell activity: posts, ads, reports, and meetings. I focus on the
            system behind revenue: message, offer, audience, funnel, follow-up, and optimization.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button href={site.booking}>Book Free Strategy Call</Button>
            <Button href={site.booking} variant="secondary">
              Ask a Question
            </Button>
          </div>
        </Reveal>
        <div className="grid gap-4 sm:grid-cols-2">
          {reasons.map((reason, index) => (
            <Reveal key={reason.title} delay={index * 0.06}>
              <article className="h-full rounded-[8px] border border-slate-200 bg-white p-6 shadow-sm">
                <reason.icon aria-hidden="true" className="h-6 w-6 text-blue-700" />
                <h3 className="mt-5 font-[var(--font-manrope)] text-lg font-bold text-slate-950">
                  {reason.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">{reason.text}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
