import React, { useState, useEffect, useRef } from 'react';
import { motion, useInView, animate } from 'framer-motion';

function Counter({ value, duration = 1.8 }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  useEffect(() => {
    if (!isInView) return;
    
    const end = parseInt(value, 10);
    const controls = animate(0, end, {
      duration: duration,
      ease: "easeOut",
      onUpdate: (latest) => {
        setCount(Math.floor(latest));
      }
    });
    
    return () => controls.stop();
  }, [isInView, value, duration]);

  return <span ref={ref}>{count}</span>;
}

export default function Stats() {
  const statItems = [
    { value: 23, suffix: "+", label: "Years Of Experience" },
    { value: 300, suffix: "%", label: "Year on year Growth" },
    { value: 12, suffix: "+", label: "Countries Of Operation" }
  ];

  const progressSkills = [
    { name: "XML & ePub Workflow Efficiency", percentage: "92%" },
    { name: "PDF Accessibility Process Quality", percentage: "88%" },
    { name: "Business Support Responsiveness", percentage: "94%" }
  ];

  const milestones = [
    {
      year: "2021",
      title: "Company Launch",
      desc: "VELQONTECH PVT LTD began its journey with a focus on structured digital services, content support, and professional client delivery."
    },
    {
      year: "2023",
      title: "Service Expansion",
      desc: "Expanded into broader digital publishing, accessibility, and workflow support capabilities to serve wider client requirements."
    },
    {
      year: "2025",
      title: "Professional Growth",
      desc: "Strengthening premium service delivery with enhanced quality standards, broader digital capabilities, and stronger corporate presentation."
    }
  ];

  return (
    <>
      {/* 1. Who We Are (About Section) */}
      <section id="about" className="relative py-28 overflow-hidden bg-brand-bg">
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            
            {/* Left Info Panel */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              className="space-y-6 text-left"
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-white/5 backdrop-blur-md">
                <span className="text-xs uppercase tracking-widest text-brand-soft font-semibold font-mono">Who We Are</span>
              </div>
              <h3 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight leading-tight">
                Your Trusted <br />
                <span className="gradient-text">Digital Service Partner</span>
              </h3>
              <p className="text-brand-muted font-light leading-relaxed">
                VELQONTECH PVT LTD is a modern service company focused on delivering dependable digital publishing support, accessibility solutions, web design, data operations, and business-ready workflow services.
              </p>
              <p className="text-brand-muted font-light leading-relaxed">
                Our approach combines quality control, structured execution, and professional communication so clients receive reliable outcomes with a premium corporate experience.
              </p>
              <div className="pt-2">
                <a href="#contact" className="btn-gradient px-8 py-3.5 rounded-full text-sm font-bold shadow-lg inline-block">
                  About Us
                </a>
              </div>
            </motion.div>

            {/* Right Visual Panel */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              className="relative min-h-[420px] flex items-center justify-center"
            >
              <div className="absolute w-[280px] h-[280px] rounded-full bg-gradient-radial from-brand-violet/15 to-transparent blur-md animate-blob-1 pointer-events-none"></div>
              
              <div className="w-full max-w-[430px] bg-white/[0.06] border border-white/10 rounded-[28px] p-8 md:p-10 shadow-2xl backdrop-blur-md relative z-10 text-left">
                <h3 className="text-xl md:text-2xl font-bold text-white mb-6">Built For Quality, Speed, And Trust</h3>
                <div className="flex flex-col gap-4">
                  {[
                    "Clear process-driven service delivery",
                    "Scalable support for content and operations",
                    "Strong business presentation and client confidence",
                    "Flexible digital service support across industries"
                  ].map((bullet, idx) => (
                    <motion.div 
                      key={idx}
                      whileHover={{ x: 6 }}
                      className="p-4 rounded-2xl bg-white/5 border border-white/8 text-brand-muted hover:border-brand-violet/20 hover:bg-white/8 transition-all duration-200 text-sm font-light"
                    >
                      {bullet}
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>

          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
      </section>

      {/* 2. Stats Grid Section */}
      <section className="relative py-16 bg-[#050a2b]/30">
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {statItems.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white/5 border border-white/8 backdrop-blur-md rounded-3xl p-8 text-center shadow-xl group hover:border-brand-violet/20"
              >
                <strong className="block text-5xl md:text-6xl font-black bg-gradient-to-r from-brand-violet to-brand-blue2 bg-clip-text text-transparent mb-3">
                  <Counter value={stat.value} />{stat.suffix}
                </strong>
                <span className="text-base text-brand-muted font-medium">{stat.label}</span>
              </motion.div>
            ))}
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
      </section>

      {/* 3. Platform Visual & What We Offer Section */}
      <section className="relative py-28 bg-brand-bg">
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            
            {/* Left Visual Panel */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              className="relative min-h-[420px] flex items-center justify-center order-2 lg:order-1"
            >
              <div className="absolute w-[280px] h-[280px] rounded-full bg-gradient-radial from-brand-blue2/15 to-transparent blur-md animate-blob-2 pointer-events-none"></div>
              
              <div className="w-full max-w-[430px] bg-white/[0.06] border border-white/10 rounded-[28px] p-8 md:p-10 shadow-2xl backdrop-blur-md relative z-10 text-left">
                <h3 className="text-xl md:text-2xl font-bold text-white mb-6">Integrated Digital Workflow Platform</h3>
                <div className="flex flex-col gap-4">
                  {[
                    "Publishing and document workflow support",
                    "Accessibility and structured content services",
                    "Business data and healthcare support operations",
                    "Responsive design and digital presentation solutions"
                  ].map((bullet, idx) => (
                    <motion.div 
                      key={idx}
                      whileHover={{ x: 6 }}
                      className="p-4 rounded-2xl bg-white/5 border border-white/8 text-brand-muted hover:border-brand-violet/20 hover:bg-white/8 transition-all duration-200 text-sm font-light"
                    >
                      {bullet}
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Right Info Panel */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              className="space-y-6 text-left order-1 lg:order-2"
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-white/5 backdrop-blur-md">
                <span className="text-xs uppercase tracking-widest text-brand-soft font-semibold font-mono">What We Offer</span>
              </div>
              <h3 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight leading-tight">
                End-to-End <br />
                <span className="gradient-text">Service Capability</span>
              </h3>
              <p className="text-brand-muted font-light leading-relaxed">
                Velqontech helps businesses and content teams streamline document transformation, digital publishing, accessibility, data handling, and website presentation through professional service execution.
              </p>
              <p className="text-brand-muted font-light leading-relaxed">
                Our service model is designed to balance quality, turnaround, and business impact so every project supports stronger operational performance and client confidence.
              </p>
              
              <div className="pt-2">
                <a href="#portfolio" className="btn-outline px-8 py-3.5 rounded-full text-sm font-bold inline-block border border-white/14">
                  Explore Portfolio
                </a>
              </div>

              {/* Progress Bars */}
              <div className="space-y-6 pt-6 border-t border-white/10">
                {progressSkills.map((skill, index) => (
                  <div key={index} className="space-y-2">
                    <div className="flex justify-between text-xs md:text-sm font-semibold">
                      <span className="text-white">{skill.name}</span>
                      <span className="text-brand-soft">{skill.percentage}</span>
                    </div>
                    <div className="h-3 rounded-full bg-white/5 border border-white/8 overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: skill.percentage }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.2, ease: "easeOut" }}
                        className="h-full rounded-full bg-gradient-to-r from-brand-violet to-brand-blue2"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
      </section>

      {/* 4. Timeline Milestones (Journey Section) */}
      <section id="journey" className="relative py-28 bg-[#050a2b]/20">
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          
          {/* Head */}
          <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-white/5 backdrop-blur-md">
              <span className="text-xs uppercase tracking-widest text-brand-soft font-semibold font-mono">Journey</span>
            </div>
            <h2 className="text-3xl md:text-5xl font-bold text-white tracking-tight leading-tight">
              Our <span className="gradient-text">Growth Timeline</span>
            </h2>
            <p className="text-base text-brand-muted font-light max-w-xl mx-auto">
              Refined alignment, improved spacing, and cleaner visual balance for a more premium and professional business presentation.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {milestones.map((milestone, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.5, delay: idx * 0.15 }}
                whileHover={{ y: -6 }}
                className="bg-white/5 border border-white/8 rounded-3xl p-8 backdrop-blur-sm text-left shadow-xl group hover:border-brand-violet/20 flex flex-col justify-start min-h-[280px]"
              >
                <span className="block text-5xl font-black bg-gradient-to-r from-brand-violet to-brand-blue2 bg-clip-text text-transparent mb-4">
                  {milestone.year}
                </span>
                <h4 className="text-xl font-bold text-white mb-3 tracking-tight group-hover:text-brand-soft transition-colors duration-200">
                  {milestone.title}
                </h4>
                <p className="text-sm text-brand-muted font-light leading-relaxed">
                  {milestone.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
      </section>
    </>
  );
}
