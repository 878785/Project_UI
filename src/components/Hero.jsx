import React from "react";

const Hero = () => {
  return (
    <section className="w-full min-h-screen bg-blue-700 flex items-center justify-between px-16">

      {/* Left Content */}
      <div className="max-w-xl text-white">
        <h1 className="text-5xl font-bold mb-4">
          Build Faster
        </h1>

        <h2 className="text-4xl font-semibold mb-4">
          Think Smarter
        </h2>

        <p className="text-lg mb-6 italic">
          AI-powered tools for developers
        </p>

        <div className="space-x-4">
          <button className="bg-white text-blue-700 px-6 py-3 rounded-lg font-semibold hover:bg-gray-200 transition duration-300">
            Get Started
          </button>

          <button className="border border-white px-6 py-3 rounded-lg hover:bg-white hover:text-blue-700 transition duration-300">
            Learn More
          </button>
        </div>
      </div>

      {/* Right Image */}
      <div>
        <img
          className="w-96 h-96 object-cover rounded-xl shadow-lg"
          src="https://cdn.pixabay.com/photo/2024/01/29/22/47/ai-generated-8540920_1280.jpg"
          alt="ai"
        />
      </div>

    </section>
  );
};

export default Hero;