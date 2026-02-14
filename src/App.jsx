import React, { useState, useEffect } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import Hero from './components/Hero';
import Gallery from './components/Gallery';
import Reasons from './components/Reasons';
import Wishes from './components/Wishes';

function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <div className="bg-rose-50 text-rose-950 min-h-screen font-sans selection:bg-rose-300 selection:text-rose-900 overflow-x-hidden">
      {/* Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1.5 bg-rose-500 origin-left z-50"
        style={{ scaleX }}
      />

      <main className="container mx-auto px-4 py-8 space-y-32">
        <Hero />
        <Gallery />
        <Reasons />
        <Wishes />
      </main>

      <footer className="text-center py-12 text-rose-400 text-sm">
        <p>Made with ❤️ for you</p>
      </footer>
    </div>
  );
}

export default App;
