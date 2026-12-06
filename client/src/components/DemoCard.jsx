import { useEffect, useState } from "react";
import { Sparkles, CalendarClock } from "lucide-react";

const samples = [
  {
    title: "Prepare for DBMS semester exam",
    priority: "high",
    deadline: "in 3 days",
    reason: "Exam is close and 6 chapters are pending, so this needs to start today.",
  },
  {
    title: "Submit internship application",
    priority: "medium",
    deadline: "in 7 days",
    reason: "There is a week left, so it is not urgent yet but should not be delayed.",
  },
  {
    title: "Fix login bug before the demo",
    priority: "high",
    deadline: "in 1 day",
    reason: "A blocking bug right before a demo needs immediate attention.",
  },
  {
    title: "Organize old notes and photos",
    priority: "low",
    deadline: "in 3 weeks",
    reason: "A housekeeping task with no deadline pressure, safe to do later.",
  },
];

const badge = {
  high: "bg-red-100 text-red-700",
  medium: "bg-amber-100 text-amber-700",
  low: "bg-green-100 text-green-700",
};

const INTERVAL_MS = 1750;

export default function DemoCard() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % samples.length);
    }, INTERVAL_MS);
    return () => clearInterval(id);
  }, [paused]);

  const s = samples[index];

  return (
    <div
      className="mt-14 max-w-md mx-auto"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* wrapper carries the slide + glow animation, card inside keeps its own shadow */}
      <div key={index} className="card-in rounded-2xl">
        <div className="min-h-[170px] text-left bg-white rounded-2xl border border-slate-200 shadow-xl p-5">
          <div className="flex items-start justify-between gap-3">
            <h3 className="font-semibold text-slate-800">{s.title}</h3>
            <span
              className={`text-xs font-semibold px-2.5 py-1 rounded-full capitalize ${badge[s.priority]}`}
            >
              {s.priority}
            </span>
          </div>
          <p className="mt-3 flex items-center gap-1.5 text-sm text-slate-500">
            <CalendarClock size={16} /> Suggested deadline: {s.deadline}
          </p>
          <p className="mt-3 text-xs bg-indigo-50 text-indigo-700 rounded-lg px-3 py-2 flex gap-2">
            <Sparkles size={14} className="shrink-0 mt-0.5" />
            {s.reason}
          </p>
        </div>
      </div>

      <div className="mt-4 flex items-center justify-center gap-2">
        {samples.map((_, i) => (
          <button
            key={i}
            onClick={() => setIndex(i)}
            aria-label={`Show example ${i + 1}`}
            className={`h-2 rounded-full transition-all duration-300 ${
              i === index ? "w-6 bg-indigo-600" : "w-2 bg-slate-300 hover:bg-slate-400"
            }`}
          />
        ))}
      </div>

      <p className="mt-3 text-center text-xs text-slate-400">
        Sample tasks. Add your own to see real AI analysis.
      </p>
    </div>
  );
}