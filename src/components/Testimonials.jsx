import React from "react";

function Testimonials() {
  return (
    <div className="bg-gradient-to-r from-indigo-900 via-purple-900 to-blue-900 text-white py-16 px-6">

      {/* Heading */}
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold">What Our Users Say</h2>
        <div className="w-24 h-1 bg-yellow-400 mx-auto mt-4 rounded"></div>
      </div>

      {/* Cards Container */}
      <div className="flex flex-col md:flex-row gap-8 justify-center items-center">

        {/* Card 1 */}
        <div className="bg-white/10 backdrop-blur-lg p-6 rounded-2xl w-80 shadow-lg hover:scale-105 transition duration-300">
          
          <div className="flex items-center gap-4">
            <img
              src="https://randomuser.me/api/portraits/women/44.jpg"
              alt="user"
              className="w-16 h-16 rounded-xl"
            />
            <div>
              <div className="text-yellow-400 text-lg">★★★★★</div>
              <p className="text-sm mt-1">"Game changer for our team!"</p>
              <p className="text-gray-300 text-sm mt-2">Sarah M.</p>
            </div>
          </div>

        </div>

        {/* Card 2 */}
        <div className="bg-white/10 backdrop-blur-lg p-6 rounded-2xl w-80 shadow-lg hover:scale-105 transition duration-300">
          
          <div className="flex items-center gap-4">
            <img
              src="https://randomuser.me/api/portraits/men/32.jpg"
              alt="user"
              className="w-16 h-16 rounded-xl"
            />
            <div>
              <div className="text-yellow-400 text-lg">★★★★★</div>
              <p className="text-sm mt-1">"Increased our productivity by 50%."</p>
              <p className="text-gray-300 text-sm mt-2">Jason R.</p>
            </div>
          </div>

        </div>

        {/* Card 3 */}
        <div className="bg-white/10 backdrop-blur-lg p-6 rounded-2xl w-80 shadow-lg hover:scale-105 transition duration-300">
          
          <div className="flex items-center gap-4">
            <img
              src="https://randomuser.me/api/portraits/women/68.jpg"
              alt="user"
              className="w-16 h-16 rounded-xl"
            />
            <div>
              <div className="text-yellow-400 text-lg">★★★★★</div>
              <p className="text-sm mt-1">"The best dev tool out there!"</p>
              <p className="text-gray-300 text-sm mt-2">Emily T.</p>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}

export default Testimonials;