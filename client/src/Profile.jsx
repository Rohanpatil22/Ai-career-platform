import { useEffect, useState } from "react";
import { CalendarDays, FileUser, Mail, ShieldCheck, UserRound, ArrowRight, RefreshCw } from "lucide-react";
import { Link } from "react-router-dom";
import api from "./services/api.js";

function formatDate(value) {
  if (!value) return "Not available";
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? "Not available"
    : new Intl.DateTimeFormat(undefined, { month: "long", day: "numeric", year: "numeric" }).format(date);
}

function Profile() {
  const [user, setUser] = useState(null);
  const [status, setStatus] = useState("loading");
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    api.get("/user/profile", { signal: controller.signal })
      .then(({ data }) => {
        if (controller.signal.aborted) return;
        setUser(data);
        setStatus("ready");
      })
      .catch(() => {
        if (!controller.signal.aborted) setStatus("error");
      });
    return () => controller.abort();
  }, [attempt]);

  if (status === "loading") {
    return <div role="status" className="mx-auto max-w-4xl rounded-2xl border border-slate-200 bg-white p-8 text-slate-600">Loading your profile…</div>;
  }

  if (status === "error") {
    return (
      <div role="alert" className="mx-auto max-w-4xl rounded-2xl border border-slate-200 bg-white p-8">
        <p className="font-semibold text-slate-900">Could not load your profile.</p>
        <button type="button" onClick={() => { setStatus("loading"); setAttempt((n) => n + 1); }} className="mt-4 inline-flex items-center gap-2 rounded-xl bg-blue-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-800">
          <RefreshCw size={16} /> Try again
        </button>
      </div>
    );
  }

  const initials = (user.name || "").trim().split(/\s+/).filter(Boolean).slice(0, 2).map((part) => part[0].toUpperCase()).join("") || "U";
  const details = [
    { label: "Full name", value: user.name, icon: UserRound },
    { label: "Email address", value: user.email, icon: Mail },
    { label: "Member since", value: formatDate(user.createdAt), icon: CalendarDays },
  ];

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <section className="overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-sm">
        <div className="relative h-32 overflow-hidden bg-gradient-to-br from-blue-700 via-blue-700 to-indigo-900 sm:h-40">
          <div className="absolute -right-8 -top-24 h-64 w-64 rounded-full border-[34px] border-white/10" />
          <div className="absolute bottom-0 left-1/3 h-28 w-28 rounded-full bg-cyan-300/15 blur-2xl" />
        </div>
        <div className="relative px-6 pb-7 sm:px-9">
          <div className="-mt-12 flex flex-wrap items-end justify-between gap-4">
            <div className="grid h-24 w-24 place-items-center rounded-3xl border-4 border-white bg-blue-100 text-3xl font-bold text-blue-800 shadow-sm">{initials}</div>
            <span className="mb-1 inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-700"><ShieldCheck size={15} /> Signed in</span>
          </div>
          <h2 className="mt-4 break-words text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">{user.name || "Your profile"}</h2>
          <p className="mt-1 break-all text-sm text-slate-500">{user.email}</p>
        </div>
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <h2 className="text-xl font-bold text-slate-900">Account details</h2>
        <p className="mt-1 text-sm text-slate-500">The information associated with your account.</p>
        <dl className="mt-6 divide-y divide-slate-100">
          {details.map(({ label, value, icon: Icon }) => (
            <div key={label} className="flex items-center gap-4 py-4 first:pt-0 last:pb-0">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-blue-50 text-blue-700"><Icon size={20} /></span>
              <div className="min-w-0">
                <dt className="text-xs font-semibold text-slate-500">{label}</dt>
                <dd className="mt-1 break-words text-sm font-semibold text-slate-900">{value || "Not available"}</dd>
              </div>
            </div>
          ))}
        </dl>
      </section>

      <Link to="/dashboard/resume" className="flex items-center gap-4 rounded-2xl border border-blue-100 bg-blue-50 p-5 text-blue-900 transition hover:bg-blue-100 sm:p-6">
        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-white text-blue-700"><FileUser size={21} /></span>
        <span className="flex-1">
          <span className="block font-bold">Resume review</span>
          <span className="mt-1 block text-sm text-blue-800">Open your resume workspace.</span>
        </span>
        <ArrowRight size={19} />
      </Link>
    </div>
  );
}

export default Profile;
