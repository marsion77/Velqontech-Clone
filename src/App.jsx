import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiArrowUp, FiMessageSquare } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import Stats from './components/Stats';
import Portfolio from './components/Portfolio';
import Pricing from './components/Pricing';
import Team from './components/Team';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  const [loading, setLoading] = useState(true);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);
  const [theme, setTheme] = useState('void');
  const [showBackTop, setShowBackTop] = useState(false);

  // Fade out page loader on mount
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  // Tracking mouse movement for custom glowing spotlight
  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePos({ x: e.clientX, y: e.clientY });
      setIsHovering(true);
    };
    const handleMouseLeave = () => {
      setIsHovering(false);
    };

    window.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeave);
    return () => {
      window.removeMouseMove = null;
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  // Tracking scroll for back-to-top button
  useEffect(() => {
    const handleScroll = () => {
      setShowBackTop(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Background particles list generator
  const particles = Array.from({ length: 8 });

  return (
    <>
      {/* 1. Page Loader Screen */}
      <AnimatePresence>
        {loading && (
          <motion.div
            exit={{ opacity: 0, transition: { duration: 0.5 } }}
            className="fixed inset-0 z-[2000] bg-gradient-to-b from-[#040824] to-[#07103f] flex flex-col items-center justify-center"
          >
            <div className="text-center space-y-4">
              <div className="w-16 h-16 border-4 border-white/5 border-t-brand-violet border-r-brand-blue2 rounded-full animate-spin shadow-[0_0_20px_rgba(31,107,255,0.2)]"></div>
              <p className="text-brand-soft font-semibold uppercase tracking-widest text-xs font-mono">Loading Operations...</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 2. Interactive Global Mouse Spotlight */}
      <div
        className="fixed pointer-events-none z-50 w-[240px] h-[240px] rounded-full bg-gradient-radial from-brand-violet/10 via-brand-blue2/5 to-transparent transition-opacity duration-300 hidden md:block"
        style={{
          left: mousePos.x - 120,
          top: mousePos.y - 120,
          opacity: isHovering ? 1 : 0,
        }}
      />

      {/* 3. Global Canvas Container */}
      <div className={`relative min-h-screen bg-brand-bg text-white antialiased theme-${theme} transition-all duration-500`}>
        {/* Glowing floating decorative blobs */}
        <div className="absolute top-[8%] -left-[4%] w-[340px] h-[340px] rounded-full bg-brand-violet/15 blur-[80px] pointer-events-none animate-blob-1 z-0"></div>
        <div className="absolute top-[35%] -right-[4%] w-[300px] h-[300px] rounded-full bg-brand-blue/15 blur-[70px] pointer-events-none animate-blob-2 z-0"></div>
        <div className="absolute bottom-[8%] left-[18%] w-[260px] h-[260px] rounded-full bg-brand-blue2/10 blur-[60px] pointer-events-none animate-blob-3 z-0"></div>

        {/* Animated Digital Particle Overlay */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
          {particles.map((_, i) => (
            <span
              key={i}
              className="absolute w-1 h-1 rounded-full bg-white/20 shadow-[0_0_8px_rgba(31,107,255,0.3)] animate-pulse"
              style={{
                left: `${12 + i * 11}%`,
                top: `${15 + (i % 3) * 25}%`,
                animationDelay: `${i * 0.4}s`,
                animationDuration: `${2 + (i % 2) * 1.5}s`
              }}
            />
          ))}
        </div>

        {/* Main Application Content */}
        <div className="relative z-10">
          <Navbar />
          <Hero />
          <Services />
          <Stats />
          <Portfolio />
          <Pricing />
          <Team />
          <Testimonials />
          <Contact />
          <Footer />
        </div>
      </div>

      {/* 4. Global Floating Actions (Fixed at the root viewport to prevent clipping) */}
      <div className="fixed left-6 bottom-6 flex flex-col items-center gap-3.5 z-[999]">
        {/* Support Form float */}
        <a
          href="#contact"
          className="w-12 h-12 rounded-full bg-gradient-to-r from-brand-violet to-brand-blue flex items-center justify-center text-white text-xl shadow-2xl hover:scale-110 active:scale-95 transition-all duration-200 border border-white/10"
          aria-label="Contact Form"
          title="Contact Form"
        >
          <FiMessageSquare />
        </a>

        {/* WhatsApp float */}
        <a
          href="https://wa.me/9486889106"
          target="_blank"
          rel="noopener noreferrer"
          className="w-14 h-14 rounded-full bg-gradient-to-r from-[#25D366] to-[#1ebe5b] flex items-center justify-center text-white text-3xl shadow-2xl hover:scale-110 active:scale-95 transition-all duration-200"
          aria-label="Contact on WhatsApp"
          title="WhatsApp"
        >
          <FaWhatsapp />
        </a>
      </div>

      {/* Back-To-Top button (Bottom-Right) */}
      <button
        onClick={scrollToTop}
        className={`fixed right-6 bottom-6 w-14 h-14 rounded-full bg-gradient-to-r from-brand-violet to-brand-blue text-white flex items-center justify-center text-xl shadow-2xl transition-all duration-300 z-[999] hover:-translate-y-1 ${
          showBackTop ? 'opacity-100 translate-y-0 visible' : 'opacity-0 translate-y-4 invisible'
        }`}
        aria-label="Back to top"
      >
        <FiArrowUp />
      </button>
    </>
  );
}
