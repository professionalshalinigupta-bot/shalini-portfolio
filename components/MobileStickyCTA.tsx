import { CalendarCheck } from "lucide-react";
import { site } from "@/lib/constants";

export function MobileStickyCTA() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-200 bg-white/92 px-4 py-3 shadow-[0_-12px_36px_rgba(15,23,42,0.12)] backdrop-blur-xl lg:hidden">
      <div className="mx-auto max-w-md">
        <a
          href={site.booking}
          className="focus-ring inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full bg-blue-700 px-4 text-sm font-bold text-white shadow-[0_14px_30px_rgba(37,99,235,0.24)]"
        >
          <CalendarCheck aria-hidden="true" className="h-4 w-4" />
          Book Free Strategy Call
        </a>
      </div>
    </div>
  );
}
