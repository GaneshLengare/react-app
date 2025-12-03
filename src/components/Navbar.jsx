import React from 'react'
import { Link, NavLink } from 'react-router-dom'

const Navbar = () => {
  return (
    <div >
       <nav>
  <div className='bg-black flex justify-center border-transparent shadow-md p-4 mx-80 mt-8 rounded-3xl gap-8'>
    
    <button className='text-yellow-100 px-4 hover:text-black rounded-4xl hover:bg-yellow-200 transition'>
      <Link to='/'>Home</Link>
    </button>

    <button className='text-yellow-100 px-4 hover:text-black rounded-4xl hover:bg-yellow-200 transition'>
      <Link to='/movies'>Movies</Link>
    </button>

    <button className='text-yellow-100 px-4 hover:text-black rounded-4xl hover:bg-yellow-200 transition'>
      <Link to='/dashboard'>Dashboard</Link>
    </button>

    <button className='text-yellow-100 px-4 hover:text-black rounded-4xl hover:bg-yellow-200 transition'>
      <Link to='/profile'>Profile</Link>
    </button>

  </div>
</nav>

    </div>
  )
}

export default Navbar
