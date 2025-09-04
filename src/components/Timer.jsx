import React, { useEffect, useState } from "react";

export default function Timer({ duration = 30, onTimeUp }) {
  const [timeLeft, setTimeLeft] = useState(duration);

  useEffect(() => {
    if (timeLeft === 0) {
      onTimeUp(); // notify parent (Quiz.jsx)
      return;
    }

    const timerId = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timerId); // cleanup
  }, [timeLeft, onTimeUp]);

  return (
    <div className="flex items-center justify-center my-4">
      <div className="bg-gray-800 text-white px-4 py-2 rounded-lg shadow-md">
        ⏳ {timeLeft}s
      </div>
    </div>
  );
}
