import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { FiMenu, FiX, FiActivity, FiCpu, FiEye, FiZap, FiSun, FiWind } from 'react-icons/fi';

export const Logo = ({ className = "w-10 h-10" }) => (
  <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <defs>
      <linearGradient id="logo-grad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="var(--color-violet)" />
        <stop offset="50%" stopColor="var(--color-blue)" />
        <stop offset="100%" stopColor="var(--color-blue2)" />
      </linearGradient>
    </defs>
    {/* Swirling V-shape base */}
    <path
      d="M20 25C20 25 35 15 50 25C65 35 80 50 80 65C80 80 65 85 50 85C30 85 15 65 30 45C35 38 45 40 45 48C45 55 42 60 50 65C58 70 68 62 68 52C68 40 50 35 40 45"
      stroke="url(#logo-grad)"
      strokeWidth="10"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    {/* Inner digital nodes */}
    <circle cx="50" cy="25" r="4" fill="var(--color-blue2)" />
    <line x1="50" y1="25" x2="50" y2="40" stroke="var(--color-blue2)" strokeWidth="2" strokeDasharray="2 2" />
    {/* Inner Chat Symbol */}
    <rect x="42" y="44" width="16" height="12" rx="4" fill="var(--color-bg)" stroke="url(#logo-grad)" strokeWidth="2" />
    <path d="M48 56L45 59V56H48Z" fill="var(--color-bg)" stroke="url(#logo-grad)" strokeWidth="2" />
    <circle cx="47" cy="50" r="1" fill="#fff" />
    <circle cx="50" cy="50" r="1" fill="#fff" />
    <circle cx="53" cy="50" r="1" fill="#fff" />
  </svg>
);

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 25,
    restDelta: 0.001
  });

  const navLinks = [
    { name: 'Home', href: '#home', id: 'home' },
    { name: 'Services', href: '#services', id: 'services' },
    { name: 'Journey', href: '#journey', id: 'journey' },
    { name: 'Portfolio', href: '#portfolio', id: 'portfolio' },
    { name: 'Contact', href: '#contact', id: 'contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
      
      const scrollPosition = window.scrollY + 140;
      for (const link of navLinks) {
        const el = document.getElementById(link.id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(link.id);
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
      scrolled 
        ? 'bg-brand-bg/80 border-b border-brand-violet/30 shadow-[0_8px_32px_rgba(var(--color-violet),0.15)] backdrop-blur-lg h-16 sm:h-20' 
        : 'bg-transparent border-b border-transparent h-20 sm:h-24'
    }`}>
      {/* Scroll Progress Indicator Bar */}
      <motion.div 
        className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-brand-violet via-brand-violet2 to-brand-blue2 origin-left z-[100]" 
        style={{ scaleX }}
      />

      <div className="max-w-7xl mx-auto px-6 h-full flex items-center justify-between gap-4">
        {/* Logo and Brand */}
        <a href="#home" className="flex items-center gap-3 group">
          <Logo className="w-10 h-10 sm:w-12 sm:h-12 group-hover:scale-105 transition-transform duration-300 filter drop-shadow-[0_0_15px_var(--color-violet)]" />
          <div className="flex flex-col text-left">
            <h1 className="text-sm sm:text-base font-bold tracking-tight text-white leading-none">VELQONTECH PVT LTD</h1>
            <p className="text-[9px] sm:text-[11px] text-brand-soft mt-1 leading-none font-medium">Digital Services & Business Support</p>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-8">
          <ul className="flex items-center gap-6">
            {navLinks.map((link) => (
              <li key={link.id}>
                <a
                  href={link.href}
                  className={`text-sm font-semibold transition-colors duration-200 relative py-2 ${
                    activeSection === link.id ? 'text-brand-soft' : 'text-white/80 hover:text-white'
                  }`}
                >
                  {link.name}
                  {activeSection === link.id && (
                    <motion.div
                      layoutId="activeIndicator"
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-brand-violet to-brand-blue2 rounded-full shadow-[0_0_8px_var(--color-violet)]"
                    />
                  )}
                </a>
              </li>
            ))}
          </ul>

          <a href="#contact" className="nav-cta animate-pulse shadow-glow hover:animate-none">
            Get in Touch
          </a>
        </nav>

        {/* Hamburger & Responsive Controls */}
        <div className="flex items-center gap-4 lg:hidden">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="p-2 text-white hover:text-brand-soft transition-colors duration-200"
            aria-label="Toggle Menu"
          >
            {isOpen ? <FiX size={26} /> : <FiMenu size={26} />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="absolute top-16 sm:top-20 left-0 right-0 bg-brand-bg/95 border-b border-white/10 backdrop-blur-lg lg:hidden flex flex-col p-6 gap-6 shadow-xl"
          >
            <ul className="flex flex-col gap-4 text-left">
              {navLinks.map((link) => (
                <li key={link.id}>
                  <a
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className={`text-base font-semibold block py-2 ${
                      activeSection === link.id ? 'text-brand-soft border-l-2 border-brand-violet pl-3' : 'text-white/80 hover:text-white pl-3'
                    }`}
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
            <a
              href="#contact"
              onClick={() => setIsOpen(false)}
              className="nav-cta text-center block w-full py-3 shadow-glow"
            >
              Get in Touch
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
