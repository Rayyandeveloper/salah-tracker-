export function formatGregorianDate(date = new Date()) {
  return date.toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export function formatHijriDate(date = new Date()) {
  try {
    return new Intl.DateTimeFormat("en-US", {
      calendar: "islamic",
      day: "numeric",
      month: "long",
      year: "numeric",
    }).format(date);
  } catch {
    return "Islamic date unavailable";
  }
}

export function getGreeting() {
  const hour = new Date().getHours();
  if (hour < 12) return "Assalamu Alaikum";
  if (hour < 17) return "Assalamu Alaikum";
  return "Assalamu Alaikum";
}

export function getDaysInMonth(year, month) {
  return new Date(year, month + 1, 0).getDate();
}

export function getMonthName(month) {
  return new Date(2000, month, 1).toLocaleString("en-US", { month: "long" });
}
