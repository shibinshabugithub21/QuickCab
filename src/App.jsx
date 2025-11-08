import React from 'react'
import Navbar from './components/Navbar.jsx'
import HeroSection from './components/HeroSection.jsx'
import Testimonials from './components/Testimonials.jsx'
import Fleet from './components/Fleet.jsx'
import Footer from './components/Footer.jsx'
import Services from './components/Services.jsx'
import HowItWorks from './components/HowItWorks.jsx'
import Contact from './components/Contact.jsx'

const App = () => {
  return (
    <>
      <Navbar />
      <main className="mt-28">
        <HeroSection />
        <Services />
        <Fleet />
        <HowItWorks />
        {/* <Testimonials /> */}
        <Contact />
        <Footer />
      </main>
    </>
  )
}

export default App
