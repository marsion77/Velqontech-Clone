import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiX, FiCheck, FiArrowRight, FiBookOpen, FiDatabase, FiPlusCircle, FiMonitor, FiEye, FiSettings } from 'react-icons/fi';

export default function Services() {
  const [activeModal, setActiveModal] = useState(null);

  const servicesData = [
    {
      id: "xml",
      title: "XML Services",
      shortDesc: "Structured XML conversion, cleanup, tagging, validation, and output preparation for digital publishing and enterprise content workflows.",
      icon: <FiSettings className="text-brand-violet" />,
      desc: "Velqontech provides structured XML workflows for businesses and publishing operations that require consistency, tagging accuracy, and dependable digital output.",
      points: [
        "Content structuring and XML conversion support",
        "Tag cleanup, validation, and workflow readiness",
        "Publishing and enterprise content preparation",
        "Scalable process support for repeatable delivery"
      ]
    },
    {
      id: "epub",
      title: "ePub Services",
      shortDesc: "Professional ePub creation, formatting, QA support, reflowable and fixed-layout production for publishing-ready delivery.",
      icon: <FiBookOpen className="text-brand-blue2" />,
      desc: "Our ePub service is designed for clean digital reading experiences, strong formatting quality, and professional output across modern devices and platforms.",
      points: [
        "Reflowable and fixed-layout ePub support",
        "Formatting refinement and output optimization",
        "Quality checks for layout, text, and navigation",
        "Publishing-ready digital file preparation"
      ]
    },
    {
      id: "pdf",
      title: "PDF Accessibility",
      shortDesc: "Accessible PDF remediation with proper tagging, reading order correction, alt text support, and compliance-oriented document structure.",
      icon: <FiEye className="text-brand-violet2" />,
      desc: "We help documents become more accessible and professional through remediation workflows that support reading order, tags, and usability.",
      points: [
        "Accessible tagging and document structure",
        "Reading order correction and cleanup",
        "Alt text and content hierarchy refinement",
        "Support for compliance-oriented document delivery"
      ]
    },
    {
      id: "data",
      title: "Data Entry",
      shortDesc: "Accurate and scalable data entry support for structured records, business forms, document indexing, and digital database workflows.",
      icon: <FiDatabase className="text-brand-blue" />,
      desc: "Velqontech supports structured data operations with accuracy-focused entry workflows suited for documents, records, and organized business information.",
      points: [
        "Structured and scalable data entry support",
        "Document indexing and organized record handling",
        "Form-based and database-ready processing",
        "Accuracy-focused operational workflow"
      ]
    },
    {
      id: "medical",
      title: "Medical Coding",
      shortDesc: "Reliable coding support processes designed to improve documentation clarity, workflow efficiency, and structured healthcare record operations.",
      icon: <FiPlusCircle className="text-red-400" />,
      desc: "Our medical coding support workflows are presented with a professional, process-driven approach that emphasizes clarity, consistency, and dependable execution.",
      points: [
        "Structured coding support workflow",
        "Documentation-oriented task handling",
        "Operational accuracy and repeatable process control",
        "Professional support model for healthcare-related services"
      ]
    },
    {
      id: "web",
      title: "Web Designing",
      shortDesc: "Modern business website design with responsive layouts, polished brand presentation, and conversion-focused user experience structure.",
      icon: <FiMonitor className="text-brand-blue2" />,
      desc: "We create polished, responsive, conversion-focused business websites that improve digital presentation and strengthen brand trust.",
      points: [
        "Responsive modern website design",
        "Premium business layout and section structure",
        "Brand-focused visual hierarchy",
        "Conversion-oriented service presentation"
      ]
    }
  ];

  return (
    <section id="services" className="relative py-28 bg-[#050a2b]/30">
      {/* Background visual dividers */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Head */}
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-white/5 backdrop-blur-md">
            <span className="text-xs uppercase tracking-widest text-brand-soft font-semibold font-mono">Our Services</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-bold text-white tracking-tight leading-tight">
            Professional Services Built <br />
            <span className="gradient-text">Around Your Business</span>
          </h2>
          <p className="text-base md:text-lg text-brand-muted font-light leading-relaxed">
            We combine content operations, digital production, and business support capabilities to help clients maintain quality, speed, and operational consistency.
          </p>
        </div>

        {/* Services Grid with Staggered Scroll Reveals */}
        <motion.div 
          variants={{
            hidden: {},
            visible: {
              transition: {
                staggerChildren: 0.08
              }
            }
          }}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {servicesData.map((service) => (
            <motion.div
              key={service.id}
              variants={{
                hidden: { opacity: 0, y: 30 },
                visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 80, damping: 14 } }
              }}
              whileHover={{ 
                y: -8, 
                transition: { duration: 0.2 } 
              }}
              onClick={() => setActiveModal(service)}
              className="glass-card rounded-[24px] p-8 cursor-pointer flex flex-col text-left group"
            >
              {/* Icon */}
              <div className="w-14 h-14 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-center text-2xl mb-6 group-hover:scale-105 group-hover:shadow-glow transition-all duration-300">
                {service.icon}
              </div>

              {/* Title */}
              <h3 className="text-2xl font-bold text-white mb-3 tracking-tight group-hover:text-brand-soft transition-colors duration-300">
                {service.title}
              </h3>

              {/* Short Description */}
              <p className="text-brand-muted font-light text-sm leading-relaxed mb-6 flex-grow">
                {service.shortDesc}
              </p>

              {/* Learn More link */}
              <div className="inline-flex items-center gap-2 text-brand-soft text-sm font-semibold tracking-wide group-hover:gap-3 transition-all duration-300">
                Learn More <FiArrowRight />
              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>

      {/* Details Modal overlay */}
      <AnimatePresence>
        {activeModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-[#020617]/85 backdrop-blur-md"
            onClick={() => setActiveModal(null)}
          >
            {/* Modal Box */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 16 }}
              transition={{ type: "spring", duration: 0.4 }}
              className="w-full max-w-2xl bg-gradient-to-b from-brand-bg2 to-brand-bg border border-white/15 rounded-3xl p-8 shadow-2xl relative max-h-[85vh] overflow-y-auto text-left"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                onClick={() => setActiveModal(null)}
                className="absolute top-6 right-6 w-10 h-10 border border-white/10 rounded-full flex items-center justify-center text-white bg-white/5 hover:bg-white/10 hover:border-white/20 transition-all duration-200"
                aria-label="Close modal"
              >
                <FiX size={18} />
              </button>

              {/* Title Header */}
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-center text-2xl">
                  {activeModal.icon}
                </div>
                <div>
                  <h3 className="text-2xl md:text-3xl font-bold text-white tracking-tight">{activeModal.title}</h3>
                  <span className="text-xs text-brand-soft/70 uppercase tracking-widest font-mono">Service Details</span>
                </div>
              </div>

              {/* Full Description */}
              <p className="text-brand-muted font-light text-base leading-relaxed mb-6">
                {activeModal.desc}
              </p>

              {/* Capabilities checklist */}
              <div className="space-y-4">
                <h4 className="text-sm font-semibold text-white tracking-wider uppercase">Key Workflows</h4>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {activeModal.points.map((point, index) => (
                    <li key={index} className="flex items-start gap-2 text-sm text-brand-muted">
                      <FiCheck className="text-brand-blue2 mt-0.5 flex-shrink-0" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Modal CTA */}
              <div className="mt-8 pt-6 border-t border-white/10 flex justify-end">
                <a
                  href="#contact"
                  onClick={() => setActiveModal(null)}
                  className="btn-gradient px-6 py-3 rounded-full text-sm font-semibold flex items-center gap-2"
                >
                  Get Started <FiArrowRight />
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
    </section>
  );
}
