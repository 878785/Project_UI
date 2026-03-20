import React from "react";

function Pricing() {
  return (
    <div className="min-h-screen bg-gradient-to-r from-indigo-600 via-purple-600 to-blue-500 text-white py-16 px-6">

      <div className="text-center">
        <h1 className="text-4xl font-bold">Pricing Plans</h1>
        <p className="mt-2 text-gray-200">
          Choose the plan that's right for you.
        </p>
      </div>

      <div className="mt-12 flex flex-col md:flex-row justify-center items-center gap-8">

        {/* Basic */}
        <div className="bg-white/20 backdrop-blur-lg rounded-2xl p-8 w-72 text-center shadow-lg hover:scale-105 transition duration-300">
          <h2 className="text-2xl font-semibold mb-4">Basic</h2>
          <h3 className="text-4xl font-bold mb-6">
            $19 <span className="text-lg font-normal">/month</span>
          </h3>
          <button className="bg-white text-indigo-600 font-semibold px-6 py-2 rounded-lg hover:bg-gray-200 transition">
            Get Started
          </button>
        </div>

        {/* Pro (Highlighted) */}
        <div className="bg-gradient-to-r from-blue-400 to-indigo-500 rounded-2xl p-8 w-72 text-center shadow-2xl hover:scale-105 transition duration-300">
          <h2 className="text-2xl font-semibold mb-4">Pro</h2>
          <h3 className="text-4xl font-bold mb-6">
            $49 <span className="text-lg font-normal">/month</span>
          </h3>
          <button className="bg-white text-indigo-600 font-semibold px-6 py-2 rounded-lg hover:bg-gray-200 transition">
            Get Started
          </button>
        </div>

        {/* Enterprise */}
        <div className="bg-white/20 backdrop-blur-lg rounded-2xl p-8 w-72 text-center shadow-lg hover:scale-105 transition duration-300">
          <h2 className="text-2xl font-semibold mb-4">Enterprise</h2>
          <h3 classNameName="text-4xl font-bold mb-6">
            $99 <span className="text-lg font-normal">/month</span>
          </h3>
          <button className="bg-white text-indigo-600 font-semibold px-6 py-2 rounded-lg hover:bg-gray-200 transition">
            Get Started
          </button>
        </div>

      </div>
    </div>
  );
}

export default Pricing;