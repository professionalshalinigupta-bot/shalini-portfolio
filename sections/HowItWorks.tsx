"use client";

import { motion } from "framer-motion";
import { Compass, Rocket, SearchCheck } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { SectionHeader } from "@/components/SectionHeader";

const steps = [
  {
    icon: SearchCheck,
    title: "Understand Your Business & Market",
    text: "We review your offer, audience, competitors, current marketing, sales process, and the gaps preventing consistent inquiries."
  },
  {
    icon: Compass,
    title: "Build Your Growth Strategy",
    text: "You get a practical acquisition plan with positioning, channels, funnel steps, campaign angles, and clear success metrics."
  },
  {
    icon: Rocket,
    title: "Launch & Optimize",
    text: "Campaigns go live, data comes in, and we improve the message, targeting, creative, and conversion path based on real signals."
  }
];

export function HowItWorks() {
  return (
    <section id="process" className="section-pad bg-slate-950 text-white">
      <div className="container-shell">
        <SectionHeader
          eyebrow="How It Works"
          title="A simple process that makes growth feel calm, clear, and measurable."
          description="No chaos, no guessing, no vague reports. Just a focused path from diagnosis to execution to improvement."
          tone="dark"
        />
        <div className="relative grid gap-5 lg:grid-cols-3">
          <motion.div
            aria-hidden="true"
            className="absolute left-[16.5%] right-[16.5%] top-16 hidden h-px bg-gradient-to-r from-blue-400 via-white/40 to-teal-300 lg:block"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
          />
          {steps.map((step, index) => (
            <Reveal key={step.title} delay={index * 0.08}>
              <article className="relative h-full rounded-[8px] border border-white/10 bg-white/[0.06] p-6 shadow-2xl backdrop-blur">
                <div className="mb-8 flex h-20 w-20 items-center justify-center rounded-full border border-white/15 bg-white text-slate-950 shadow-[0_18px_44px_rgba(37,99,235,0.28)]">
                  <step.icon aria-hidden="true" className="h-8 w-8 text-blue-700" />
                </div>
                <p className="text-sm font-bold uppercase tracking-[0.16em] text-blue-200">
                  Step {index + 1}
                </p>
                <h3 className="mt-3 font-[var(--font-manrope)] text-xl font-bold">{step.title}</h3>
                <p className="mt-4 text-sm leading-7 text-slate-300">{step.text}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
