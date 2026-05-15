"use client";

import { useEffect, useRef, useState } from "react";

type StatsCounterProps = {
  value: number;
  suffix?: string;
  prefix?: string;
  label: string;
};

export function StatsCounter({ value, suffix = "", prefix = "", label }: StatsCounterProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [count, setCount] = useState(0);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;

        const start = performance.now();
        const duration = 1200;

        const tick = (now: number) => {
          const progress = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          setCount(Math.round(value * eased));
          if (progress < 1) requestAnimationFrame(tick);
        };

        requestAnimationFrame(tick);
        observer.disconnect();
      },
      { threshold: 0.35 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [value]);

  return (
    <div ref={ref} className="min-w-0">
      <div className="font-[var(--font-manrope)] text-3xl font-bold text-slate-950 sm:text-4xl">
        {prefix}
        {count}
        {suffix}
      </div>
      <p className="mt-2 text-sm leading-6 text-slate-600">{label}</p>
    </div>
  );
}
