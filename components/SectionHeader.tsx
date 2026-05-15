import type { ReactNode } from "react";
import { Reveal } from "@/components/Reveal";

type SectionHeaderProps = {
  eyebrow: string;
  title: string;
  description?: string;
  children?: ReactNode;
  align?: "left" | "center";
  tone?: "light" | "dark";
};

export function SectionHeader({
  eyebrow,
  title,
  description,
  children,
  align = "center",
  tone = "light"
}: SectionHeaderProps) {
  const titleColor = tone === "dark" ? "text-white" : "text-slate-950";
  const copyColor = tone === "dark" ? "text-slate-300" : "text-slate-600";
  const eyebrowColor = tone === "dark" ? "text-blue-200" : "text-blue-700";

  return (
    <Reveal
      className={`mx-auto mb-12 max-w-3xl ${align === "center" ? "text-center" : "mx-0 text-left"}`}
    >
      <p className={`mb-4 text-sm font-bold uppercase tracking-[0.18em] ${eyebrowColor}`}>
        {eyebrow}
      </p>
      <h2 className={`font-[var(--font-manrope)] text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl ${titleColor}`}>
        {title}
      </h2>
      {description ? (
        <p className={`mt-5 text-base leading-8 sm:text-lg ${copyColor}`}>{description}</p>
      ) : null}
      {children}
    </Reveal>
  );
}
