import React from 'react'
import './App.css'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Features from './components/Features'
import PricingCard from './components/PricingCard'
import Testimonials from './components/Testimonials'
import Contact from './components/Contact'
import Footer from './components/Footer'



 const App = () => {
  return (
    <div>
      <Navbar />
      <Hero />
      <Features />
      <PricingCard />
      <Testimonials />
      <Contact />
      <Footer />
    </div>
  )
}

export default App;