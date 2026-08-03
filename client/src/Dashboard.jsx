import React from 'react';
import { useState } from "react";
import { Menu, X, User,LayoutDashboard,FileUser,NotebookPen,MessageSquare, Outdent } from "lucide-react";
import { NavLink, Outlet,useLocation } from "react-router-dom";

function Dashboard() {
  const location = useLocation();
  const pathToTitleMap = {
    "/dashboard/content": "Dashboard",
    "/dashboard/resume": "Resume Upload", 
    "/dashboard/job-match": "Job Match",
    "/dashboard/mock-interview": "Mock Interview",
    "/dashboard/profile": "Profile",
  };  

  const title = pathToTitleMap[location.pathname] || "Dashboard";

  const [isOpen, setIsOpen] = useState(false);
    return(
        <>
        <div className="flex min-h-screen bg-gray-100">

      {/* Sidebar */}
      <aside
        className={`
          fixed top-19 left-0 z-40 h-screen w-64 bg-gray-200 border-r border-slate-800
          transform transition-transform duration-300
          ${isOpen ? "translate-x-0" : "-translate-x-full"}
          md:translate-x-0
        `}
      >
        <div className="flex justify-between items-center p-5 md:justify-center">
        
          {/* Close button only on mobile */}
          <button
            className="md:hidden text-white"
            onClick={() => setIsOpen(false)}
          >
            <X size={28} />
          </button>
        </div>

        {/* Navigation Links */}
        <nav className="flex flex-col px-4 gap-2">
          <NavLink to="/dashboard/content" className="text-gray-800 text-lg hover:font-bold py-2">
            <LayoutDashboard size={30} className="inline-block mr-4" /><span>Dashboard</span>
          </NavLink>
          <NavLink to="/dashboard/resume" className="text-gray-800 text-lg hover:font-bold py-2">
            <FileUser size={30} className="inline-block mr-4" /><span>Resume</span>
          </NavLink>
           <NavLink to="/dashboard/job-match" className="text-gray-800 text-lg hover:font-bold  py-2">
            <NotebookPen size={30} className="inline-block mr-4" /><span>Job Match</span>
          </NavLink>
          <NavLink to="/dashboard/mock-interview" className="text-gray-800 text-lg  hover:font-bold  py-2">
            <MessageSquare size={30} className="inline-block mr-4" /><span>Mock Interview</span>
          </NavLink>
          <NavLink to="/dashboard/profile" className="text-gray-800 text-lg  hover:font-bold  py-2">
            <User size={30} className="inline-block mr-4" /><span>Profile</span>
          </NavLink>
        </nav>
      </aside>

      {/* Main Content */}
      <div className="flex-1 md:ml-64">

        {/* Top Header */}
        <header className="h-16 bg-gray-300 border-b border-slate-800 flex items-center px-4">

          {/* Hamburger only on mobile */}
          <button
            className="md:hidden text-white"
            onClick={() => setIsOpen(true)}
          >
            <Menu size={30} />
          </button>

          <h1 className="ml-4 text-black-800 text-xl font-semibold">
            {title}
          </h1>
        </header>

        <main className="p-6 text-white">
          <Outlet/>
        </main>
      </div>

      {/* Mobile Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 md:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}
    </div>
        
        </>
    )
}

export default Dashboard
