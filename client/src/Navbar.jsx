import { ArrowRight, BriefcaseBusiness, Sparkles } from "lucide-react";
import { Link, useLocation } from "react-router-dom";

function Navbar() {
  const { pathname } = useLocation();
  const onDashboard = pathname.startsWith("/dashboard");
  const onLogin = pathname === "/login";
  const onSignup = pathname === "/signup";
  const onHome = pathname === "/";

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/95 shadow-sm shadow-slate-900/[0.03] backdrop-blur">
      <nav className="mx-auto flex h-[4.75rem] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8" aria-label="Main navigation">
        <Link to="/" className="group inline-flex items-center gap-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2">
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-blue-600 to-indigo-700 text-white shadow-md shadow-blue-700/20 transition group-hover:-rotate-3">
            <BriefcaseBusiness size={20} />
          </span>
          <span>
            <span className="block text-lg font-extrabold leading-5 tracking-tight text-slate-900">Interview AI</span>
            <span className="mt-1 block text-[10px] font-semibold uppercase tracking-[0.17em] text-slate-500">Career Studio</span>
          </span>
        </Link>

        {onHome && <div className="hidden items-center gap-7 text-sm font-semibold text-slate-600 lg:flex">
          <a href="#features" className="transition hover:text-blue-700">Features</a>
          <a href="#how-it-works" className="transition hover:text-blue-700">How it works</a>
        </div>}

        <div className="flex items-center gap-1 sm:gap-3">
          {onDashboard ? (
            <span className="hidden items-center gap-2 rounded-full bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700 sm:inline-flex"><Sparkles size={14} /> Your workspace</span>
          ) : onLogin ? (
            <>
              <span className="hidden text-sm text-slate-500 sm:inline">New to Interview AI?</span>
              <Link to="/signup" className="inline-flex items-center gap-1.5 rounded-xl bg-blue-700 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-800 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2">Create account <ArrowRight size={15} /></Link>
            </>
          ) : onSignup ? (
            <>
              <span className="hidden text-sm text-slate-500 sm:inline">Already have an account?</span>
              <Link to="/login" className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-800 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2">Sign in</Link>
            </>
          ) : (
            <>
              <Link to="/job-match" className="hidden rounded-xl px-2 py-2 text-sm font-semibold text-slate-600 transition hover:bg-slate-100 hover:text-slate-900 sm:inline-flex sm:px-4">Jobs</Link>
              <Link to="/login" className="rounded-xl px-3 py-2 text-sm font-semibold text-slate-600 transition hover:bg-slate-100 hover:text-slate-900 sm:px-4">Sign in</Link>
              <Link to="/signup" className="rounded-xl bg-blue-700 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-800 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2">Get started</Link>
            </>
          )}
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
