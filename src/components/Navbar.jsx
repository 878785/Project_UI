import React from "react";

const Navbar = () => {
  return (
    <nav className="w-full bg-blue-600 h-16 flex items-center sticky z-<98> justify-between px-10 shadow-md">
      
      {/* Logo */}
      <div className="flex items-center space-x-2">
        <img
          src="https://agentflowhq.dev/resources/logo.png"
          alt="logo"
          className="w-10 h-10 rounded-full bg-blue-700 p-1"
        />
        <h1 className="text-white font-bold text-xl">AgentFlow</h1>
      </div>

      {/* Menu */}
      <ul className="hidden md:flex space-x-8 text-white font-medium">
        <li className="hover:text-gray-200 hover:font-bold cursor-pointer">Home</li>
        <li className="hover:text-gray-200 hover:font-bold cursor-pointer">Features</li>
        <li className="hover:text-gray-200 hover:font-bold cursor-pointer">Pricing</li>
        <li className="hover:text-gray-200 hover:font-bold cursor-pointer">Testimonials</li>
        <li className="hover:text-gray-200 hover:font-bold cursor-pointer">FAQ</li>
      </ul>

      {/* Buttons */}
      <div className="space-x-4">
        <button className="px-4 py-2 border border-white text-white rounded-lg hover:bg-white hover:text-blue-600 transition">
          Sign In
        </button>
        <button className="px-4 py-2 bg-white text-blue-600 rounded-lg font-semibold hover:bg-gray-200 transition">
          Get Started
        </button>
      </div>

    </nav>
  );
};

export default Navbar;