import { useState } from 'react'
import LandingPage from './LandingPage.jsx';
import Navbar from './Navbar.jsx';
import { Outlet } from 'react-router-dom';
import { ToastContainer } from "react-toastify";


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
       <ToastContainer
                position="top-center"
                autoClose={3000}
                hideProgressBar={false}
                newestOnTop
                closeOnClick
                pauseOnHover
                theme="colored"
            />
      <Navbar />
      <Outlet />
    </>
  )
}

export default App
