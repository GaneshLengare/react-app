import React from "react";
import Navbar from '../components/Navbar'


const Profile = () => {
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="bg-white shadow-xl rounded-2xl p-6 w-full max-w-sm text-center">
        
        {/* Profile Image */}
        <img
          src="https://i.pravatar.cc/200"
          alt="profile"
          className="w-32 h-32 rounded-full mx-auto mb-4"
        />

        {/* Name */}
        <h1 className="text-2xl font-bold">Ganesh Lengare</h1>

        {/* Bio */}
        <p className="text-gray-600 mt-2">
          Frontend Developer | React | JavaScript | Java
        </p>

        {/* Line */}
        <div className="my-4 border-b"></div>

        {/* Contact Section */}
        <div className="text-left space-y-2">
          <p><strong>Email:</strong> ganesh@mail.com</p>
          <p><strong>Location:</strong> Pune, India</p>
          <p><strong>Phone:</strong> +91 9876543210</p>
        </div>

      </div>
    </div>
  );
};

export default Profile;
