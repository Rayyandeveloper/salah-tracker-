"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV_ITEMS } from "@/lib/constants";
import { getMonthName } from "@/utils/dateUtils";

export default function Sidebar() {
  const pathname = usePathname();
  const now = new Date();

  return (
    <aside className="hidden lg:flex flex-col w-64 min-h-screen brand-sidebar fixed left-0 top-0 z-40 shadow-xl">
      <div className="p-6 border-b border-white/10">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-xl bg-white/15 flex items-center justify-center text-xl">
            🕌
          </div>
          <div>
            <h1 className="font-bold text-lg leading-tight">SalahTracker</h1>
            <p className="text-white/60 text-xs">Prayer Companion</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 p-4 space-y-1">
        {NAV_ITEMS.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                isActive
                  ? "bg-white/20 text-white font-semibold shadow-sm"
                  : "text-white/75 hover:bg-white/10 hover:text-white"
              }`}
            >
              <span className="text-lg">{item.icon}</span>
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="p-6 border-t border-white/10">
        <p className="text-white/50 text-sm text-center">
          {getMonthName(now.getMonth())} {now.getFullYear()}
        </p>
      </div>
    </aside>
  );
}
