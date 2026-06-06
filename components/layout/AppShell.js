"use client";

import Sidebar from "./Sidebar";
import MobileHeader from "./MobileHeader";
import MobileNav from "./MobileNav";

export default function AppShell({ children }) {
  return (
    <div className="min-h-screen bg-page">
      <Sidebar />
      <MobileHeader />
      <div className="lg:ml-64 flex flex-col min-h-screen">
        <main className="flex-1 pb-24 lg:pb-8 lg:pt-0 -mt-4 lg:mt-0">{children}</main>
        <MobileNav />
      </div>
    </div>
  );
}
