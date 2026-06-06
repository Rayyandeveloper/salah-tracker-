"use client";

import { useState } from "react";
import { useQaza } from "./context/QazaContext";
import PrayerRow from "@/components/ui/PrayerRow";
import ProgressRing from "@/components/ui/ProgressRing";
import StatCard from "@/components/ui/StatCard";
import { PRAYERS, QURAN_QUOTES } from "@/lib/constants";
import {
  formatGregorianDate,
  formatHijriDate,
  getGreeting,
} from "@/utils/dateUtils";
import { getRecentDays } from "@/utils/demoData";

const INITIAL_PRAYERS = Object.fromEntries(PRAYERS.map((p) => [p.key, false]));

export default function Home() {
  const [prayers, setPrayers] = useState(INITIAL_PRAYERS);
  const { addQaza } = useQaza();

  const togglePrayer = (key) => {
    const newValue = !prayers[key];
    setPrayers({ ...prayers, [key]: newValue });
    if (!newValue) addQaza(key);
  };

  const completedCount = Object.values(prayers).filter(Boolean).length;
  const total = PRAYERS.length;
  const percent = Math.round((completedCount / total) * 100);
  const today = new Date();
  const quote = QURAN_QUOTES[today.getDate() % QURAN_QUOTES.length];
  const recentDays = getRecentDays(today);

  return (
    <div className="px-4 lg:p-8 max-w-7xl mx-auto animate-fade-in">
      {/* Mobile greeting — white card overlapping green header */}
      <div className="lg:hidden card p-5 mb-5 shadow-lg">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-brand font-medium text-sm mb-1">🌙 Assalamu Alaikum</p>
            <h1 className="text-xl font-bold text-foreground">Ahmed</h1>
            <p className="text-muted text-xs mt-1">{formatGregorianDate()}</p>
            <p className="text-brand text-xs font-semibold mt-0.5">{formatHijriDate()}</p>
          </div>
          <div className="w-12 h-12 rounded-full bg-mint flex items-center justify-center text-xl border-2 border-brand/20">
            👤
          </div>
        </div>
      </div>

      {/* Desktop greeting */}
      <div className="hidden lg:flex items-center justify-between mb-8">
        <div>
          <p className="text-brand font-medium text-sm mb-1">🌙 {getGreeting()}</p>
          <h1 className="text-2xl font-bold text-foreground">Ahmed</h1>
          <p className="text-muted text-sm mt-1">{formatGregorianDate()}</p>
          <p className="text-brand text-sm font-semibold">{formatHijriDate()}</p>
        </div>
        <div className="w-14 h-14 rounded-full bg-mint flex items-center justify-center text-2xl border-2 border-brand/20">
          👤
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 card p-6">
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-lg font-bold text-foreground">Today&apos;s Prayers</h2>
            <span className="text-xs font-semibold text-brand bg-mint px-3 py-1 rounded-full">
              {completedCount}/{total} done
            </span>
          </div>
          <div className="space-y-2">
            {PRAYERS.map((prayer) => (
              <PrayerRow
                key={prayer.key}
                prayer={prayer}
                checked={prayers[prayer.key]}
                onToggle={() => togglePrayer(prayer.key)}
              />
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <div className="card p-6 text-center">
            <h3 className="font-bold text-foreground mb-4">Monthly Overview</h3>
            <div className="flex justify-center mb-3">
              <ProgressRing percent={85} />
            </div>
            <p className="text-muted text-sm">
              <span className="font-semibold text-brand">44/55</span> prayers completed
            </p>
          </div>

          <div className="card p-5 flex items-center gap-4 border-l-4 border-brand">
            <div className="w-12 h-12 rounded-xl bg-mint flex items-center justify-center text-2xl">
              🔥
            </div>
            <div>
              <p className="text-muted text-sm">Current Streak</p>
              <p className="text-2xl font-bold text-brand">5 days</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 lg:hidden">
            <StatCard label="Completed" value={completedCount} icon="✅" color="success" />
            <StatCard label="Missed" value={total - completedCount} icon="❌" color="danger" />
          </div>
        </div>
      </div>

      <div className="hidden lg:grid grid-cols-4 gap-4 mt-6">
        <StatCard label="Completed Today" value={completedCount} icon="✅" color="success" />
        <StatCard label="Total Prayers" value={total} icon="🕌" color="brand" />
        <StatCard label="Missed Today" value={total - completedCount} icon="❌" color="danger" />
        <StatCard label="Completion Rate" value={`${percent}%`} icon="📈" color="brand" />
      </div>

      <div className="card p-6 mt-6">
        <h3 className="font-bold text-foreground mb-4">Recent Days</h3>
        <div className="flex gap-3 overflow-x-auto pb-2">
          {recentDays.map((day, i) => (
            <div
              key={i}
              className={`flex-shrink-0 w-16 p-3 rounded-xl text-center border transition-colors ${
                day.completed
                  ? "bg-mint border-mint-dark"
                  : "bg-white border-gray-200"
              }`}
            >
              <p className="text-xs text-muted">{day.day}</p>
              <p className="font-bold text-foreground">{day.date}</p>
              <p className="text-sm mt-1">{day.completed ? "✅" : "⬜"}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-6 p-5 rounded-2xl bg-mint border border-mint-dark">
        <p className="text-brand italic text-sm leading-relaxed">
          &ldquo;{quote.text}&rdquo;
        </p>
        <p className="text-brand/70 text-xs mt-2 font-medium">— {quote.ref}</p>
      </div>
    </div>
  );
}
