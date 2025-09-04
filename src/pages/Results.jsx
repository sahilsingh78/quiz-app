import React from "react";
import { useLocation, useNavigate } from "react-router-dom";

/** decode HTML entities */
function decodeHtml(html) {
  const txt = document.createElement("textarea");
  txt.innerHTML = html;
  return txt.value;
}

export default function Results() {
  const location = useLocation();
  const navigate = useNavigate();

  // try location.state first, then try localStorage fallback
  const fromState = location.state;
  let questions = [];
  let answers = [];

  if (fromState && fromState.questions && fromState.questions.length) {
    questions = fromState.questions;
    answers = fromState.answers || [];
  } else {
    try {
      const saved = JSON.parse(localStorage.getItem("quiz_final") || "null");
      const rawState = JSON.parse(localStorage.getItem("quiz_state") || "null");
      if (saved && saved.questions) {
        questions = saved.questions;
        answers = saved.answers || [];
      } else if (rawState && rawState.questions) {
        questions = rawState.questions;
        answers = rawState.answers || [];
      }
    } catch (e) {
      // ignore
    }
  }

  const score = questions.reduce(
    (acc, q, i) => (answers[i] === q.correct ? acc + 1 : acc),
    0
  );

  const restart = () => {
    localStorage.removeItem("quiz_final");
    localStorage.removeItem("quiz_state");
    navigate("/", { replace: true });
  };

  if (!questions.length) {
    return (
      <div className="p-8 text-center text-white">
        <p>No results available. Try taking the quiz again.</p>
        <button
          onClick={restart}
          className="mt-4 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded"
        >
          Back
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto p-6">
      <div className="bg-black text-white border-2 border-gray-400 rounded-lg shadow-lg p-6">
        <h1 className="text-2xl font-bold mb-4">
          You scored {score} / {questions.length}
        </h1>

        <div className="space-y-4">
          {questions.map((q, i) => {
            const user = answers[i];
            const correct = q.correct;
            const isCorrect = user === correct;
            return (
              <div
                key={i}
                className="p-4 rounded-lg border border-gray-600 bg-gray-900"
              >
                <div className="font-medium mb-2">
                  {decodeHtml(q.question)}
                </div>
                <div>
                  <div>
                    Your answer:{" "}
                    <span
                      className={
                        isCorrect ? "text-green-400" : "text-red-400"
                      }
                    >
                      {user ? decodeHtml(user) : <em>Not answered</em>}
                    </span>
                  </div>
                  {!isCorrect && (
                    <div>
                      Correct answer:{" "}
                      <span className="text-green-400">
                        {decodeHtml(correct)}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-6 flex gap-3">
          <button
            onClick={restart}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded"
          >
            Restart Quiz
          </button>
          <button
            onClick={() => navigate("/quiz")}
            className="px-4 py-2 border border-gray-400 rounded bg-gray-800 text-white hover:bg-gray-700"
          >
            Take Again
          </button>
        </div>
      </div>
    </div>
  );
}
