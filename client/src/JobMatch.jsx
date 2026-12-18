import { useEffect, useState } from "react";
import { ArrowRight, BriefcaseBusiness, ExternalLink, MapPin, Search, Sparkles } from "lucide-react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import api from "./services/api.js";

const EMPTY_SEARCH = { q: "", city: "", state: "", work_mode: "", job_type: "", experience_years: "", min_monthly_pay: "", posted_within_days: "", fresher: false };
const MODES = ["remote", "hybrid", "onsite"];
const TYPES = ["full-time", "part-time", "internship", "contract", "temporary"];
const fieldClass = "w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-800 outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10";

function formatLabel(value) {
  return value ? value.replace(/-/g, " ").replace(/\b\w/g, (letter) => letter.toUpperCase()) : "";
}

function formatDate(value) {
  const date = new Date(value);
  return value && !Number.isNaN(date.getTime())
    ? new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "short", year: "numeric", timeZone: "Asia/Kolkata" }).format(date) : "";
}

function JobCard({ job }) {
  return (
    <article className="flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-blue-200 hover:shadow-md">
      <span className="grid h-11 w-11 place-items-center rounded-xl bg-blue-50 text-blue-700"><BriefcaseBusiness size={21} /></span>
      <h2 className="mt-4 text-lg font-bold leading-snug text-slate-900">{job.title}</h2>
      <p className="mt-1 text-sm font-medium text-slate-600">{job.company}</p>
      <div className="mt-4 flex flex-wrap gap-2 text-xs font-medium text-slate-600">
        <span className="inline-flex items-center gap-1 rounded-lg bg-slate-100 px-2.5 py-1.5"><MapPin size={14} /> {job.location}</span>
        {[job.workMode, job.type, job.experience].filter(Boolean).map((value, index) => <span key={`${value}-${index}`} className="rounded-lg bg-slate-100 px-2.5 py-1.5">{formatLabel(value)}</span>)}
      </div>
      {job.salary && <p className="mt-3 text-sm font-semibold text-slate-700">{job.salary}</p>}
      <p className="mt-4 flex-1 text-sm leading-6 text-slate-500">{job.summary}</p>
      {job.matchReason && <div className="mt-4 rounded-xl bg-blue-50 p-3 text-sm leading-6 text-blue-900"><p className="font-bold">Why this matches</p><p>{job.matchReason}</p></div>}
      {job.matchedSkills?.length > 0 && <div className="mt-4 flex flex-wrap gap-1.5">{job.matchedSkills.map((skill) => <span key={skill} className="rounded-full bg-blue-50 px-2.5 py-1 text-xs font-semibold text-blue-700">{skill}</span>)}</div>}
      <div className="mt-5 border-t border-slate-100 pt-4">
        <p className="text-xs text-slate-500">{formatDate(job.publishedAt) || "Listing"} · JobsForce India</p>
        <div className="mt-3 flex flex-wrap gap-4 text-sm font-bold text-blue-700">
          <a href={job.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 hover:text-blue-900">View job <ExternalLink size={15} /></a>
          {job.applyUrl && <a href={job.applyUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 hover:text-blue-900">Apply <ArrowRight size={15} /></a>}
        </div>
      </div>
    </article>
  );
}

function JobGrid({ jobs }) {
  return jobs.length ? <div className="grid gap-4 lg:grid-cols-2 xl:grid-cols-3">{jobs.map((job) => <JobCard key={job.id} job={job} />)}</div>
    : <p className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center text-sm text-slate-600">No suitable listings found. Try again later or use Search jobs.</p>;
}

function SearchJobs({ active }) {
  const [draft, setDraft] = useState(EMPTY_SEARCH);
  const [search, setSearch] = useState(EMPTY_SEARCH);
  const [page, setPage] = useState(1);
  const [attempt, setAttempt] = useState(0);
  const [data, setData] = useState(null);
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!active) return;
    const controller = new AbortController();
    const params = Object.fromEntries(Object.entries({ ...search, page }).filter(([, value]) => value !== "" && value !== false));
    api.get("/jobs/search", { params, signal: controller.signal })
      .then(({ data: result }) => {
        if (controller.signal.aborted) return;
        setData(result);
        setJobs((previous) => [...new Map((page === 1 ? result.jobs : [...previous, ...result.jobs]).map((job) => [job.id, job])).values()]);
        setError("");
      })
      .catch((err) => { if (!controller.signal.aborted) setError(err.response?.data?.message || "Could not load JobsForce India listings."); })
      .finally(() => { if (!controller.signal.aborted) setLoading(false); });
    return () => controller.abort();
  }, [active, search, page, attempt]);

  const runSearch = (nextSearch) => { setJobs([]); setData(null); setError(""); setLoading(true); setPage(1); setSearch({ ...nextSearch }); };
  const update = (key, value) => setDraft((previous) => ({ ...previous, [key]: value }));

  return <div className="space-y-6">
    <form onSubmit={(event) => { event.preventDefault(); runSearch(draft); }} className="space-y-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
      <h2 className="font-bold text-slate-900">Search filters</h2>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <label className="space-y-1.5 sm:col-span-2"><span className="text-xs font-semibold text-slate-600">Role or skill</span><input maxLength={200} value={draft.q} onChange={(e) => update("q", e.target.value)} placeholder="e.g. React developer" className={fieldClass} /></label>
        <label className="space-y-1.5"><span className="text-xs font-semibold text-slate-600">City</span><input maxLength={80} value={draft.city} onChange={(e) => update("city", e.target.value)} placeholder="e.g. Pune" className={fieldClass} /></label>
        <label className="space-y-1.5"><span className="text-xs font-semibold text-slate-600">State or region</span><input maxLength={80} value={draft.state} onChange={(e) => update("state", e.target.value)} placeholder="e.g. Maharashtra" className={fieldClass} /></label>
        <label className="space-y-1.5"><span className="text-xs font-semibold text-slate-600">Work mode</span><select value={draft.work_mode} onChange={(e) => update("work_mode", e.target.value)} className={fieldClass}><option value="">All modes</option>{MODES.map((mode) => <option key={mode} value={mode}>{formatLabel(mode)}</option>)}</select></label>
        <label className="space-y-1.5"><span className="text-xs font-semibold text-slate-600">Job type</span><select value={draft.job_type} onChange={(e) => update("job_type", e.target.value)} className={fieldClass}><option value="">All types</option>{TYPES.map((type) => <option key={type} value={type}>{formatLabel(type)}</option>)}</select></label>
        <label className="space-y-1.5"><span className="text-xs font-semibold text-slate-600">Experience in years</span><input type="number" min="0" max="50" step="0.5" value={draft.experience_years} onChange={(e) => update("experience_years", e.target.value)} placeholder="e.g. 2" className={fieldClass} /></label>
        <label className="space-y-1.5"><span className="text-xs font-semibold text-slate-600">Minimum monthly pay (₹)</span><input type="number" min="0" max="10000000" step="1" value={draft.min_monthly_pay} onChange={(e) => update("min_monthly_pay", e.target.value)} placeholder="e.g. 25000" className={fieldClass} /></label>
        <label className="space-y-1.5"><span className="text-xs font-semibold text-slate-600">Posted within</span><select value={draft.posted_within_days} onChange={(e) => update("posted_within_days", e.target.value)} className={fieldClass}><option value="">Any time</option>{[1, 3, 7, 14, 30].map((days) => <option key={days} value={days}>{days} {days === 1 ? "day" : "days"}</option>)}</select></label>
      </div>
      <div className="flex flex-wrap items-center gap-4">
        <label className="inline-flex items-center gap-2 text-sm font-medium text-slate-600"><input type="checkbox" checked={draft.fresher} onChange={(e) => update("fresher", e.target.checked)} className="accent-blue-700" /> Fresher friendly</label>
        <button type="submit" className="inline-flex items-center gap-2 rounded-xl bg-blue-700 px-5 py-2.5 text-sm font-bold text-white hover:bg-blue-800"><Search size={16} /> Search jobs</button>
        <button type="button" onClick={() => { setDraft(EMPTY_SEARCH); runSearch(EMPTY_SEARCH); }} className="text-sm font-semibold text-slate-600 hover:text-blue-700">Reset</button>
      </div>
    </form>
    {data?.notes?.length > 0 && <p className="rounded-xl bg-amber-50 p-4 text-sm text-amber-900">{data.notes.join(" ")}</p>}
    {error && <div role="alert" className="rounded-xl bg-red-50 p-4 text-sm text-red-800">{error} <button type="button" onClick={() => { setError(""); setLoading(true); setAttempt((n) => n + 1); }} className="font-bold underline">Try again</button></div>}
    {data && <><div className="flex items-end justify-between"><h2 className="text-xl font-bold">Job listings</h2><p className="text-sm text-slate-500">{jobs.length} loaded</p></div><JobGrid jobs={jobs} /></>}
    {loading && <p role="status" className="rounded-xl bg-white p-5 text-sm text-slate-600">Loading job listings…</p>}
    {data?.hasMore && !loading && !error && <div className="text-center"><button type="button" onClick={() => { setLoading(true); setPage((n) => n + 1); }} className="rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-bold text-blue-700 shadow-sm">Show more jobs</button></div>}
  </div>;
}

