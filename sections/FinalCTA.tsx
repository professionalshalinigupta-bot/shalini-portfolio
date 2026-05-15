"use client";

import { motion } from "framer-motion";
import { CalendarCheck, TimerReset } from "lucide-react";
import { Button } from "@/components/Button";
import { LeadForm } from "@/components/LeadForm";
import { Reveal } from "@/components/Reveal";
import { site } from "@/lib/constants";

export function FinalCTA() {
  return (
    <section id="final-cta" className="relative overflow-hidden bg-slate-950 py-20 text-white sm:py-24">
      <motion.div
        aria-hidden="true"
        className="absolute -left-20 top-8 h-72 w-72 rounded-full bg-blue-500/20 blur-3xl"
        animate={{ x: [0, 42, 0], y: [0, 20, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        aria-hidden="true"
        className="absolute -right-20 bottom-0 h-80 w-80 rounded-full bg-teal-400/20 blur-3xl"
        animate={{ x: [0, -32, 0], y: [0, -18, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      />
      <div className="container-shell relative">
        <div className="grid items-center gap-10 lg:grid-cols-[0.95fr_1.05fr]">
          <Reveal>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm font-bold text-blue-100">
              <TimerReset aria-hidden="true" className="h-4 w-4" />
              Limited onboarding slots each month
            </div>
            <h2 className="font-[var(--font-manrope)] text-3xl font-bold leading-tight sm:text-5xl">
              The businesses growing online today are not always better. They&apos;re simply more visible,
              more trusted, and more strategic.
            </h2>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
              If your business is good but inconsistent online, the next step is not more noise. It is
              a clear growth system built around trust, demand, and qualified conversations. Fill the
              form first, then you&apos;ll be redirected to WhatsApp for the next step.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Button
                href={site.booking}
                className="bg-white text-slate-950 hover:bg-blue-50 hover:text-blue-700"
                icon={<CalendarCheck aria-hidden="true" className="h-4 w-4" />}
              >
                Book Free Strategy Call
              </Button>
            </div>
            <p className="mt-6 text-sm text-slate-400">
              Get a practical diagnosis of your current visibility, funnel, and next growth priority.
            </p>
          </Reveal>
          <div>
            <LeadForm />
          </div>
        </div>
      </div>
    </section>
  );
}
