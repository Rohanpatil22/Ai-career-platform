import { ArrowRight, ArrowUpRight, BarChart3, BriefcaseBusiness, Check, CheckCircle2, FileCheck2, FileSearch, Layers3, MapPin, Search, Sparkles, Target } from "lucide-react";
import { Link } from "react-router-dom";

const features = [
  {
    icon: FileCheck2, number: "01", title: "Resume review",
    description: "See your resume and ATS scores, understand your strengths, and get practical suggestions for improvement.",
    link: "/signup", action: "Review your resume", tone: "bg-blue-100 text-blue-700",
  },
  {
    icon: Search, number: "02", title: "Job search",
    description: "Explore openings across India and narrow your search by role, location, experience, and work mode.",
    link: "/job-match", action: "Browse jobs", tone: "bg-violet-100 text-violet-700",
  },
  {
    icon: Target, number: "03", title: "Matching jobs",
    description: "Use your saved resume to discover relevant openings with a clear explanation of each match.",
    link: "/dashboard/job-match?tab=matches", action: "Find your matches", tone: "bg-emerald-100 text-emerald-700",
  },
];

const steps = [
  ["Create your account", "Set up your workspace and upload your latest resume."],
  ["Review your feedback", "Explore your scores and the changes that can strengthen your application."],
  ["Find your next role", "Search openings or get recommendations based on your resume."],
];

