"use client";

import { useState } from "react";

export default function QazaSection() {
  const [qaza, setQaza] = useState([]);

  const removeQaza = (index) => {
    const updated = qaza.filter((_, i) => i !== index);
    setQaza(updated);
  };

  return (
    <div className="bg-[#121a2a] p-5 rounded-xl mb-6">
      <h2 className="text-lg font-semibold mb-4">
        🕌 Qaza (Missed Prayers)
      </h2>

      {qaza.length === 0 ? (
        <p className="text-gray-500 text-sm">
          No missed prayers 🎉
        </p>
      ) : (
        <div className="space-y-3">
          {qaza.map((item, index) => (
            <div
              key={index}
              className="flex justify-between items-center bg-[#0b1220] p-3 rounded-lg"
            >
              <span className="capitalize text-red-400">
                {item}
              </span>

              <button
                onClick={() => removeQaza(index)}
                className="text-green-400 text-sm"
              >
                Mark Done ✔
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}