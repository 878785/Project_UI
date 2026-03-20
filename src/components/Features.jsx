import React from 'react'

 const Features = () => {
  return (
    <section className="bg-gradient-to-r from-indigo-900 via-purple-800 to-blue-900 py-10">
        {/* Feature heading */}
        <div className = 'max-w-2xl mx-auto px-7 text-center'>
        	<h1 className = "text-white text-4xl font-bold mb-6">Powerful Feature</h1>
        	<p className = " text-white text-2xl font-bold mb-12 ">Everything you need to accelerate your workflow</p>
        </div>

        {/*Card Layout*/}
        <div className = 'grid grid-cols-1 md:grid-cols-3 gap-8'>
        	<div className = "bg-white/30 backdrop-blur-md rounded-xl border border-white/20 hover:scale-10 hover:bg-blue-200 hover:text-center hover:w-50 ease-in hover:text-black transition duration-400">
        		<div className = "text-3xl mb-4 text-white hover:border border-3px rounded-xl">🚀</div>
        		<h3 className = "text-xl font-semibold text-white mb-4 hover:text-black">One-Click Deploy</h3>
        		<p className = "text-gray-300 hover:text-green-900">Deploy your code instantly</p>
        </div>

        <div className = "bg-white/30 backdrop-blur-md rounded-xl border border-white/20 hover:scale-10 hover:bg-blue-200 hover:text-center hover:w-50 ease-in hover:text-black transition duration-400">
        		<div className = "text-3xl mb-4 text-white hover:border border-3px rounded-xl">🐞</div>
        		<h3 className = "text-xl font-semibold text-white mb-4 hover:text-black">Smart-Debugging</h3>
        		<p className = "text-gray-300 hover:text-green-900">They can read your code and debug the error instantly.</p>
        </div>
        <div className = "bg-white/30 backdrop-blur-md rounded-xl border border-white/20 hover:scale-10 hover:bg-blue-200 hover:text-center hover:w-50 ease-in hover:text-black transition duration-400">
        		<div className = "text-3xl mb-4 text-white hover:border border-3px rounded-xl">💻</div>
        		<h3 className = "text-xl font-semibold text-white mb-4 hover:text-black">Code-Autocomplete</h3>
        		<p className = "text-gray-300 hover:text-green-900">With the help of AI code make automatically</p>
        </div>
        <div className = "bg-white/30 backdrop-blur-md rounded-xl border border-white/20 hover:scale-10 hover:bg-blue-200 hover:text-center hover:w-50 ease-in hover:text-black transition duration-400">
        		<div className = "text-3xl mb-4 text-white hover:border border-3px rounded-xl">👥</div>
        		<h3 className = "text-xl font-semibold text-white mb-4 hover:text-black">Real-Time Calloboration</h3>
        		<p className = "text-gray-300 hover:text-green-900">They can work on Real-Time and Calloborate efficiently.</p>
        </div>
        <div className = "bg-white/30 backdrop-blur-md rounded-xl border border-white/20 hover:scale-10 hover:bg-blue-200 hover:text-center hover:w-50 ease-in hover:text-black transition duration-400">
        		<div className = "text-3xl mb-4 text-white hover:border border-3px rounded-xl">✅</div>
        		<h3 className = "text-xl font-semibold text-white mb-4 hover:text-black">AI Code Review</h3>
        		<p className = "text-gray-300 hover:text-green-900">AI can automatically Review the Code</p>
        </div>

        <div className = "bg-white/30 backdrop-blur-md rounded-xl border border-white/20 hover:scale-10 hover:bg-blue-200 hover:text-center hover:w-50 ease-in hover:text-black transition duration-400">
        		<div className = "text-3xl mb-4 text-white hover:border border-3px rounded-xl">☁️</div>
        		<h3 className = "text-xl font-semibold text-white mb-4 hover:text-black">Cloud-Integration</h3>
        		<p className = "text-gray-300 hover:text-green-900">They can Integrate the cloud easily</p>
        </div>


    </div>
    	
    </section>
  )
}  

export default Features;