import React from "react";

function Contact() {
  return (
    <div className="bg-gradient-to-r from-indigo-600 via-blue-900 to-cyan-700 text-white py-16 px-6">

      {/* Heading */}
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold">Get in Touch</h2>
        <p className="text-gray-300 mt-2">
          Contact us for more information.
        </p>
        <div className="w-24 h-1 bg-yellow-400 mx-auto mt-4 rounded"></div>
      </div>

      {/* Form */}
      <div className="max-w-4xl mx-auto">
        <form className="flex flex-col gap-6">

          {/* Input Row */}
          <div className="flex flex-col md:flex-row gap-6">
            <input
              type="text"
              placeholder="Name"
              className="flex-1 bg-white/10 backdrop-blur-lg p-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <input
              type="email"
              placeholder="Email"
              className="flex-1 bg-white/10 backdrop-blur-lg p-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Message */}
          <textarea
            rows="4"
            placeholder="Message"
            className="bg-white/10 backdrop-blur-lg p-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400"
          ></textarea>

          {/* Button */}
          <button
            type="submit"
            className="bg-gradient-to-r from-blue-500 to-indigo-500 py-3 rounded-xl font-semibold hover:scale-105 transition duration-300"
          >
            Send Message
          </button>

        </form>
      </div>

    </div>
  );
}

export default Contact;