"use client";

import { useState } from "react";
import PageHeader from "@/components/ui/PageHeader";
import { getDaysInMonth, getMonthName } from "@/utils/dateUtils";
import { getCalendarDayStatus } from "@/utils/demoData";

function getCalendarDays(year, month) {
  const daysInMonth = getDaysInMonth(year, month);
  const firstDay = new Date(year, month, 1).getDay();
  const days = [];

  for (let i = 0; i < firstDay; i++) days.push(null);
  for (let d = 1; d <= daysInMonth; d++) {
    days.push({
      day: d,
      status: getCalendarDayStatus(year, month, d),
    });
  }
  return days;
}

const STATUS_STYLES = {
  all: "bg-brand text-white",
  some: "bg-warning/20 text-warning border-2 border-warning/40",
  missed: "bg-danger/10 text-danger border-2 border-danger/30",
  empty: "bg-transparent",
};

export default function HistoryPage() {
  const now = new Date();
  const [month, setMonth] = useState(now.getMonth());
  const [year, setYear] = useState(now.getFullYear());
  const [selectedDay, setSelectedDay] = useState(null);

  const calendarDays = getCalendarDays(year, month);

  const prevMonth = () => {
    if (month === 0) {
      setMonth(11);
      setYear(year - 1);
    } else setMonth(month - 1);
  };

  const nextMonth = () => {
    if (month === 11) {
      setMonth(0);
      setYear(year + 1);
    } else setMonth(month + 1);
  };

  return (
    <div className="p-4 lg:p-8 max-w-4xl mx-auto animate-fade-in">
      <PageHeader
        title="Calendar"
        subtitle="Track your prayer history day by day"
      />

      <div className="card p-6">
        {/* Month Navigation */}
        <div className="flex items-center justify-between mb-6">
          <button
            onClick={prevMonth}
            className="w-10 h-10 rounded-xl bg-mint text-brand font-bold hover:bg-mint-dark transition-colors"
          >
            ‹
          </button>
          <h2 className="text-lg font-bold text-foreground">
            {getMonthName(month)} {year}
          </h2>
          <button
            onClick={nextMonth}
            className="w-10 h-10 rounded-xl bg-mint text-brand font-bold hover:bg-mint-dark transition-colors"
          >
            ›
          </button>
        </div>

        {/* Weekday Headers */}
        <div className="grid grid-cols-7 gap-2 mb-2">
          {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => (
            <div key={d} className="text-center text-xs font-semibold text-muted py-2">
              {d}
            </div>
          ))}
        </div>

        {/* Calendar Grid */}
        <div className="grid grid-cols-7 gap-2">
          {calendarDays.map((day, i) => (
            <button
              key={i}
              disabled={!day}
              onClick={() => day && setSelectedDay(day.day)}
              className={`aspect-square rounded-xl flex flex-col items-center justify-center text-sm font-semibold transition-all ${
                day ? STATUS_STYLES[day.status] : STATUS_STYLES.empty
              } ${selectedDay === day?.day ? "ring-2 ring-brand ring-offset-2" : ""} ${
                day ? "hover:scale-105 cursor-pointer" : "cursor-default"
              }`}
            >
              {day && (
                <>
                  <span>{day.day}</span>
                  {day.status === "all" && (
                    <span className="w-1.5 h-1.5 rounded-full bg-mint mt-0.5" />
                  )}
                </>
              )}
            </button>
          ))}
        </div>

        {/* Legend */}
        <div className="flex flex-wrap gap-4 mt-6 pt-4 border-t border-gray-100">
          {[
            { label: "All completed", style: "bg-brand", dot: true },
            { label: "Some missed", style: "bg-warning/30 border border-warning/50" },
            { label: "Missed", style: "bg-danger/20 border border-danger/40" },
          ].map((item) => (
            <div key={item.label} className="flex items-center gap-2 text-sm text-muted">
              <div className={`w-4 h-4 rounded ${item.style}`} />
              <span>{item.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Day Detail Panel */}
      {selectedDay && (
        <div className="card p-6 mt-6 animate-fade-in">
          <h3 className="font-bold text-foreground mb-4">
            {getMonthName(month)} {selectedDay}, {year}
          </h3>
          <div className="space-y-3">
            {["Fajr", "Dhuhr", "Asr", "Maghrib", "Isha"].map((prayer) => (
              <div
                key={prayer}
                className="flex items-center justify-between p-3 bg-page rounded-xl"
              >
                <span className="font-medium capitalize">{prayer}</span>
                <input type="checkbox" className="prayer-checkbox" defaultChecked />
              </div>
            ))}
          </div>
          <textarea
            placeholder="Add a note for this day..."
            className="w-full mt-4 p-3 rounded-xl border border-gray-200 bg-page text-sm resize-none focus:outline-none focus:ring-2 focus:ring-brand/30"
            rows={3}
          />
          <button className="mt-4 w-full py-3 bg-brand text-white font-semibold rounded-xl hover:bg-brand-dark transition-colors">
            Save
          </button>
        </div>
      )}
    </div>
  );
}
