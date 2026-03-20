import React from "react";

function Footer() {
  return (
    <footer className="bg-blue-700 text-gray-400 py-8 px-6">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">

        {/* Logo / Name */}
        <h3 className="text-white text-xl font-semibold">
          MyWebsite
        </h3>

        {/* Links */}
        <div className="flex gap-6">
          <a href="#" className="hover:text-white hover:font-bold transition">Home</a>
          <a href="#" className="hover:text-white hover:font-bold transition">Pricing</a>
          <a href="#" className="hover:text-white hover:font-bold transition">FAQ</a>
          <a href="#" className="hover:text-white hover:font-bold transition">Contact</a>
        </div>

        {/* Copyright */}
        <p className="text-sm">
          © 2025 MyWebsite. All rights reserved.
        </p>

      </div>
    </footer>
  );
}

export default Footer;