"use client";

import PageHeader from "@/components/ui/PageHeader";
import StatCard from "@/components/ui/StatCard";
import { DEMO_PRAYER_STATS } from "@/utils/demoData";

const maxCompleted = Math.max(...DEMO_PRAYER_STATS.map((p) => p.completed));

export default function StatsPage() {
  return (
    <div className="p-4 lg:p-8 max-w-5xl mx-auto animate-fade-in">
      <PageHeader
        title="Statistics"
        subtitle="Your prayer completion overview"
      />

      {/* Summary Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard label="Total Prayers" value="150" icon="🕌" color="brand" />
        <StatCard label="Completed" value="128" icon="✅" color="success" />
        <StatCard label="Missed" value="22" icon="❌" color="danger" />
        <StatCard label="Completion Rate" value="85%" icon="📈" color="brand" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Bar Chart */}
        <div className="lg:col-span-2 card p-6">
          <h3 className="font-bold text-foreground mb-6">Prayer Completion Overview</h3>
          <div className="space-y-5">
            {DEMO_PRAYER_STATS.map((prayer) => {
              const pct = Math.round((prayer.completed / prayer.total) * 100);
              const barWidth = (prayer.completed / maxCompleted) * 100;
              return (
                <div key={prayer.name}>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="font-medium text-foreground">{prayer.name}</span>
                    <span className="text-muted">
                      {prayer.completed}/{prayer.total} ({pct}%)
                    </span>
                  </div>
                  <div className="h-3 bg-mint rounded-full overflow-hidden">
                    <div
                      className="h-full bg-brand rounded-full transition-all duration-700"
                      style={{ width: `${barWidth}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Streaks */}
        <div className="space-y-6">
          <div className="card p-6">
            <h3 className="font-bold text-foreground mb-4">Top Streaks</h3>
            <div className="space-y-4">
              <div className="flex items-center gap-4 p-4 bg-orange-50 rounded-xl">
                <span className="text-3xl">🔥</span>
                <div>
                  <p className="text-muted text-sm">Current Streak</p>
                  <p className="text-2xl font-bold text-foreground">5 days</p>
                </div>
              </div>
              <div className="flex items-center gap-4 p-4 bg-mint rounded-xl">
                <span className="text-3xl">🏆</span>
                <div>
                  <p className="text-muted text-sm">Longest Streak</p>
                  <p className="text-2xl font-bold text-foreground">21 days</p>
                </div>
              </div>
            </div>
          </div>

          <div className="card p-6">
            <h3 className="font-bold text-foreground mb-3">This Month</h3>
            <div className="text-center py-4">
              <p className="text-4xl font-bold text-brand">85%</p>
              <p className="text-muted text-sm mt-1">Completion Rate</p>
              <p className="text-brand font-semibold mt-2">44 of 55 prayers</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
