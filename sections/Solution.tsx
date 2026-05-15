import { ArrowRight, ClipboardCheck, Filter, LineChart, MessageSquareText } from "lucide-react";
import { Button } from "@/components/Button";
import { Reveal } from "@/components/Reveal";
import { SectionHeader } from "@/components/SectionHeader";
import { site } from "@/lib/constants";

const system = [
  {
    icon: ClipboardCheck,
    title: "Market clarity",
    text: "Know who you are targeting, what they care about, and why they should choose you now."
  },
  {
    icon: Filter,
    title: "Lead capture",
    text: "Turn attention into inquiries through focused ads, pages, content, and WhatsApp entry points."
  },
  {
    icon: MessageSquareText,
    title: "Follow-up flow",
    text: "Make every inquiry easier to qualify, nurture, and move toward a sales conversation."
  },
  {
    icon: LineChart,
    title: "Optimization",
    text: "Track what matters, remove waste, and improve the system based on real buying signals."
  }
];

export function Solution() {
  return (
    <section className="section-pad subtle-grid overflow-hidden">
      <div className="container-shell">
        <SectionHeader
          eyebrow="The Solution"
          title="Introducing the Business Growth System"
          description="This is not a list of random marketing services. It is a complete customer acquisition system designed to make your business easier to find, easier to trust, and easier to contact."
        />
        <div className="grid items-center gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <Reveal>
            <div className="glass-panel rounded-[8px] p-6 sm:p-8">
              <p className="text-sm font-bold uppercase tracking-[0.18em] text-blue-700">
                Revenue-focused system
              </p>
              <h3 className="mt-4 font-[var(--font-manrope)] text-3xl font-bold leading-tight text-slate-950">
                A structured path from visibility to qualified conversations.
              </h3>
              <p className="mt-5 text-base leading-8 text-slate-600">
                We connect positioning, Meta ads, landing pages, WhatsApp funnels, retargeting,
                reporting, and content strategy so every marketing action has a job.
              </p>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <Button href={site.booking}>Build My Growth Plan</Button>
                <Button href="#services" variant="secondary">
                  View Services
                </Button>
              </div>
            </div>
          </Reveal>
          <div className="grid gap-4 sm:grid-cols-2">
            {system.map((item, index) => (
              <Reveal key={item.title} delay={index * 0.06}>
                <article className="premium-card relative h-full rounded-[8px] p-6">
                  <div className="mb-8 flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-[8px] bg-blue-50 text-blue-700">
                      <item.icon aria-hidden="true" className="h-5 w-5" />
                    </div>
                    {index < system.length - 1 ? (
                      <ArrowRight aria-hidden="true" className="hidden h-5 w-5 text-slate-300 sm:block" />
                    ) : null}
                  </div>
                  <h3 className="font-[var(--font-manrope)] text-lg font-bold text-slate-950">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-slate-600">{item.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