function WorkspacePreview() {
  return (
    <div className="relative mx-auto w-full max-w-[550px] px-2 pb-8 pt-4 sm:px-5 sm:pb-12">
      <div className="absolute inset-0 rounded-[2.5rem] bg-blue-200/40 blur-3xl" />
      <div className="relative overflow-hidden rounded-[1.7rem] border border-white bg-white shadow-[0_24px_70px_-25px_rgba(37,70,150,0.35)] ring-1 ring-blue-100">
        <div className="flex items-center justify-between border-b border-slate-100 bg-slate-50/80 px-5 py-3.5">
          <div className="flex gap-1.5"><span className="h-2 w-2 rounded-full bg-rose-300" /><span className="h-2 w-2 rounded-full bg-amber-300" /><span className="h-2 w-2 rounded-full bg-emerald-300" /></div>
          <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-slate-400">Workspace preview</span>
          <Layers3 size={15} className="text-slate-400" />
        </div>
        <div className="p-5 sm:p-7">
          <div className="flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-blue-50 text-blue-700"><FileSearch size={20} /></span>
            <div><p className="text-sm font-bold text-slate-900">Resume review</p><p className="text-xs text-slate-500">Sample analysis</p></div>
            <CheckCircle2 size={18} className="ml-auto text-emerald-500" />
          </div>
          <div className="mt-6 grid grid-cols-[auto_1fr] items-center gap-4 rounded-2xl border border-blue-100 bg-blue-50/60 p-4 sm:gap-5 sm:p-5">
            <div className="grid h-[76px] w-[76px] place-items-center rounded-full sm:h-24 sm:w-24" style={{ background: "conic-gradient(#2563eb 0 86%, #dbeafe 86% 100%)" }}>
              <div className="grid h-[60px] w-[60px] place-items-center rounded-full bg-white text-2xl font-extrabold tracking-tight text-slate-900 sm:h-[76px] sm:w-[76px] sm:text-3xl">86</div>
            </div>
            <div><p className="text-xs font-bold uppercase tracking-wider text-blue-700">Resume score</p><p className="mt-1 text-base font-bold text-slate-900 sm:text-lg">Ready to refine</p><p className="mt-1 text-xs leading-5 text-slate-500">See what’s working and what to improve.</p></div>
          </div>
          <div className="mt-5">
            <div className="flex items-center gap-2 text-sm font-bold text-slate-800"><BarChart3 size={16} className="text-blue-600" /> Skills identified</div>
            <div className="mt-3 flex flex-wrap gap-2">{["React", "TypeScript", "SQL"].map((skill) => <span key={skill} className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-semibold text-slate-600">{skill}</span>)}</div>
          </div>
        </div>
      </div>
      <div className="relative ml-auto mt-3 flex w-[92%] items-center gap-3 rounded-2xl border border-white bg-slate-950 p-4 text-white shadow-[0_16px_35px_-15px_rgba(15,23,42,0.5)] sm:-mt-1 sm:-mr-3 sm:w-[82%]">
        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-emerald-400/15 text-emerald-300"><BriefcaseBusiness size={20} /></span>
        <div className="min-w-0"><p className="text-[10px] font-bold uppercase tracking-[0.16em] text-emerald-300">Example match</p><p className="mt-1 truncate text-sm font-bold">Frontend Developer</p><p className="mt-0.5 flex items-center gap-1 text-xs text-slate-400"><MapPin size={12} /> Pune, India</p></div>
        <Check size={18} className="ml-auto shrink-0 text-emerald-300" />
      </div>
    </div>
  );
}

function LandingPage() {
  return (
    <main className="bg-[#f8faff] text-slate-900">
      <section className="relative isolate overflow-hidden border-b border-blue-100 bg-gradient-to-br from-white via-[#f3f7ff] to-[#e4edff]">
        <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-0 -z-10 w-full opacity-40 lg:w-1/2" style={{ backgroundImage: "linear-gradient(#cbdafa 1px, transparent 1px), linear-gradient(90deg, #cbdafa 1px, transparent 1px)", backgroundSize: "36px 36px", maskImage: "linear-gradient(to bottom, transparent, black 25%, black 75%, transparent)" }} />
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-5 py-14 sm:px-8 sm:py-20 lg:grid-cols-[1fr_0.95fr] lg:gap-10 lg:px-10 lg:py-24">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white/80 px-3.5 py-2 text-xs font-bold text-blue-700 shadow-sm">
              <Sparkles size={15} /> Your AI career workspace
            </div>
            <h1 className="mt-6 text-5xl font-extrabold leading-[1.04] tracking-[-0.045em] text-slate-950 sm:text-6xl lg:text-[4.6rem]">
              Your next role <span className="text-blue-700">starts here.</span>
            </h1>
            <p className="mt-5 max-w-xl text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">
              Strengthen your resume, discover opportunities across India, and find roles that fit your experience in one career workspace.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/signup" className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-700 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-blue-700/20 transition hover:-translate-y-0.5 hover:bg-blue-800 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2">Get started <ArrowRight size={18} /></Link>
              <Link to="/job-match" className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white/90 px-6 py-3.5 text-sm font-bold text-slate-700 shadow-sm transition hover:border-blue-300 hover:text-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"><Search size={17} /> Browse jobs</Link>
            </div>
            <div className="mt-8 flex flex-wrap gap-x-5 gap-y-2 text-xs font-semibold text-slate-500 sm:text-sm">
              {["Resume feedback", "Jobs across India", "Personalized matches"].map((item) => <span key={item} className="inline-flex items-center gap-1.5"><CheckCircle2 size={15} className="text-blue-600" /> {item}</span>)}
            </div>
          </div>
          <WorkspacePreview />
        </div>
      </section>

      <section id="features" className="scroll-mt-24 bg-white px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-700">Career tools</p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">Everything you need to move forward.</h2>
            <p className="mt-3 text-base leading-7 text-slate-600">Take the next step with tools built around your resume and your job search.</p>
          </div>
          <div className="mt-9 grid gap-4 md:grid-cols-3">
            {features.map(({ icon: Icon, number, title, description, link, action, tone }) => (
              <article key={title} className="group flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg hover:shadow-blue-900/5 sm:p-7">
                <div className="flex items-start justify-between"><span className={`grid h-12 w-12 place-items-center rounded-2xl ${tone}`}><Icon size={23} /></span><span className="text-xs font-bold tracking-wider text-slate-300">{number}</span></div>
                <h3 className="mt-6 text-xl font-bold text-slate-900">{title}</h3>
                <p className="mt-2 flex-1 text-sm leading-6 text-slate-600">{description}</p>
                <Link to={link} className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-blue-700 hover:text-blue-900">{action} <ArrowUpRight size={16} className="transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" /></Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="how-it-works" className="scroll-mt-24 px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
        <div className="mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-slate-950 px-6 py-8 text-white shadow-xl sm:px-10 sm:py-12 lg:px-12">
          <div className="max-w-2xl"><p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-300">How it works</p><h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">A clearer path to your next role.</h2></div>
          <div className="mt-8 grid gap-3 md:grid-cols-3">
            {steps.map(([title, description], index) => <div key={title} className="rounded-2xl border border-white/10 bg-white/[0.05] p-5 sm:p-6"><span className="grid h-9 w-9 place-items-center rounded-xl bg-blue-600 text-sm font-extrabold text-white">0{index + 1}</span><h3 className="mt-4 font-bold text-white">{title}</h3><p className="mt-2 text-sm leading-6 text-slate-300">{description}</p></div>)}
          </div>
          <Link to="/signup" className="mt-7 inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-slate-900 transition hover:bg-blue-50">Create your workspace <ArrowRight size={17} /></Link>
        </div>
      </section>

      <footer className="border-t border-slate-200 bg-white px-5 py-6 sm:px-8 lg:px-10">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 text-sm text-slate-500"><Link to="/" className="font-extrabold text-slate-900">Interview AI</Link><div className="flex gap-5"><a href="#features" className="hover:text-blue-700">Features</a><a href="#how-it-works" className="hover:text-blue-700">How it works</a><Link to="/job-match" className="hover:text-blue-700">Jobs</Link></div></div>
      </footer>
    </main>
  );
}

export default LandingPage;
