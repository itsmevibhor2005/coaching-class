import React, { useState } from 'react';
import { useLenis } from './hooks/useLenis';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import BlackboardSection from './components/BlackboardSection';
import About from './components/About';
import Courses from './components/Courses';
import WhyUs from './components/WhyUs';
import Faculty from './components/Faculty';
import Results from './components/Results';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Loader from './components/Loader';
import BackgroundScene from './three/BackgroundScene';
import { Canvas } from '@react-three/fiber';

function App() {
  const [loading, setLoading] = useState(true);

  // Initialize Lenis smooth scroll
  useLenis();

  return (
    <div className="relative w-full bg-charcoal-900 min-h-screen text-gray-200 selection:bg-gold-500 selection:text-black">
      
      {loading && <Loader onComplete={() => setLoading(false)} />}

      {/* Global Persistent 3D Background */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <Canvas camera={{ position: [0, 0, 10], fov: 60 }}>
          <BackgroundScene />
        </Canvas>
      </div>

      <Navbar />
      
      <main className={`relative z-10 transition-opacity duration-1000 ${loading ? 'opacity-0' : 'opacity-100'}`}>
        <Hero />
        <BlackboardSection />
        <About />
        <Courses />
        <WhyUs />
        <Faculty />
        <Results />
        <Testimonials />
        <Contact />
      </main>

      <Footer />
      
    </div>
  );
}

export default App;
