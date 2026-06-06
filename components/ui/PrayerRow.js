export default function PrayerRow({ prayer, checked, onToggle }) {
  return (
    <div
      className={`flex items-center justify-between p-4 rounded-xl transition-all duration-200 ${
        checked ? "bg-mint border border-mint-dark" : "bg-page hover:bg-mint/40 border border-transparent"
      }`}
    >
      <div className="flex items-center gap-4">
        <span className="text-2xl w-8 text-center">{prayer.icon}</span>
        <div>
          <p className="font-semibold text-foreground capitalize">{prayer.name}</p>
          <p className="text-sm text-muted">{prayer.time}</p>
        </div>
      </div>
      <input
        type="checkbox"
        checked={checked}
        onChange={onToggle}
        className="prayer-checkbox"
        aria-label={`Mark ${prayer.name} as completed`}
      />
    </div>
  );
}
