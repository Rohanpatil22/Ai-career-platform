import React from "react";
import { ArrowRight, BriefcaseBusiness, Check, FileSearch, FileUser, MessageSquareText, Sparkles, Target } from "lucide-react";
import { Link } from "react-router-dom";

const quickActions = [
  {
    title: "Review your resume",
    description: "Get an ATS score, spot gaps, and find clear ways to improve your resume.",
    link: "/dashboard/resume",
    action: "Analyze resume",
    icon: FileUser,
    accent: "bg-blue-50 text-blue-700",
  },
  {
    title: "Find matching roles",
    description: "Compare your experience with roles that fit your skills and goals.",
    link: "/dashboard/job-match",
    action: "Explore job match",
    icon: BriefcaseBusiness,
    accent: "bg-violet-50 text-violet-700",
  },
  {
    title: "Practice interviews",
    description: "Prepare answers and build confidence before your next interview.",
    link: "/dashboard/mock-interview",
    action: "Start a practice",
    icon: MessageSquareText,
    accent: "bg-emerald-50 text-emerald-700",
  },
];

function DashboardContent() {
  return (
    <div className="mx-auto max-w-6xl space-y-8">
      <section className="relative isolate overflow-hidden rounded-[2rem] bg-gradient-to-br from-blue-700 via-blue-700 to-indigo-800 px-6 py-8 text-white shadow-xl shadow-blue-950/10 sm:px-10 sm:py-10 lg:px-12">
        <div className="absolute -right-16 -top-24 -z-10 h-72 w-72 rounded-full border-[38px] border-white/5" />
        <div className="absolute -bottom-32 right-1/4 -z-10 h-64 w-64 rounded-full bg-cyan-300/10 blur-2xl" />
        <div className="max-w-2xl">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-semibold text-blue-50">
            <Sparkles size={14} /> Your career toolkit
          </div>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-[2.7rem]">Make your next move a strong one.</h2>
          <p className="mt-4 max-w-xl text-sm leading-6 text-blue-100 sm:text-base sm:leading-7">
            Get your application ready, discover roles that fit, and walk into interviews with a plan. Pick a tool to get started.
          </p>
          <Link to="/dashboard/resume" className="mt-7 inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-blue-800 shadow-sm transition hover:-translate-y-0.5 hover:bg-blue-50 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-blue-700">
            Start with your resume <ArrowRight size={17} />
          </Link>
        </div>
      </section>

      <section>
        <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-blue-700">Get moving</p>
            <h2 className="mt-1 text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">Choose your next step</h2>
          </div>
          <p className="text-sm text-slate-500">Three focused tools for your job search</p>
        </div>
        <div className="grid gap-4 lg:grid-cols-3">
          {quickActions.map(({ title, description, link, action, icon: Icon, accent }) => (
            <article key={title} className="group flex min-h-64 flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition duration-200 hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg hover:shadow-slate-900/5">
              <span className={`grid h-12 w-12 place-items-center rounded-2xl ${accent}`}><Icon size={22} /></span>
              <h3 className="mt-5 text-lg font-bold text-slate-900">{title}</h3>
              <p className="mt-2 flex-1 text-sm leading-6 text-slate-500">{description}</p>
              <Link to={link} className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-blue-700 hover:text-blue-900">
                {action}<ArrowRight size={16} className="transition group-hover:translate-x-1" />
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section className="grid gap-4 lg:grid-cols-[1.25fr_0.75fr]">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-7">
          <div className="flex items-start gap-4">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-amber-50 text-amber-700"><Target size={21} /></span>
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.15em] text-slate-500">A simple plan</p>
              <h2 className="mt-1 text-lg font-bold text-slate-900">Build momentum one step at a time</h2>
            </div>
          </div>
          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            {[
              ["01", "Polish", "Make your resume clear and easy to scan."],
              ["02", "Target", "Focus on roles that fit your strengths."],
              ["03", "Prepare", "Practice telling your story with confidence."],
            ].map(([step, title, description]) => (
              <div key={step} className="rounded-xl bg-slate-50 p-4">
                <span className="text-xs font-bold tracking-wider text-blue-700">STEP {step}</span>
                <h3 className="mt-2 text-sm font-bold text-slate-900">{title}</h3>
                <p className="mt-1 text-xs leading-5 text-slate-500">{description}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-7">
          <span className="grid h-11 w-11 place-items-center rounded-xl bg-cyan-50 text-cyan-700"><FileSearch size={21} /></span>
          <h2 className="mt-4 text-lg font-bold text-slate-900">Ready when you are</h2>
          <p className="mt-2 text-sm leading-6 text-slate-500">Start with a recent resume. You’ll get practical feedback you can use before sending your next application.</p>
          <div className="mt-5 flex items-center gap-2 text-xs font-medium text-slate-600"><Check size={15} className="text-emerald-600" /> PDF, DOC, and DOCX supported</div>
          <Link to="/dashboard/resume" className="mt-5 inline-flex items-center gap-2 rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-800">
            Upload a resume <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </div>
  );
}

export default DashboardContent;
