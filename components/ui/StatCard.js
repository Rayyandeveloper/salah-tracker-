export default function StatCard({ label, value, icon, color = "brand" }) {
  const colors = {
    brand: "bg-mint text-brand",
    success: "bg-green-50 text-success",
    warning: "bg-orange-50 text-warning",
    danger: "bg-red-50 text-danger",
  };

  return (
    <div className="card p-5 animate-fade-in">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-muted text-sm mb-1">{label}</p>
          <p className="text-2xl font-bold text-foreground">{value}</p>
        </div>
        {icon && (
          <div
            className={`w-10 h-10 rounded-xl flex items-center justify-center text-lg ${colors[color]}`}
          >
            {icon}
          </div>
        )}
      </div>
    </div>
  );
}
