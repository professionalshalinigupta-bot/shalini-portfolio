import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { SectionHeader } from "@/components/SectionHeader";

const studies = [
  {
    industry: "Aesthetic Clinic",
    challenge: "Strong service quality, but low consultation bookings from social media.",
    strategy: "Repositioned offers, rebuilt Meta campaigns, added WhatsApp qualification, and retargeted warm visitors.",
    result: "2.8x more qualified consultations in 60 days",
    metric: "+180%"
  },
  {
    industry: "Home Interiors",
    challenge: "High-ticket inquiries were inconsistent and referrals created feast-or-famine months.",
    strategy: "Created a lead magnet landing page, clarified proof points, and launched segmented lead campaigns.",
    result: "41% lower cost per qualified lead",
    metric: "-41%"
  },
  {
    industry: "Education Institute",
    challenge: "Lots of engagement, but few serious admissions conversations.",
    strategy: "Built a content-to-WhatsApp funnel with landing page proof, retargeting, and reporting dashboards.",
    result: "96 new student inquiries in one campaign cycle",
    metric: "96"
  }
];

export function CaseStudies() {
  return (
    <section id="case-studies" className="section-pad bg-white">
      <div className="container-shell">
        <SectionHeader
          eyebrow="Case Studies"
          title="Realistic growth comes from diagnosing the constraint, then building the right path around it."
          description="Every business has a different bottleneck. The system changes depending on visibility, trust, offer clarity, and sales follow-up."
        />
        <div className="grid gap-5 lg:grid-cols-3">
          {studies.map((study, index) => (
            <Reveal key={study.industry} delay={index * 0.08}>
              <article className="group h-full overflow-hidden rounded-[8px] border border-slate-200 bg-white shadow-[0_18px_48px_rgba(15,23,42,0.06)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_26px_70px_rgba(37,99,235,0.12)]">
                <div className="bg-gradient-to-br from-slate-950 via-blue-950 to-teal-900 p-6 text-white">
                  <div className="flex items-start justify-between gap-4">
                    <p className="rounded-full bg-white/10 px-3 py-1 text-xs font-bold uppercase tracking-[0.16em]">
                      {study.industry}
                    </p>
                    <ArrowUpRight aria-hidden="true" className="h-5 w-5 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                  </div>
                  <p className="mt-9 font-[var(--font-manrope)] text-5xl font-bold">{study.metric}</p>
                  <p className="mt-2 text-sm text-blue-100">{study.result}</p>
                </div>
                <div className="p-6">
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-slate-500">Challenge</p>
                  <p className="mt-2 text-sm leading-7 text-slate-700">{study.challenge}</p>
                  <p className="mt-5 text-xs font-bold uppercase tracking-[0.16em] text-slate-500">Strategy</p>
                  <p className="mt-2 text-sm leading-7 text-slate-700">{study.strategy}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
