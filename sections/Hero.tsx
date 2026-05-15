"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { CheckCircle2, ShieldCheck, Sparkles, TrendingUp } from "lucide-react";
import { Button } from "@/components/Button";
import { Reveal } from "@/components/Reveal";
import { StatsCounter } from "@/components/StatsCounter";
import { site } from "@/lib/constants";

const bullets = [
  "No confusing marketing jargon",
  "No \"boost post and hope\" strategy",
  "No long-term contracts that go nowhere"
];

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pb-20 pt-32 sm:pt-36 lg:pb-28">
      <motion.div
        aria-hidden="true"
        className="absolute -left-24 top-24 h-72 w-72 rounded-full bg-blue-200/40 blur-3xl"
        animate={{ x: [0, 36, 0], y: [0, 18, 0] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        aria-hidden="true"
        className="absolute -right-20 top-40 h-80 w-80 rounded-full bg-teal-100/70 blur-3xl"
        animate={{ x: [0, -28, 0], y: [0, 28, 0] }}
        transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
      />
      <div className="container-shell grid items-center gap-12 lg:grid-cols-[1.08fr_0.92fr]">
        <div>
          <Reveal>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white/80 px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm">
              <ShieldCheck aria-hidden="true" className="h-4 w-4 text-blue-700" />
              Trusted growth systems for service businesses
            </div>
          </Reveal>
          <Reveal delay={0.05}>
            <h1 className="text-balance font-[var(--font-manrope)] text-4xl font-extrabold leading-[1.05] text-slate-950 sm:text-5xl lg:text-6xl">
              Get Consistent Leads Online Without Wasting More Money on Random Marketing
            </h1>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600 sm:text-xl">
              We Help Business Owners Build a Predictable Online Growth System That Brings More
              Inquiries, Better Leads, and Real Business Growth
            </p>
          </Reveal>
          <Reveal delay={0.15}>
            <ul className="mt-7 grid gap-3 text-sm font-semibold text-slate-700 sm:grid-cols-3">
              {bullets.map((bullet) => (
                <li key={bullet} className="flex items-start gap-2">
                  <CheckCircle2 aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-teal-700" />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.2}>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button href={site.booking}>Book Free Strategy Call</Button>
              <Button href="#services" variant="secondary">
                View Services
              </Button>
            </div>
          </Reveal>
          <Reveal delay={0.25}>
            <div className="mt-10 grid max-w-xl grid-cols-3 gap-5 border-y border-slate-200 py-6">
              <StatsCounter value={3} suffix="x" label="Typical inquiry growth after funnel fixes" />
              <StatsCounter value={42} suffix="%" label="Average lead cost reduction target" />
              <StatsCounter value={90} suffix="d" label="Clarity window for traction signals" />
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.15} className="relative">
          <div className="glass-panel relative overflow-hidden rounded-[8px] p-4 sm:p-5">
            <div className="absolute right-5 top-5 z-10 rounded-full bg-white/90 px-3 py-2 text-xs font-bold text-teal-800 shadow-sm">
              Strategy-first marketer
            </div>
            <div className="relative aspect-[4/5] overflow-hidden rounded-[8px] bg-slate-100">
              <Image
                src="/images/shalini-profile.jfif"
                alt="Shalini Gupta, digital marketing expert"
                fill
                priority
                sizes="(max-width: 1024px) 90vw, 430px"
                className="object-cover"
              />
            </div>
            <div className="absolute bottom-7 left-7 right-7 rounded-[8px] border border-white/70 bg-white/88 p-4 shadow-[0_18px_48px_rgba(15,23,42,0.16)] backdrop-blur-xl">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="font-[var(--font-manrope)] text-lg font-bold text-slate-950">
                    Shalini Gupta
                  </p>
                  <p className="text-sm text-slate-600">Digital Marketing Expert</p>
                </div>
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-700 text-white">
                  <TrendingUp aria-hidden="true" className="h-5 w-5" />
                </div>
              </div>
              <div className="mt-4 grid grid-cols-2 gap-3 text-xs font-semibold text-slate-600">
                <span className="rounded-[8px] bg-slate-50 px-3 py-2">Meta Ads</span>
                <span className="rounded-[8px] bg-slate-50 px-3 py-2">Lead Funnels</span>
              </div>
            </div>
          </div>
          <motion.div
            className="absolute -right-4 -top-5 hidden rounded-[8px] border border-blue-100 bg-white px-4 py-3 shadow-xl sm:block"
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          >
            <div className="flex items-center gap-2 text-sm font-bold text-slate-950">
              <Sparkles aria-hidden="true" className="h-4 w-4 text-blue-700" />
              Predictable growth plan
            </div>
          </motion.div>
        </Reveal>
      </div>
    </section>
  );
}
