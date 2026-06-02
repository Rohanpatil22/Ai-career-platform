import { useState } from 'react'
import LandingPage from './LandingPage.jsx';
import Navbar from './Navbar.jsx';
import { Outlet } from 'react-router-dom';


function App() {
  const [count, setCount] = useState(0)

  return (
    <>

      <Navbar />
      <Outlet />
    </>
  )
}

export default App
