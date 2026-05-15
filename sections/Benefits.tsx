import { BadgeCheck, Brain, ChartSpline, HeartHandshake, Shield, Smile } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { SectionHeader } from "@/components/SectionHeader";

const benefits = [
  {
    icon: BadgeCheck,
    title: "More Quality Leads",
    text: "Attract people who understand your value before they ever message you."
  },
  {
    icon: ChartSpline,
    title: "Better ROI",
    text: "Spend on actions that can be tracked, improved, and connected to revenue."
  },
  {
    icon: Shield,
    title: "Stronger Online Presence",
    text: "Show up with messaging that makes your business feel credible and established."
  },
  {
    icon: Brain,
    title: "Predictable Growth",
    text: "Replace hope-driven marketing with a repeatable system you can understand."
  },
  {
    icon: Smile,
    title: "Less Stress Around Sales",
    text: "Stop wondering where the next serious inquiry will come from."
  },
  {
    icon: HeartHandshake,
    title: "More Confidence",
    text: "Know what is working, what is not, and what needs to happen next."
  }
];

export function Benefits() {
  return (
    <section className="section-pad bg-white">
      <div className="container-shell">
        <SectionHeader
          eyebrow="Outcomes"
          title="The goal is not busier marketing. The goal is a business that feels easier to grow."
          description="When your online presence, ads, content, website, and follow-up are aligned, growth feels less like pressure and more like momentum."
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {benefits.map((benefit, index) => (
            <Reveal key={benefit.title} delay={index * 0.04}>
              <div className="group flex h-full gap-4 rounded-[8px] border border-slate-200 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_22px_54px_rgba(15,23,42,0.08)]">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[8px] bg-teal-50 text-teal-700 group-hover:bg-teal-700 group-hover:text-white">
                  <benefit.icon aria-hidden="true" className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-[var(--font-manrope)] text-lg font-bold text-slate-950">
                    {benefit.title}
                  </h3>
                  <p className="mt-2 text-sm leading-7 text-slate-600">{benefit.text}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
