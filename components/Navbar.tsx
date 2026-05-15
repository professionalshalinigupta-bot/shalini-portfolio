"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { navItems, site } from "@/lib/constants";
import { Button } from "@/components/Button";

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-slate-200/70 bg-white/78 backdrop-blur-xl">
      <nav className="container-shell flex h-20 items-center justify-between" aria-label="Main navigation">
        <Link href="#top" className="focus-ring flex items-center gap-3 rounded-full">
          <span className="flex h-14 w-52 items-center justify-center sm:w-60">
            <Image
              src="/brand/shalini-gupta-logo.png"
              alt="Shalini Gupta Digital Marketing Expert logo"
              width={278}
              height={64}
              priority
              className="h-full w-full object-contain"
            />
          </span>
          <span className="sr-only">
            <span className="block font-[var(--font-manrope)] text-sm font-bold text-slate-950">
              Shalini Gupta
            </span>
            <span className="block text-xs font-medium text-slate-500">Digital Growth Strategist</span>
          </span>
        </Link>

        <div className="hidden items-center gap-7 lg:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="focus-ring rounded-full text-sm font-semibold text-slate-600 transition-colors hover:text-slate-950"
            >
              {item.label}
            </Link>
          ))}
        </div>

        <div className="hidden items-center gap-3 lg:flex">
          <Button href={site.booking}>Book Free Strategy Call</Button>
        </div>

        <button
          className="focus-ring inline-flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-950 lg:hidden"
          onClick={() => setOpen((value) => !value)}
          aria-label="Toggle navigation"
          aria-expanded={open}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {open ? (
        <div className="border-t border-slate-200 bg-white lg:hidden">
          <div className="container-shell flex flex-col gap-2 py-5">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-[8px] px-3 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50"
              >
                {item.label}
              </Link>
            ))}
            <div className="mt-3">
              <Button href={site.booking} className="w-full">
                Book Free Strategy Call
              </Button>
            </div>
          </div>
        </div>
      ) : null}
    </header>
  );
}
