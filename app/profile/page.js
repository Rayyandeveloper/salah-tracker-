"use client";

import PageHeader from "@/components/ui/PageHeader";

const SETTINGS = [
  { label: "Notifications", icon: "🔔", desc: "Prayer time reminders" },
  { label: "Prayer Times", icon: "🕐", desc: "Location-based times" },
  { label: "Appearance", icon: "🎨", desc: "Theme preferences" },
  { label: "Data & Backup", icon: "💾", desc: "Export your prayer data" },
];

export default function ProfilePage() {
  return (
    <div className="p-4 lg:p-8 max-w-3xl mx-auto animate-fade-in">
      <PageHeader title="Profile" subtitle="Manage your account and settings" />

      {/* Profile Card */}
      <div className="card p-6 mb-6">
        <div className="flex items-center gap-5">
          <div className="w-20 h-20 rounded-2xl bg-mint flex items-center justify-center text-4xl border-2 border-brand/20">
            👤
          </div>
          <div>
            <h2 className="text-xl font-bold text-foreground">Ahmed</h2>
            <p className="text-muted text-sm">ahmed@example.com</p>
            <div className="flex items-center gap-2 mt-2">
              <span className="text-sm bg-mint text-brand px-3 py-1 rounded-full font-medium">
                🔥 5 day streak
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Summary */}
      <div className="grid grid-cols-3 gap-3 mb-6">
        {[
          { label: "Total", value: "150" },
          { label: "Completed", value: "128" },
          { label: "Rate", value: "85%" },
        ].map((stat) => (
          <div key={stat.label} className="card p-4 text-center">
            <p className="text-xl font-bold text-brand">{stat.value}</p>
            <p className="text-xs text-muted mt-1">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Settings */}
      <div className="card overflow-hidden">
        <div className="p-4 border-b border-gray-100">
          <h3 className="font-bold text-foreground">Settings</h3>
        </div>
        {SETTINGS.map((item, i) => (
          <button
            key={item.label}
            className={`w-full flex items-center gap-4 p-4 hover:bg-mint/30 transition-colors text-left ${
              i < SETTINGS.length - 1 ? "border-b border-gray-50" : ""
            }`}
          >
            <span className="text-xl w-8">{item.icon}</span>
            <div className="flex-1">
              <p className="font-medium text-foreground">{item.label}</p>
              <p className="text-xs text-muted">{item.desc}</p>
            </div>
            <span className="text-muted">›</span>
          </button>
        ))}
      </div>

      <button className="w-full mt-6 py-3 border-2 border-danger/30 text-danger font-semibold rounded-xl hover:bg-danger/5 transition-colors">
        Logout
      </button>
    </div>
  );
}
