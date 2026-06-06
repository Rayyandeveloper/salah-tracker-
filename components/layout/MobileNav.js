"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV_ITEMS } from "@/lib/constants";

const MOBILE_NAV = NAV_ITEMS.filter((item) =>
  ["/", "/history", "/stats", "/profile"].includes(item.href)
);

export default function MobileNav() {
  const pathname = usePathname();

  return (
    <nav className="lg:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-brand/10 z-50 shadow-[0_-4px_20px_rgba(0,77,64,0.08)]">
      <div className="flex justify-around items-center py-2 px-2">
        {MOBILE_NAV.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex flex-col items-center gap-0.5 px-3 py-2 rounded-xl transition-all min-w-[64px] ${
                isActive
                  ? "bg-brand text-white shadow-md"
                  : "text-muted hover:text-brand"
              }`}
            >
              <span className="text-xl">{item.icon}</span>
              <span className="text-[10px] font-semibold">{item.mobileLabel}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
