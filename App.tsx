
import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Assistant from './components/Assistant';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-[#030712] text-gray-100 scroll-smooth">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Projects />
        <Skills />
        <Assistant />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
