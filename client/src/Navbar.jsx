import react from 'react';
import { NavLink } from 'react-router-dom';

function Navbar() {

    return (

        <>
        
         <nav>
                    <div className='flex items-center justify-between p-4 border-b-2 border-gray-300 shadow-md'>
                       <NavLink to='/' className={({isActive})=> isActive ? 'text-[black]' : 'text-[#2681B2FF]'} >
                            <div className="text-2xl md:text-4xl font-bold cursor-pointer ">Interview AI</div>
                        </NavLink>
                        <div className="flex gap-4 items-center">
                            <div><NavLink to='/login' className={({isActive})=>isActive ? 'text-[black]' : 'text-[white]'}><button className="bg-[#2681B2FF] py-2 px-4 rounded-md text-sm md:text-lg cursor-pointer hover:scale-105">Login</button></NavLink></div>
                            <div><NavLink to='/signup' className={({isActive})=>isActive ? 'text-[black]' : 'text-[white]'}><button className="bg-[#2681B2FF]  py-2 px-4 rounded-md text-sm md:text-lg cursor-pointer hover:scale-105 ">Sign Up</button></NavLink></div>
                        </div>
        
                    </div>
                </nav>
        
        </>
    )

}

export default Navbar;