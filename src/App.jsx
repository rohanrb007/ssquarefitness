import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Membership from './components/Membership';
import Trainers from './components/Trainers';
import Testimonials from './components/Testimonials';
import Gallery from './components/Gallery';
import BMICalculator from './components/BMICalculator';
import Contact from './components/Contact';

function App() {
  return (
    <div className="bg-gym-black min-h-screen text-white font-sans selection:bg-gym-red selection:text-white">
      <Navbar />
      <Hero />
      <About />
      <Services />
      <Membership />
      <Trainers />
      <Testimonials />
      <Gallery />
      <BMICalculator />
      <Contact />
      
      {/* Footer */}
      <footer className="bg-gym-black py-8 border-t border-gray-900 text-center">
        <p className="text-gray-500 font-sans text-sm">
          &copy; {new Date().getFullYear()} S Square Fitness. All rights reserved.
        </p>
      </footer>
    </div>
  );
}

export default App;
