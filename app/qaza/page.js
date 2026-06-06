"use client";

import { useQaza } from "../context/QazaContext";
import PageHeader from "@/components/ui/PageHeader";
import { PRAYERS } from "@/lib/constants";

export default function QazaPage() {
  const { qaza, removeQaza } = useQaza();

  const getPrayerInfo = (key) => PRAYERS.find((p) => p.key === key) || { name: key, icon: "🕌" };

  return (
    <div className="p-4 lg:p-8 max-w-3xl mx-auto animate-fade-in">
      <PageHeader
        title="Qaza Prayers"
        subtitle="Make up your missed prayers"
      />

      {qaza.length === 0 ? (
        <div className="card p-12 text-center">
          <div className="text-5xl mb-4">🎉</div>
          <h3 className="text-xl font-bold text-foreground mb-2">All caught up!</h3>
          <p className="text-muted">
            No missed prayers to make up. Keep up the great work!
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          <div className="card p-4 bg-mint/50 border border-mint-dark mb-4">
            <p className="text-brand text-sm font-medium">
              {qaza.length} prayer{qaza.length > 1 ? "s" : ""} pending
            </p>
          </div>

          {qaza.map((item, index) => {
            const info = getPrayerInfo(item);
            return (
              <div
                key={index}
                className="card p-4 flex items-center justify-between hover:shadow-lg transition-shadow"
              >
                <div className="flex items-center gap-4">
                  <span className="text-2xl">{info.icon}</span>
                  <div>
                    <p className="font-semibold text-foreground capitalize">{info.name}</p>
                    <p className="text-sm text-danger">Missed prayer</p>
                  </div>
                </div>
                <button
                  onClick={() => removeQaza(index)}
                  className="btn-brand text-sm px-4 py-2"
                >
                  Mark Done ✓
                </button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
