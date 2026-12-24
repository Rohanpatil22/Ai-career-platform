import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, CheckCircle2, ClipboardCheck, MessageSquare, RefreshCw, Sparkles, FileUser } from "lucide-react";
import { Link } from "react-router-dom";
import api from "./services/api.js";

const primary = "inline-flex items-center justify-center gap-2 rounded-xl bg-blue-700 px-5 py-3 text-sm font-bold text-white transition hover:bg-blue-800 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60";
const secondary = "inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-blue-500";

function MockInterview() {
  const [stage, setStage] = useState("loading");
  const [attempt, setAttempt] = useState(0);
  const [needsResume, setNeedsResume] = useState(false);
  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState([]);
  const [index, setIndex] = useState(0);
  const [result, setResult] = useState(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [confirmExit, setConfirmExit] = useState(false);
  const request = useRef(null);

  useEffect(() => () => request.current?.abort(), []);

  useEffect(() => {
    const controller = new AbortController();
    api.post("/interviews/questions", {}, { signal: controller.signal })
      .then(({ data }) => {
        if (controller.signal.aborted) return;
        setQuestions(data.questions);
        setAnswers(data.questions.map(() => ""));
        setIndex(0);
        setStage("practice");
      })
      .catch((err) => {
        if (controller.signal.aborted) return;
        setNeedsResume(err.response?.data?.code === "RESUME_REQUIRED");
        setError(err.response?.data?.message || "Could not generate interview questions. Please try again.");
        setStage("error");
      });
    return () => controller.abort();
  }, [attempt]);

  async function post(path, data) {
    request.current?.abort();
    const controller = new AbortController();
    request.current = controller;
    setBusy(true);
    setError("");
    try {
      return (await api.post(path, data, { signal: controller.signal })).data;
    } catch (err) {
      if (!controller.signal.aborted) setError(err.response?.data?.message || "Something went wrong. Please try again.");
      return null;
    } finally {
      if (!controller.signal.aborted) setBusy(false);
    }
  }

  async function next(event) {
    event.preventDefault();
    if (busy || !answers[index]?.trim()) return;
    if (index < questions.length - 1) {
      setIndex(index + 1);
      return;
    }
    const data = await post("/interviews/feedback", {
      role: "Resume-based interview", type: "Mixed",
      answers: questions.map((item, i) => ({ question: item.question, answer: answers[i].trim() })),
    });
    if (data) {
      setResult(data);
      setStage("results");
    }
  }

  function reset() {
    setStage("loading");
    setQuestions([]);
    setAnswers([]);
    setResult(null);
    setError("");
    setConfirmExit(false);
    setNeedsResume(false);
    setAttempt((n) => n + 1);
  }

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <section className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-blue-700 via-blue-700 to-indigo-900 px-6 py-8 text-white shadow-lg sm:px-9">
        <div className="pointer-events-none absolute -right-12 -top-20 h-56 w-56 rounded-full border-[34px] border-white/10" />
        <div className="relative">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-semibold"><Sparkles size={14} /> Interview practice</span>
          <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">Mock interview</h2>
          <p className="mt-2 max-w-xl text-sm leading-6 text-blue-100 sm:text-base">Practice questions based on your latest saved resume and get feedback on your written answers.</p>
        </div>
      </section>

      {error && <div role="alert" className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800">{error}</div>}

      {stage === "loading" && (
        <section role="status" className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
          <p className="font-semibold text-slate-900">Preparing your interview…</p>
          <p className="mt-2 text-sm text-slate-500">The interview agent is creating questions from your latest saved resume.</p>
        </section>
      )}

      {stage === "error" && (
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          {needsResume ? (
            <Link to="/dashboard/resume" className={primary}><FileUser size={17} /> Upload resume</Link>
          ) : (
            <button type="button" className={primary} onClick={reset}><RefreshCw size={17} /> Try again</button>
          )}
        </section>
      )}

      {stage === "practice" && (
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-2 text-sm font-semibold text-blue-700">
            <span>Question {index + 1} of {questions.length}</span>
            <span className="text-slate-500">Resume-based practice</span>
          </div>
          <div role="progressbar" aria-label="Interview progress" aria-valuemin={0} aria-valuemax={questions.length} aria-valuenow={index + 1} className="mt-3 h-2 overflow-hidden rounded-full bg-slate-100">
            <div className="h-full rounded-full bg-blue-600 transition-all" style={{ width: `${(index + 1) / questions.length * 100}%` }} />
          </div>
          <span className="mt-6 inline-flex items-center gap-2 rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700"><MessageSquare size={14} /> {questions[index].topic}</span>
          <h3 className="mt-3 text-xl font-bold leading-8 text-slate-900">{questions[index].question}</h3>
          <form onSubmit={next} className="mt-6">
            <label htmlFor="interview-answer" className="mb-2 block text-sm font-semibold text-slate-700">Your answer</label>
            <textarea id="interview-answer" required maxLength={5000} rows={7} value={answers[index]} onChange={(e) => setAnswers((previous) => previous.map((answer, i) => i === index ? e.target.value : answer))} placeholder="Write your answer here. Include examples where useful." className="w-full resize-y rounded-xl border border-slate-200 px-4 py-3 text-sm leading-6 outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10" />
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
              <button type="button" disabled={busy} className={secondary} onClick={() => index > 0 ? setIndex(index - 1) : setConfirmExit(!confirmExit)}><ArrowLeft size={16} /> {index > 0 ? "Previous" : "Exit session"}</button>
              <button type="submit" disabled={busy || !answers[index]?.trim()} className={primary}>{busy ? "Reviewing answers…" : index === questions.length - 1 ? "Get feedback" : "Next question"} {!busy && <ArrowRight size={16} />}</button>
            </div>
          </form>
          {confirmExit && <div className="mt-4 rounded-xl bg-amber-50 p-4 text-sm text-amber-900"><p>Exit and discard this session?</p><button type="button" onClick={reset} className="mt-2 font-bold underline">Discard session</button><button type="button" onClick={() => setConfirmExit(false)} className="ml-4 font-semibold">Keep practicing</button></div>}
        </section>
      )}

      {stage === "results" && result && (
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <span className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-700"><CheckCircle2 size={17} /> Session complete</span>
              <h3 className="mt-2 text-2xl font-bold text-slate-900">Your interview feedback</h3>
            </div>
            <div className="rounded-2xl bg-blue-50 px-5 py-3 text-center text-blue-800"><p className="text-xs font-semibold">Practice score</p><p className="text-2xl font-bold">{result.score}/100</p></div>
          </div>
          <p className="mt-4 text-sm leading-6 text-slate-600">{result.summary}</p>
          <div className="mt-6 space-y-4">
            {result.feedback.map((item, i) => (
              <article key={i} className="rounded-xl border border-slate-200 p-4">
                <h4 className="flex items-start gap-2 font-bold text-slate-900"><ClipboardCheck size={18} className="mt-0.5 shrink-0 text-blue-700" /> {i + 1}. {questions[i].question}</h4>
                <p className="mt-3 text-sm leading-6 text-slate-600"><strong className="text-emerald-700">Strength</strong> · {item.strength}</p>
                <p className="mt-2 text-sm leading-6 text-slate-600"><strong className="text-blue-700">Improve</strong> · {item.improvement}</p>
              </article>
            ))}
          </div>
          <button type="button" onClick={reset} className={`mt-6 ${primary}`}><RefreshCw size={16} /> Practice again</button>
        </section>
      )}
    </div>
  );
}

export default MockInterview;
