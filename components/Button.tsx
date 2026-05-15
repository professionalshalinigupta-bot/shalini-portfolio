import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";

type ButtonProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  icon?: ReactNode;
  className?: string;
};

const styles = {
  primary:
    "border border-blue-600 bg-blue-700 text-white shadow-[0_18px_38px_rgba(37,99,235,0.22)] hover:-translate-y-0.5 hover:bg-blue-600 hover:shadow-[0_20px_44px_rgba(37,99,235,0.28)]",
  secondary:
    "border border-slate-200 bg-white text-slate-950 shadow-[0_12px_30px_rgba(15,23,42,0.08)] hover:-translate-y-0.5 hover:border-blue-200 hover:text-blue-700",
  ghost: "text-slate-700 hover:text-blue-700"
};

export function Button({
  href,
  children,
  variant = "primary",
  icon,
  className = ""
}: ButtonProps) {
  const content = (
    <>
      <span>{children}</span>
      {icon ?? <ArrowRight aria-hidden="true" className="h-4 w-4" />}
    </>
  );

  return (
    <Link
      href={href}
      className={`focus-ring inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-5 text-sm font-semibold transition-all duration-300 ${styles[variant]} ${className}`}
    >
      {content}
    </Link>
  );
}
