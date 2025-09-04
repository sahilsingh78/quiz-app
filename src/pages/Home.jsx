import React from "react";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-6 bg-black">
      <div className="w-full max-w-xl bg-black text-white border-2 border-gray-400 rounded-lg shadow-lg p-8 text-center">
        <h1 className="text-4xl font-bold mb-4">Quiz App</h1>
        <p className="text-gray-300 mb-6">
          Build your score — one question at a time.
        </p>

        <div className="flex justify-center">
          {/* ✅ Only Start Quiz button now */}
          <Link
            to="/quiz"
            className="px-6 py-3 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700"
          >
            Start Quiz
          </Link>
        </div>
      </div>
    </div>
  );
}
