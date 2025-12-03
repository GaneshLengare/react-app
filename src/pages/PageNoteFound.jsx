import React from 'react'
import photo from '../assets/Photog.jpg'

import Navbar from '../components/Navbar'




const PageNoteFound = () => {
  return (
    <div>
      <Navbar/>
    <div className="min-h-screen bg-grey-300 flex items-center justify-center p-4">
      <div className="bg-white shadow-xl rounded-2xl p-6 w-full max-w-sm text-center">


         <img className='ml-30 w-20 h-20 object-cover rounded-full' src={photo} alt="Hero" />

        <h1 className="text-2xl font-bold">Ganesh Lengare</h1>

       <p className="text-gray-600 mt-2">
          Java Full Stack Developer
        </p> 
         <div className="my-4 border-b"></div>

         <div className="text-left space-y-2">
          <p><strong>Email:</strong> ganeshlengare@mail.com</p>
          <p><strong>Location:</strong> Pune, India</p>
          <p><strong>Phone:</strong> +91 8767714245</p>
        </div>   
        </div>
        </div>
        </div>
        
  )
}

export default PageNoteFound
