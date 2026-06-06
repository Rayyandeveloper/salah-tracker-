"use client";

import { usePathname } from "next/navigation";
import { NAV_ITEMS } from "@/lib/constants";

export default function MobileHeader() {
  const pathname = usePathname();
  const current = NAV_ITEMS.find((item) => item.href === pathname);

  return (
    <header className="lg:hidden brand-header px-5 pt-6 pb-8 rounded-b-3xl shadow-lg">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center text-xl backdrop-blur-sm">
            🕌
          </div>
          <div>
            <h1 className="font-bold text-lg leading-tight">SalahTracker</h1>
            <p className="text-white/70 text-xs">
              {current?.mobileLabel || current?.label || "Prayer Tracker"}
            </p>
          </div>
        </div>
        <div className="w-10 h-10 rounded-full bg-white/15 flex items-center justify-center text-lg backdrop-blur-sm border border-white/20">
          👤
        </div>
      </div>
    </header>
  );
}