function MatchingJobs({ data, onData }) {
  const [attempt, setAttempt] = useState(0);
  const [loading, setLoading] = useState(!data);
  const [error, setError] = useState(null);
  useEffect(() => {
    if (data) return;
    const controller = new AbortController();
    setLoading(true);
    api.post("/jobs/matches", {}, { signal: controller.signal })
      .then(({ data: result }) => { if (!controller.signal.aborted) onData(result); })
      .catch((err) => {
        if (!controller.signal.aborted) setError({ message: err.response?.data?.message || "Could not find matching jobs.", needsResume: err.response?.data?.code === "RESUME_REQUIRED" });
      })
      .finally(() => { if (!controller.signal.aborted) setLoading(false); });
    return () => controller.abort();
  }, [data, onData, attempt]);

  return <section className="space-y-5">
    <div><p className="text-xs font-bold uppercase tracking-[0.16em] text-blue-700">Resume recommendations</p><h2 className="mt-1 text-xl font-bold">Matching jobs</h2></div>
    {loading && !data && <p role="status" className="rounded-xl bg-white p-5 text-sm text-slate-600">Analyzing your resume and searching for jobs…</p>}
    {error && !data && <div role="alert" className="rounded-xl bg-red-50 p-4 text-sm text-red-800">{error.message} {error.needsResume
      ? <Link to="/dashboard/resume" className="font-bold underline">Upload resume</Link>
      : <button type="button" onClick={() => { setError(null); setAttempt((n) => n + 1); }} className="font-bold underline">Try again</button>}</div>}
    {data && <><JobGrid jobs={data.jobs} /><button type="button" onClick={() => { setError(null); onData(null); setAttempt((n) => n + 1); }} className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-bold text-blue-700">Refresh matches</button></>}
  </section>;
}

function JobMatch({ publicView = false }) {
  const [params, setParams] = useSearchParams();
  const navigate = useNavigate();
  const [matchData, setMatchData] = useState(null);
  const tab = params.get("tab") === "matches" && !publicView ? "matches" : "search";
  const selectTab = (next) => {
    if (next === "matches" && publicView) { navigate("/dashboard/job-match?tab=matches"); return; }
    setParams(next === "matches" ? { tab: "matches" } : {});
  };
  return <div className="mx-auto max-w-6xl space-y-6 pb-8 text-slate-900">
    <section className="rounded-3xl bg-gradient-to-br from-slate-950 via-blue-950 to-indigo-900 p-7 text-white shadow-lg sm:p-10">
      <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-semibold text-blue-100"><Sparkles size={14} /> JobsForce India</span>
      <h1 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">Find your next role in India.</h1>
      <p className="mt-3 text-sm leading-6 text-slate-300 sm:text-base">Search openings or find recommendations based on your saved resume.</p>
    </section>
    <div className="flex gap-2 rounded-2xl border border-slate-200 bg-white p-2 shadow-sm" aria-label="Job discovery mode">
      {[ ["search", "Search jobs", Search], ["matches", "Matching jobs", Sparkles] ].map(([key, label, Icon]) => <button key={key} type="button" aria-pressed={tab === key} onClick={() => selectTab(key)} className={`inline-flex flex-1 items-center justify-center gap-2 rounded-xl px-3 py-3 text-sm font-bold transition ${tab === key ? "bg-blue-700 text-white" : "text-slate-600 hover:bg-slate-100"}`}><Icon size={17} /> {label}</button>)}
    </div>
    <div hidden={tab !== "search"}><SearchJobs active={tab === "search"} /></div>
    {tab === "matches" && <MatchingJobs data={matchData} onData={setMatchData} />}
  </div>;
}

export default JobMatch;
