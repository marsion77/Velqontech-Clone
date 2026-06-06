import React, { useState, useEffect } from 'react';
import { FiStar, FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import { motion, AnimatePresence } from 'framer-motion';

export default function Testimonials() {
  const [activeSlide, setActiveSlide] = useState(0);

  const testimonialGroups = [
    [
      {
        quote: "Velqontech presents its services with a very professional and premium feel. The structure, clarity, and quality stand out immediately.",
        by: "Sample Client Feedback - Digital Services"
      },
      {
        quote: "The service portfolio looks organized, business-ready, and trustworthy. It gives confidence that the team can handle serious work.",
        by: "Sample Client Feedback - Operations Support"
      },
      {
        quote: "The website now has the kind of premium corporate presence that helps position the company as a strong service partner.",
        by: "Sample Client Feedback - Web & Content"
      }
    ],
    [
      {
        quote: "The blue-violet identity and animation effects make the website feel far more premium than a normal template site.",
        by: "Sample Client Feedback - Brand Experience"
      },
      {
        quote: "Interactive service popups and clean layouts help visitors understand offerings faster and make the site feel more complete.",
        by: "Sample Client Feedback - UX Review"
      },
      {
        quote: "This feels like a serious corporate website with strong presentation quality and better business trust from the first look.",
        by: "Sample Client Feedback - Corporate Profile"
      }
    ]
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % testimonialGroups.length);
    }, 4200);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="testimonials" className="relative py-28 overflow-hidden bg-[#050a2b]/30">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Head */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div className="text-left space-y-4">
            <span className="text-xs uppercase tracking-widest text-brand-soft font-semibold font-mono">Client Perspective</span>
            <h2 className="text-3xl md:text-5xl font-extrabold text-white leading-tight">
              What A <span className="gradient-text">Premium Experience</span> Feels Like
            </h2>
            <p className="text-sm md:text-base text-brand-muted font-light max-w-xl">
              Strong presentation, trust, and structure make a big difference. This slider adds a more complete corporate website experience.
            </p>
          </div>
          
          {/* Slide Navigation Buttons */}
          <div className="flex gap-3">
            <button
              onClick={() => setActiveSlide((prev) => (prev > 0 ? prev - 1 : testimonialGroups.length - 1))}
              className="w-12 h-12 rounded-full border border-white/10 bg-white/5 hover:bg-white/10 text-white flex items-center justify-center transition-colors duration-200"
              aria-label="Previous slide"
            >
              <FiChevronLeft size={20} />
            </button>
            <button
              onClick={() => setActiveSlide((prev) => (prev < testimonialGroups.length - 1 ? prev + 1 : 0))}
              className="w-12 h-12 rounded-full border border-white/10 bg-white/5 hover:bg-white/10 text-white flex items-center justify-center transition-colors duration-200"
              aria-label="Next slide"
            >
              <FiChevronRight size={20} />
            </button>
          </div>
        </div>

        {/* Carousel Container */}
        <div className="relative overflow-hidden w-full">
          <motion.div
            animate={{ x: -100 * activeSlide + '%' }}
            transition={{ type: "spring", stiffness: 100, damping: 20 }}
            className="flex w-full"
          >
            {testimonialGroups.map((group, gIdx) => (
              <div key={gIdx} className="min-w-full grid grid-cols-1 lg:grid-cols-3 gap-8">
                {group.map((item, idx) => (
                  <div
                    key={idx}
                    className="bg-white/5 border border-white/8 rounded-[32px] p-8 flex flex-col justify-between text-left shadow-xl hover:border-brand-violet/20 transition-all duration-300"
                  >
                    <div>
                      {/* Rating Stars */}
                      <div className="flex gap-1 text-yellow-400 mb-6">
                        {[...Array(5)].map((_, i) => (
                          <FiStar key={i} className="fill-yellow-400 text-sm" />
                        ))}
                      </div>
                      
                      {/* Quote */}
                      <p className="text-white text-lg font-light leading-relaxed mb-6 italic">
                        "{item.quote}"
                      </p>
                    </div>
                    
                    {/* Author */}
                    <span className="block text-xs font-semibold text-brand-soft uppercase tracking-wider border-t border-white/10 pt-4">
                      {item.by}
                    </span>
                  </div>
                ))}
              </div>
            ))}
          </motion.div>
        </div>

        {/* Dots Navigator */}
        <div className="flex justify-center gap-2.5 mt-10">
          {testimonialGroups.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setActiveSlide(idx)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                activeSlide === idx 
                  ? 'bg-gradient-to-r from-brand-violet to-brand-blue2 scale-110 shadow-glow'
                  : 'bg-white/10 hover:bg-white/20'
              }`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>

        {/* Band Call-To-Action Ribbon */}
        <motion.div
          id="final-cta"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          className="mt-28 bg-gradient-to-r from-brand-violet/20 to-brand-blue/20 border border-white/15 rounded-[32px] p-8 md:p-12 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-8 text-left backdrop-blur-md"
        >
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-white/5 backdrop-blur-md">
              <span className="text-xs uppercase tracking-widest text-brand-soft font-semibold font-mono">Ready To Start</span>
            </div>
            <h3 className="text-2xl md:text-4xl font-extrabold text-white leading-tight">
              Let's Turn Your Requirement Into A <br />
              <span className="gradient-text">Premium Service Experience</span>
            </h3>
            <p className="text-sm md:text-base text-brand-muted font-light">
              Whether you need XML, ePub, PDF Accessibility, Data Entry, Medical Coding, or Web Designing, Velqontech can present and deliver your services with a sharper, more professional business identity.
            </p>
          </div>
          <div className="flex-shrink-0 flex gap-4">
            <a
              href="#contact"
              className="btn-gradient px-8 py-4 rounded-full text-base font-semibold inline-flex items-center hover:scale-[1.02] active:scale-[0.98] transition-all"
            >
              Start Your Inquiry
            </a>
            <a
              href="#services"
              className="btn-outline px-8 py-4 rounded-full text-base font-semibold inline-flex items-center hover:scale-[1.02] active:scale-[0.98] transition-all border border-white/14"
            >
              Review Services
            </a>
          </div>
        </motion.div>

      </div>
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
    </section>
  );
}
