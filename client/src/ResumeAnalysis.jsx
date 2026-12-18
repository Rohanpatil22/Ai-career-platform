import React from "react";
import { ArrowLeft, Check, Lightbulb, RotateCcw, Sparkles, Target, TriangleAlert } from "lucide-react";

function ScoreCard({ label, score, caption, color }) {
  const value = Math.max(0, Math.min(100, Number(score) || 0));

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-7">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.14em] text-slate-500">{label}</p>
          <p className="mt-2 text-sm text-slate-500">{caption}</p>
        </div>
        <div
          className={`grid h-16 w-16 shrink-0 place-items-center rounded-full ${color} text-lg font-bold ring-4 ring-white`}
          style={{ background: `conic-gradient(currentColor ${value}%, #e2e8f0 ${value}% 100%)` }}
        >
          <span className="grid h-12 w-12 place-items-center rounded-full bg-white text-slate-900">{value}</span>
        </div>
      </div>
      <div className="mt-6 h-2 overflow-hidden rounded-full bg-slate-100">
        <div className={`h-full rounded-full ${color}`} style={{ width: `${value}%` }} />
      </div>
      <p className="mt-2 text-right text-xs font-medium text-slate-400">out of 100</p>
    </div>
  );
}

function InsightCard({ title, items, icon: Icon, tone, emptyText, children }) {
  const safeItems = Array.isArray(items) ? items : [];

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-7">
      <div className="mb-5 flex items-center gap-3">
        <span className={`grid h-10 w-10 place-items-center rounded-xl ${tone}`}>
          <Icon size={20} />
        </span>
        <div>
          <h2 className="font-semibold text-slate-900">{title}</h2>
          <p className="text-sm text-slate-500">{safeItems.length ? `${safeItems.length} points to review` : "Nothing to show yet"}</p>
        </div>
      </div>
      {children || (safeItems.length ? (
        <ul className="space-y-3">
          {safeItems.map((item, index) => (
            <li key={`${item}-${index}`} className="flex gap-3 text-sm leading-6 text-slate-700">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-current opacity-70" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      ) : <p className="text-sm leading-6 text-slate-500">{emptyText}</p>)}
    </section>
  );
}

function ResumeAnalysis({ analysisResult = {}, onTryAgain, dismissing = false }) {
  const missingSkills = Array.isArray(analysisResult.missingSkills) ? analysisResult.missingSkills : [];
  const suggestions = Array.isArray(analysisResult.suggestions) ? analysisResult.suggestions : [];

  return (
    <div className="mx-auto max-w-5xl space-y-7 pb-8 text-slate-900">
      <div className="overflow-hidden rounded-3xl bg-gradient-to-br from-slate-950 via-slate-900 to-blue-950 p-7 text-white shadow-xl sm:p-10">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-medium text-blue-100">
              <Sparkles size={14} /> AI resume review
            </div>
            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Your resume, reviewed.</h1>
            <p className="mt-3 max-w-xl text-sm leading-6 text-slate-300 sm:text-base">
              Use these insights to highlight your strengths and make your next application stand out.
            </p>
          </div>
          <button
            type="button"
            onClick={onTryAgain}
            disabled={dismissing}
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-slate-900 shadow transition hover:bg-blue-50 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-slate-900"
          >
            <RotateCcw size={17} /> {dismissing ? "Opening upload…" : "Upload another resume"}
          </button>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <ScoreCard label="Resume score" score={analysisResult.resumeScore} caption="Overall content and presentation" color="text-blue-600 bg-blue-600" />
        <ScoreCard label="ATS score" score={analysisResult.atsScore} caption="Applicant tracking system readiness" color="text-emerald-500 bg-emerald-500" />
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <InsightCard title="Strengths" items={analysisResult.strengths} icon={Check} tone="bg-emerald-50 text-emerald-700" emptyText="No strengths were returned for this review." />
        <InsightCard title="Areas to improve" items={analysisResult.weaknesses} icon={TriangleAlert} tone="bg-amber-50 text-amber-700" emptyText="No improvement areas were returned for this review." />
        <InsightCard title="Skills to consider adding" items={missingSkills} icon={Target} tone="bg-violet-50 text-violet-700" emptyText="No missing skills were identified.">
          {missingSkills.length ? <div className="flex flex-wrap gap-2">{missingSkills.map((skill, index) => <span key={`${skill}-${index}`} className="rounded-full border border-violet-100 bg-violet-50 px-3 py-1.5 text-sm font-medium text-violet-800">{skill}</span>)}</div> : <p className="text-sm leading-6 text-slate-500">No missing skills were identified.</p>}
        </InsightCard>
        <InsightCard title="Suggestions" items={suggestions} icon={Lightbulb} tone="bg-blue-50 text-blue-700" emptyText="No suggestions were returned for this review." />
      </div>

      <button type="button" onClick={onTryAgain} disabled={dismissing} className="mx-auto inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold text-slate-600 transition hover:bg-slate-100 hover:text-slate-900">
        <ArrowLeft size={16} /> Go back and upload again
      </button>
    </div>
  );
}

export default ResumeAnalysis;
