import { AlertCircle, EyeOff, Frown, Megaphone, Repeat, Users } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { SectionHeader } from "@/components/SectionHeader";

const problems = [
  {
    icon: EyeOff,
    title: "Your business is good, but invisible",
    text: "People need what you sell, yet they keep choosing brands they simply see more often."
  },
  {
    icon: Repeat,
    title: "Leads arrive in waves",
    text: "Some weeks feel hopeful. Other weeks feel silent. That unpredictability makes planning painful."
  },
  {
    icon: Megaphone,
    title: "Marketing feels random",
    text: "A boosted post here, a content idea there, a campaign that never had a real follow-up path."
  },
  {
    icon: Users,
    title: "Referrals are not enough",
    text: "Word of mouth is valuable, but it should support your growth, not carry the whole business."
  },
  {
    icon: Frown,
    title: "Engagement does not become revenue",
    text: "Likes and views are not the goal. Qualified inquiries and sales conversations are."
  },
  {
    icon: AlertCircle,
    title: "Competitors look more trusted",
    text: "They may not be better than you. They may only be positioned, visible, and followed up better."
  }
];

export function Problem() {
  return (
    <section className="section-pad bg-white">
      <div className="container-shell">
        <SectionHeader
          eyebrow="The Real Problem"
          title="Most businesses are not losing because they are bad. They are losing because buyers do not see enough reason to trust them yet."
          description="Cold visitors need clarity, proof, and a simple next step. Without that, even good marketing activity starts to feel expensive and exhausting."
        />
        <Reveal>
          <div className="mb-10 rounded-[8px] border border-blue-100 bg-gradient-to-r from-blue-50 via-white to-teal-50 p-6 text-center shadow-sm sm:p-8">
            <p className="font-[var(--font-manrope)] text-2xl font-bold text-slate-950 sm:text-3xl">
              &quot;Our service is actually good... but people don&apos;t know us.&quot;
            </p>
          </div>
        </Reveal>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {problems.map((problem, index) => (
            <Reveal key={problem.title} delay={index * 0.04}>
              <article className="h-full rounded-[8px] border border-slate-200 bg-slate-50/70 p-6 transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-[0_22px_54px_rgba(15,23,42,0.08)]">
                <problem.icon aria-hidden="true" className="h-6 w-6 text-blue-700" />
                <h3 className="mt-5 font-[var(--font-manrope)] text-lg font-bold text-slate-950">
                  {problem.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">{problem.text}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
