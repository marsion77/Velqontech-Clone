import React from 'react';
import { motion } from 'framer-motion';
import { FiCpu } from 'react-icons/fi';

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 24 },
    visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 100 } }
  };

  const badgeData = [
    { value: "6+", label: "Core business services" },
    { value: "Pro", label: "Corporate delivery model" },
    { value: "Fast", label: "Structured service support" },
  ];

  const capabilityList = [
    "XML and ePub production support",
    "PDF accessibility remediation",
    "Data entry and medical coding workflows",
    "Web designing and business support services"
  ];

  return (
    <section id="home" className="relative min-h-[90vh] flex items-center pt-28 pb-12 md:pt-36 md:pb-20 overflow-hidden">
      {/* Background Orbs and Grid Overlay */}
      <div className="absolute inset-0 grid-overlay opacity-10 pointer-events-none z-0"></div>
      
      {/* Floating Glowing Blobs */}
      <div className="absolute top-[10%] -left-[10%] w-[250px] md:w-[400px] h-[250px] md:h-[400px] rounded-full bg-brand-violet/20 blur-[90px] animate-blob-1 pointer-events-none z-0"></div>
      <div className="absolute bottom-[10%] right-[5%] w-[220px] md:w-[350px] h-[220px] md:h-[350px] rounded-full bg-brand-blue/20 blur-[80px] animate-blob-2 pointer-events-none z-0"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Text Column */}
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="lg:col-span-7 space-y-6 md:space-y-8 text-center lg:text-left flex flex-col items-center lg:items-start"
          >
            {/* Eyebrow */}
            <motion.div variants={itemVariants} className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-md">
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-blue2 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-blue2"></span>
              </span>
              <span className="text-xs tracking-wider uppercase text-brand-soft font-semibold">Welcome to Velqontech Pvt Ltd</span>
            </motion.div>

            {/* Title */}
            <motion.h2 
              variants={itemVariants} 
              className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-extrabold leading-tight tracking-tight text-white max-w-3xl"
            >
              Premium Digital Solutions <br />
              <span className="gradient-text">With Corporate-Ready Delivery</span>
            </motion.h2>

            {/* Description */}
            <motion.p 
              variants={itemVariants} 
              className="text-base sm:text-lg md:text-xl text-brand-muted max-w-2xl font-light leading-relaxed"
            >
              VELQONTECH PVT LTD offers XML, ePub, PDF Accessibility, Data Entry, Medical Coding, Web Designing, and managed digital support services with a professional, scalable, and quality-focused approach for modern businesses.
            </motion.p>

            {/* Action Buttons */}
            <motion.div variants={itemVariants} className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-2 w-full">
              <a href="#contact" className="btn-gradient px-8 py-3.5 rounded-full text-base font-bold shadow-lg w-full sm:w-auto text-center">
                Get in Touch
              </a>
              <a href="#services" className="btn-outline px-8 py-3.5 rounded-full text-base font-bold border border-white/14 w-full sm:w-auto text-center">
                Explore Services
              </a>
            </motion.div>

            {/* Badges Grid */}
            <motion.div 
              variants={itemVariants}
              className="grid grid-cols-3 gap-4 w-full max-w-lg pt-6 border-t border-white/10"
            >
              {badgeData.map((badge, idx) => (
                <div key={idx} className="bg-white/5 border border-white/8 backdrop-blur-sm rounded-2xl p-3 md:p-4 shadow-xl hover:bg-white/8 transition-colors duration-300">
                  <strong className="block text-xl sm:text-2xl md:text-3xl font-bold text-white mb-1">{badge.value}</strong>
                  <span className="text-[10px] sm:text-xs text-brand-muted font-medium">{badge.label}</span>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right Visual Column */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="lg:col-span-5 relative flex items-center justify-center min-h-[360px] sm:min-h-[440px] lg:min-h-[480px]"
          >
            {/* Animated Rotating Background Rings (Responsively Scaled to Avoid Overflow) */}
            <div className="absolute w-[280px] h-[280px] sm:w-[360px] sm:h-[360px] md:w-[440px] md:h-[440px] rounded-full border border-brand-violet/10 shadow-[inset_0_0_40px_rgba(255,255,255,0.01)] animate-spin-slow pointer-events-none"></div>
            <div className="absolute w-[220px] h-[220px] sm:w-[280px] sm:h-[280px] md:w-[340px] md:h-[340px] rounded-full border border-brand-blue2/10 border-dashed animate-spin-reverse-slow pointer-events-none"></div>
            <div className="absolute w-[160px] h-[160px] sm:w-[200px] sm:h-[200px] md:w-[240px] md:h-[240px] rounded-full border border-brand-violet2/20 pointer-events-none"></div>

            {/* Foreground Live Hub Card */}
            <motion.div 
              whileHover={{ y: -6 }}
              className="relative w-full max-w-[380px] sm:max-w-[420px] bg-gradient-to-b from-white/12 to-white/6 border border-white/12 rounded-[32px] p-6 sm:p-8 shadow-2xl backdrop-blur-xl z-10 animate-heroPulse"
            >
              {/* Card Header (Controls Mockup) */}
              <div className="flex items-center justify-between gap-4 mb-6">
                <div className="flex gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
                  <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
                </div>
                <div className="text-[10px] text-brand-soft/70 font-mono tracking-widest">SERVICE_PORTFOLIO</div>
              </div>

              {/* Central Signal Pulse Visualizer */}
              <div className="flex items-center justify-between gap-4 mb-6 sm:mb-8 bg-white/5 border border-white/10 rounded-2xl p-4">
                {/* Tech Symbol */}
                <div className="w-12 h-12 sm:w-14 sm:h-14 bg-gradient-to-br from-brand-violet/20 to-brand-blue/20 border border-brand-violet/30 rounded-2xl flex items-center justify-center text-brand-violet2 text-xl sm:text-2xl shadow-lg shadow-brand-violet/10">
                  <FiCpu className="animate-pulse" />
                </div>
                
                {/* Horizontal Sliding Indicators */}
                <div className="flex-1 flex flex-col gap-2 overflow-hidden">
                  <div className="h-1.5 sm:h-2 rounded-full bg-gradient-to-r from-brand-violet to-brand-blue2 w-full animate-signal-1"></div>
                  <div className="h-1.5 sm:h-2 rounded-full bg-gradient-to-r from-brand-violet to-brand-blue2 w-[85%] animate-signal-2"></div>
                  <div className="h-1.5 sm:h-2 rounded-full bg-gradient-to-r from-brand-violet to-brand-blue2 w-[65%] animate-signal-3"></div>
                </div>
              </div>

              <h3 className="text-xl sm:text-2xl font-bold text-white mb-2 text-left">Service Portfolio</h3>

              {/* Status List */}
              <ul className="flex flex-col gap-3">
                {capabilityList.map((item, idx) => (
                  <motion.li 
                    key={idx}
                    whileHover={{ x: 6 }}
                    className="flex items-center gap-3 p-3.5 rounded-2xl bg-white/5 border border-white/8 text-brand-muted hover:border-brand-violet/20 hover:bg-white/8 transition-all duration-200 text-left text-xs sm:text-sm"
                  >
                    <span className="text-brand-violet font-bold">&#8250;</span>
                    <span>{item}</span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
