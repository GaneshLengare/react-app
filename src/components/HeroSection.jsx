import React from 'react'
import heroImage from '../assets/IMGL.png'

const HeroSection = () => {
  return (
    <div className= 'grid grid-cols-2  h-96 mx-40 mt-8 rounded-3xl px-8 items-center gap-8 bg-gray-200'>
      {/* left part - text */}
        <div className=' h-full  flex flex-col justify-center gap-4'>
            <h1 className='text-5xl italic'>
              <span style={{color:""}}>This is a </span>
              <strong style={{color:"red"}}>Movie Mania </strong> 
              <span style={{color:""}}>Application</span>
            </h1>
            <p className='text-2xl mt-4'><span style = {{color:""}}>Welcome to the ultimate movie experience!</span></p>
        </div>

      {/* right part - image */}
        <div className=' h-85'>
            <img className='w-full h-full object-cover rounded-full' src={heroImage} alt="Hero" />
        </div>
    </div>
  )
}

export default HeroSection
