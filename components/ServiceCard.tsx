import type { LucideIcon } from "lucide-react";
import { Reveal } from "@/components/Reveal";

type ServiceCardProps = {
  title: string;
  description: string;
  icon: LucideIcon;
  index: number;
};

export function ServiceCard({ title, description, icon: Icon, index }: ServiceCardProps) {
  return (
    <Reveal delay={Math.min(index * 0.04, 0.28)}>
      <article className="premium-card group h-full rounded-[8px] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-[0_24px_60px_rgba(37,99,235,0.12)]">
        <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-[8px] bg-blue-50 text-blue-700 transition-colors duration-300 group-hover:bg-blue-700 group-hover:text-white">
          <Icon aria-hidden="true" className="h-5 w-5" />
        </div>
        <h3 className="font-[var(--font-manrope)] text-lg font-bold text-slate-950">{title}</h3>
        <p className="mt-3 text-sm leading-7 text-slate-600">{description}</p>
      </article>
    </Reveal>
  );
}
