import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import {BrowserRouter, Routes, Route, Navigate} from 'react-router-dom';
import "react-toastify/dist/ReactToastify.css";

import Login from './Login.jsx';
import Signup from './Signup.jsx';
import  LandingPage from './LandingPage.jsx';
import Dashboard from './Dashboard.jsx';
import ResumeUpload from './ResumeUpload.jsx';
import DashboardContent from './DashboardContent.jsx';
import JobMatch from './JobMatch.jsx';
import RequireAuth from './RequireAuth.jsx';
import Profile from './Profile.jsx';
import MockInterview from './MockInterview.jsx';

createRoot(document.getElementById('root')).render(
  
    <BrowserRouter>
        <Routes>
            <Route path='/' element={<App />} >
                <Route index element={<LandingPage />} />
                <Route path='/login'  element={<Login/>} />
                <Route path='/signup' element={<Signup/>} />
                <Route path='/job-match' element={<main className="min-h-screen bg-slate-50 px-4 py-8 sm:px-7"><JobMatch publicView /></main>} />
                <Route path='/dashboard' element={<RequireAuth><Dashboard /></RequireAuth>} >
                    <Route index element={<Navigate to="content" replace />} />

                    <Route path='/dashboard/content' element={<DashboardContent />} />
                    <Route path='/dashboard/resume' element={<ResumeUpload />} />
                    <Route path='/dashboard/job-match' element={<JobMatch />} />
                    <Route path='/dashboard/profile' element={<Profile />} />
                    <Route path='/dashboard/mock-interview' element={<MockInterview />} />
                
               </Route >
            </Route>

          
        </Routes>
    </BrowserRouter>    
 
)
