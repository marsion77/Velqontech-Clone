import React from 'react';
import { Logo } from './Navbar';

export default function Footer() {
  return (
    <footer className="relative bg-brand-bg/95 pt-20 pb-8 border-t border-white/10 z-20 transition-colors duration-500 backdrop-blur-md">
      
      {/* 4-Column Grid */}
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 text-left mb-16">
        
        {/* Column 1: Brand details (4 cols) */}
        <div className="lg:col-span-4 space-y-4 flex flex-col items-start text-left">
          <div className="flex items-center gap-3">
            <Logo className="w-12 h-12 filter drop-shadow-[0_0_10px_var(--color-violet)]" />
            <div className="text-left">
              <h4 className="text-base font-bold text-white leading-none animate-pulse">VELQONTECH PVT LTD</h4>
              <span className="text-[11px] text-brand-soft font-semibold font-mono tracking-widest block mt-1">Digital Services & Business Support</span>
            </div>
          </div>
          <p className="text-xs md:text-sm text-brand-muted font-light leading-relaxed max-w-sm">
            A premium service company delivering XML, ePub, PDF Accessibility, Data Entry, Medical Coding, Web Designing, and structured digital support solutions.
          </p>
        </div>

        {/* Column 2: Quick Links (2 cols) */}
        <div className="lg:col-span-2 space-y-4">
          <h4 className="text-sm font-bold uppercase tracking-wider text-white font-mono">Quick Links</h4>
          <ul className="space-y-2.5">
            {['Home', 'Services', 'Journey', 'Portfolio', 'Contact'].map((link) => (
              <li key={link}>
                <a
                  href={`#${link.toLowerCase()}`}
                  className="text-sm text-brand-muted hover:text-brand-soft hover:underline transition-colors duration-200"
                >
                  {link}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 3: Services (3 cols) */}
        <div className="lg:col-span-3 space-y-4">
          <h4 className="text-sm font-bold uppercase tracking-wider text-white font-mono">Services</h4>
          <ul className="space-y-2.5">
            {['XML Services', 'ePub Services', 'PDF Accessibility', 'Data Entry', 'Medical Coding', 'Web Designing'].map((svc) => (
              <li key={svc}>
                <a
                  href="#services"
                  className="text-sm text-brand-muted hover:text-brand-soft hover:underline transition-colors duration-200"
                >
                  {svc}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 4: Contact Info (3 cols) */}
        <div className="lg:col-span-3 space-y-4 text-left">
          <h4 className="text-sm font-bold uppercase tracking-wider text-white font-mono">Contact Info</h4>
          <ul className="space-y-2.5 text-sm text-brand-muted font-light leading-relaxed">
            <li>Villupuram, Chennai, Pondicherry, Madurai, India</li>
            <li>
              <a href="mailto:Project@VelqonTech.com" className="hover:text-brand-soft hover:underline block truncate">
                Project@VelqonTech.com
              </a>
              <a href="mailto:info@VelqonTech.com" className="hover:text-brand-soft hover:underline block truncate">
                info@VelqonTech.com
              </a>
            </li>
            <li>
              <a href="tel:+919486619107" className="hover:text-brand-soft hover:underline">
                +91 94866 19107
              </a>
            </li>
            <li>Mon - Sat &#8211; 9 AM - 7 PM IST</li>
          </ul>
        </div>

      </div>

      {/* Copyright Divider */}
      <div className="max-w-7xl mx-auto px-6 border-t border-white/5 pt-8 text-center flex flex-col sm:flex-row items-center justify-between gap-4 text-xs md:text-sm text-brand-muted">
        <span>&copy; {new Date().getFullYear()} VELQONTECH PVT LTD. All rights reserved.</span>
        <span>CIN: U82200TN2025PTC187658</span>
      </div>

    </footer>
  );
}
