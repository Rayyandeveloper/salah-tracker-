/** Deterministic pseudo-random value (0–max) from a numeric seed — same on server & client */
export function seededValue(seed, max = 100) {
  const x = Math.sin(seed) * 10000;
  return Math.floor((x - Math.floor(x)) * (max + 1));
}

export function getRecentDays(referenceDate = new Date()) {
  const base = new Date(
    referenceDate.getFullYear(),
    referenceDate.getMonth(),
    referenceDate.getDate()
  );

  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date(base);
    d.setDate(base.getDate() - (6 - i));
    const seed = d.getFullYear() * 10000 + (d.getMonth() + 1) * 100 + d.getDate();

    return {
      date: d.getDate(),
      day: d.toLocaleDateString("en-US", { weekday: "short" }),
      completed: seededValue(seed) > 30,
    };
  });
}

export function getCalendarDayStatus(year, month, day) {
  const seed = year * 10000 + (month + 1) * 100 + day;
  const val = seededValue(seed);

  if (val > 60) return "all";
  if (val > 30) return "some";
  return "missed";
}

export const DEMO_PRAYER_STATS = [
  { name: "Fajr", completed: 26, total: 30 },
  { name: "Dhuhr", completed: 28, total: 30 },
  { name: "Asr", completed: 24, total: 30 },
  { name: "Maghrib", completed: 27, total: 30 },
  { name: "Isha", completed: 23, total: 30 },
];
