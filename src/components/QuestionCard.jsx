import React from "react";

/** decode HTML entities safely for OpenTDB */
function decodeHtml(html) {
  const txt = document.createElement("textarea");
  txt.innerHTML = html;
  return txt.value;
}

export default function QuestionCard({ data, selected, onSelect }) {
  if (!data) return null; // 🔹 Guard: prevent rendering if data is undefined

  return (
    <div className="p-4 bg-black text-white border-2 border-gray-400 rounded-lg shadow">
      <h2 className="text-lg font-semibold mb-4">
        {decodeHtml(data.question)}
      </h2>
      <div className="grid gap-3">
        {data.options.map((opt, idx) => {
          const decoded = decodeHtml(opt);
          const isSelected = selected === opt;
          return (
            <button
              key={idx}
              onClick={() => onSelect(opt)}
              className={`text-left px-4 py-3 rounded-lg border-2 transition ${
                isSelected
                  ? "bg-blue-600 text-white border-blue-500"
                  : "bg-gray-800 text-gray-200 border-gray-600 hover:bg-gray-700"
              }`}
              aria-pressed={isSelected}
            >
              {decoded}
            </button>
          );
        })}
      </div>
    </div>
  );
}
