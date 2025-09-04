import React from "react";

export default function ProgressBar({ current, total, score = 0 }) {
  const pct = Math.round((current / total) * 100);

  return (
    <div className="w-full mb-4">
      {/* Progress bar container */}
      <div className="w-full bg-gray-900 border border-gray-700 rounded h-3">
        <div
          className="h-3 rounded bg-blue-500 transition-all duration-300"
          style={{ width: `${pct}%` }}
        />
      </div>

      {/* Labels */}
      <div className="flex justify-between text-sm text-gray-200 mt-2">
        <span>
          Question {current} of {total}
        </span>
        <span>
          Score: {score} / {total}
        </span>
      </div>
    </div>
  );
}
