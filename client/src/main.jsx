import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import {BrowserRouter, Routes, Route} from 'react-router-dom';
import "react-toastify/dist/ReactToastify.css";

import Login from './Login.jsx';
import Signup from './Signup.jsx';
import  LandingPage from './LandingPage.jsx';
import Dashboard from './Dashboard.jsx';
import ResumeUpload from './ResumeUpload.jsx';
import DashboardContent from './DashboardContent.jsx';

createRoot(document.getElementById('root')).render(
  
    <BrowserRouter>
        <Routes>
            <Route path='/' element={<App />} >
                <Route index element={<LandingPage />} />
                <Route path='/login'  element={<Login/>} />
                <Route path='/signup' element={<Signup/>} />
                <Route path='/dashboard' element={<Dashboard/>} >

                    <Route path='/dashboard/content' element={<DashboardContent />} />
                    <Route path='/dashboard/resume' element={<ResumeUpload />} />
                
               </Route >
            </Route>

          
        </Routes>
    </BrowserRouter>    
 
)
