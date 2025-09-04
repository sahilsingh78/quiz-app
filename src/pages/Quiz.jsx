import React, { useEffect, useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import QuestionCard from "../components/QuestionCard";
import ProgressBar from "../components/ProgressBar";
import Timer from "../components/Timer"; // ✅ import timer
import fallback from "../data/questions.json";

const OPEN_TDB_URL = "https://opentdb.com/api.php?amount=5&type=multiple";

/** fetch with timeout helper */
async function fetchWithTimeout(url, timeout = 8000) {
  const controller = new AbortController();
  const id = setTimeout(() => controller.abort(), timeout);
  try {
    const res = await fetch(url, { signal: controller.signal });
    clearTimeout(id);
    return res;
  } finally {
    clearTimeout(id);
  }
}

/** normalize API results -> our shape */
function normalize(apiResults) {
  return apiResults.map((q) => {
    const options = [...q.incorrect_answers, q.correct_answer];
    // shuffle
    for (let i = options.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [options[i], options[j]] = [options[j], options[i]];
    }
    return {
      question: q.question,
      options,
      correct: q.correct_answer,
    };
  });
}

export default function Quiz() {
  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState([]); 
  const [current, setCurrent] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [btnDisabled, setBtnDisabled] = useState(false);
  const navigate = useNavigate();
  const mounted = useRef(true);

  useEffect(() => {
    mounted.current = true;
    async function load() {
      setLoading(true);
      setError("");
      try {
        const res = await fetchWithTimeout(OPEN_TDB_URL, 8000);
        if (!res || !res.ok) throw new Error("API fetch failed");
        const json = await res.json();
        if (!json.results || !json.results.length)
          throw new Error("No questions from API");
        const normalized = normalize(json.results);
        if (mounted.current) setQuestions(normalized);
      } catch (e) {
        console.warn("API failed, falling back to local questions:", e?.message);
        setQuestions(fallback);
      } finally {
        if (mounted.current) setLoading(false);
      }
    }
    load();
    return () => {
      mounted.current = false;
    };
  }, []);

  useEffect(() => {
    const saved = localStorage.getItem("quiz_state");
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (parsed.questions && parsed.questions.length && parsed.answers) {
          setQuestions(parsed.questions);
          setAnswers(parsed.answers);
          setCurrent(parsed.current || 0);
          setLoading(false);
        }
      } catch {}
    }
  }, []);

  useEffect(() => {
    if (questions.length) {
      const state = { questions, answers, current };
      localStorage.setItem("quiz_state", JSON.stringify(state));
    }
  }, [questions, answers, current]);

  const selectAnswer = (opt) => {
    const newAnswers = [...answers];
    newAnswers[current] = opt;
    setAnswers(newAnswers);
  };

  const goNext = () => {
    if (!answers[current]) return; 
    setBtnDisabled(true);
    setTimeout(() => setBtnDisabled(false), 300);

    if (current < questions.length - 1) {
      setCurrent((c) => c + 1);
    } else {
      localStorage.setItem(
        "quiz_final",
        JSON.stringify({ questions, answers })
      );
      navigate("/results", { state: { questions, answers } });
    }
  };

  const goPrev = () => {
    if (current > 0) setCurrent((c) => c - 1);
  };

  /** ✅ when time is up */
  const handleTimeUp = () => {
    const newAnswers = [...answers];
    if (!newAnswers[current]) {
      newAnswers[current] = null; 
      setAnswers(newAnswers);
    }
    if (current < questions.length - 1) {
      setCurrent((c) => c + 1);
    } else {
      localStorage.setItem(
        "quiz_final",
        JSON.stringify({ questions, answers: newAnswers })
      );
      navigate("/results", { state: { questions, answers: newAnswers } });
    }
  };

  if (loading)
    return <div className="p-8 text-center">Loading questions…</div>;
  if (!questions || !questions.length)
    return <div className="p-8 text-center">No questions found.</div>;

  // ✅ calculate live score
  const liveScore = answers.filter(
    (a, i) => a && a === questions[i]?.correct
  ).length;

  return (
    <div className="max-w-3xl mx-auto p-6 bg-black text-white border border-gray-700 rounded-xl shadow-lg">
      <ProgressBar current={current + 1} total={questions.length} score={liveScore} />

      {/* ✅ Timer resets for each question */}
      <Timer key={current} duration={30} onTimeUp={handleTimeUp} />

      <div className="mt-4">
        <QuestionCard
          data={questions[current]}
          selected={answers[current]}
          onSelect={selectAnswer}
        />
      </div>

      <div className="flex gap-3 mt-6">
        <button
          onClick={goPrev}
          disabled={current === 0}
          className="px-4 py-2 rounded-lg border border-gray-600 bg-gray-800 disabled:opacity-50"
        >
          Previous
        </button>

        <button
          onClick={goNext}
          disabled={!answers[current] || btnDisabled}
          className={`ml-auto px-6 py-2 rounded-lg text-white ${
            answers[current]
              ? "bg-blue-600 hover:bg-blue-700"
              : "bg-gray-600 cursor-not-allowed"
          }`}
        >
          {current === questions.length - 1 ? "Finish" : "Next"}
        </button>
      </div>

      {error && <div className="text-red-400 mt-4">{error}</div>}
    </div>
  );
}
