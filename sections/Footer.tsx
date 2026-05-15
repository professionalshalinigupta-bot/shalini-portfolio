import Link from "next/link";
import Image from "next/image";
import { AtSign, BriefcaseBusiness, Mail, MessageCircle, Phone } from "lucide-react";
import { navItems, site } from "@/lib/constants";

export function Footer() {
  return (
    <footer className="bg-white pb-24 pt-12 lg:pb-10">
      <div className="container-shell">
        <div className="grid gap-10 border-b border-slate-200 pb-10 lg:grid-cols-[1.2fr_0.8fr_0.8fr]">
          <div>
            <Link href="#top" className="inline-flex items-center gap-3">
              <span className="flex h-16 w-64 items-center justify-center">
                <Image
                  src="/brand/shalini-gupta-logo.png"
                  alt="Shalini Gupta Digital Marketing Expert logo"
                  width={256}
                  height={64}
                  className="h-full w-full object-contain"
                />
              </span>
              <span>
                <span className="block font-[var(--font-manrope)] text-sm font-bold text-slate-950">
                  Shalini Gupta
                </span>
                <span className="block text-xs font-medium text-slate-500">
                  Digital Growth Strategist
                </span>
              </span>
            </Link>
            <p className="mt-5 max-w-md text-sm leading-7 text-slate-600">
              Conversion-focused digital marketing systems for business owners who want more
              visibility, trust, qualified leads, and predictable growth.
            </p>
          </div>
          <div>
            <h3 className="font-[var(--font-manrope)] text-sm font-bold text-slate-950">Navigation</h3>
            <div className="mt-4 grid gap-3">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="text-sm font-medium text-slate-600 hover:text-blue-700"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
          <div>
            <h3 className="font-[var(--font-manrope)] text-sm font-bold text-slate-950">Contact</h3>
            <div className="mt-4 grid gap-3 text-sm text-slate-600">
              <a href={`mailto:${site.email}`} className="flex items-center gap-2 hover:text-blue-700">
                <Mail aria-hidden="true" className="h-4 w-4" />
                {site.email}
              </a>
              <a href={`tel:${site.phone}`} className="flex items-center gap-2 hover:text-blue-700">
                <Phone aria-hidden="true" className="h-4 w-4" />
                {site.phone}
              </a>
              <a href={site.booking} className="flex items-center gap-2 hover:text-blue-700">
                <MessageCircle aria-hidden="true" className="h-4 w-4" />
                Book Free Strategy Call
              </a>
            </div>
            <div className="mt-5 flex gap-3">
              <a
                href="https://www.linkedin.com/"
                aria-label="LinkedIn"
                className="focus-ring flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 text-slate-600 hover:text-blue-700"
              >
                <BriefcaseBusiness aria-hidden="true" className="h-4 w-4" />
              </a>
              <a
                href="https://www.instagram.com/"
                aria-label="Instagram"
                className="focus-ring flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 text-slate-600 hover:text-blue-700"
              >
                <AtSign aria-hidden="true" className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-3 pt-6 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>Copyright {new Date().getFullYear()} {site.name}. All rights reserved.</p>
          <p>Built for clarity, trust, and measurable growth.</p>
        </div>
      </div>
    </footer>
  );
}
