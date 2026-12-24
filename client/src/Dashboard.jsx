import React, { useState } from "react";
import {
  ArrowUpRight,
  BriefcaseBusiness,
  FileUser,
  LayoutDashboard,
  Menu,
  MessageSquare,
  UserRound,
  X,
} from "lucide-react";
import { NavLink, Outlet, useLocation } from "react-router-dom";

const navigation = [
  { label: "Overview", path: "/dashboard/content", icon: LayoutDashboard },
  { label: "Resume review", path: "/dashboard/resume", icon: FileUser },
  { label: "Job match", path: "/dashboard/job-match", icon: BriefcaseBusiness },
  { label: "Mock interview", path: "/dashboard/mock-interview", icon: MessageSquare },
  { label: "Profile", path: "/dashboard/profile", icon: UserRound },
];

const pageTitles = {
  "/dashboard/content": "Overview",
  "/dashboard/resume": "Resume review",
  "/dashboard/job-match": "Job match",
  "/dashboard/mock-interview": "Mock interview",
  "/dashboard/profile": "Profile",
};

function Dashboard() {
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);
  const title = pageTitles[location.pathname] || "Overview";

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-slate-50 text-slate-900">
      <aside className={`fixed left-0 top-19 z-40 flex h-[calc(100vh-4.75rem)] w-72 flex-col border-r border-slate-800 bg-slate-950 text-white transition-transform duration-300 ${isOpen ? "translate-x-0" : "-translate-x-full"} md:translate-x-0`}>
        <div className="px-6 pb-5 pt-8">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Workspace</p>
              <p className="mt-1 text-lg font-bold tracking-tight">Career Studio</p>
            </div>
            <button type="button" aria-label="Close navigation" className="rounded-lg p-2 text-slate-400 hover:bg-slate-800 hover:text-white md:hidden" onClick={() => setIsOpen(false)}>
              <X size={20} />
            </button>
          </div>
        </div>

        <p className="px-6 pb-3 pt-4 text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-500">Career tools</p>
        <nav className="flex flex-col gap-1 px-3" aria-label="Dashboard navigation">
          {navigation.map(({ label, path, icon: Icon }) => (
            <NavLink key={path} to={path} end className={({ isActive }) => `group flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition ${isActive ? "bg-blue-600 text-white shadow-lg shadow-blue-950/40" : "text-slate-400 hover:bg-slate-900 hover:text-white"}`} onClick={() => setIsOpen(false)}>
              <Icon size={19} className="shrink-0" />
              <span>{label}</span>
              <ArrowUpRight size={15} className="ml-auto opacity-0 transition group-hover:opacity-60" />
            </NavLink>
          ))}
        </nav>

        <div className="mt-auto p-4">
          <div className="rounded-2xl border border-slate-800 bg-gradient-to-br from-slate-900 to-slate-900/50 p-4">
            <div className="mb-3 grid h-9 w-9 place-items-center rounded-xl bg-blue-500/15 text-blue-300">
              <MessageSquare size={18} />
            </div>
            <p className="text-sm font-semibold">Practice with confidence</p>
            <p className="mt-1 text-xs leading-5 text-slate-400">Build interview confidence with a focused mock session.</p>
            <NavLink to="/dashboard/mock-interview" onClick={() => setIsOpen(false)} className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-blue-300 hover:text-blue-200">Start practicing <ArrowUpRight size={14} /></NavLink>
          </div>
        </div>
      </aside>

      {isOpen && <button type="button" aria-label="Close navigation overlay" className="fixed inset-0 z-30 bg-slate-950/50 md:hidden" onClick={() => setIsOpen(false)} />}

      <div className="min-w-0 md:ml-72">
        <header className="sticky top-19 z-20 flex h-16 items-center justify-between border-b border-slate-200 bg-white/95 px-4 shadow-sm backdrop-blur sm:px-7">
          <div className="flex items-center gap-3">
            <button type="button" aria-label="Open navigation" className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 md:hidden" onClick={() => setIsOpen(true)}>
              <Menu size={21} />
            </button>
            <div>
              <p className="text-xs font-medium text-slate-500">Career workspace</p>
              <h1 className="text-base font-bold text-slate-900 sm:text-lg">{title}</h1>
            </div>
          </div>
          <div className="hidden items-center gap-3 sm:flex">
            <span className="text-sm text-slate-500">Your next step starts here</span>
            <NavLink to="/dashboard/profile" aria-label="Open your profile" className="grid h-9 w-9 place-items-center rounded-full bg-blue-100 text-blue-700 transition hover:bg-blue-200 focus:outline-none focus:ring-2 focus:ring-blue-500"><UserRound size={19} /></NavLink>
          </div>
        </header>
        <main className="px-4 py-6 sm:px-7 sm:py-8 lg:px-10">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default Dashboard;
