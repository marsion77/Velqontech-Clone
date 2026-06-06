import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Portfolio() {
  const [filter, setFilter] = useState('all');

  const categories = [
    { name: 'All', id: 'all' },
    { name: 'Publishing', id: 'publishing' },
    { name: 'Operations', id: 'operations' },
    { name: 'Creative', id: 'creative' }
  ];

  const projects = [
    {
      id: 1,
      title: "XML, ePub & Accessibility Projects",
      category: "publishing",
      tagLabel: "Publishing",
      desc: "Structured digital publishing workflows covering XML conversion, ePub production, and accessible PDF remediation."
    },
    {
      id: 2,
      title: "Data Entry & Medical Coding",
      category: "operations",
      tagLabel: "Operations",
      desc: "Operational support services designed for accuracy, process consistency, and scalable structured data management."
    },
    {
      id: 3,
      title: "Responsive Web Designing",
      category: "creative",
      tagLabel: "Creative",
      desc: "Professional website design solutions that improve business visibility, credibility, and digital customer experience."
    }
  ];

  const filteredProjects = filter === 'all' 
    ? projects 
    : projects.filter(p => p.category === filter);

  return (
    <section id="portfolio" className="relative py-28 bg-brand-bg">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-white/5 backdrop-blur-md">
            <span className="text-xs uppercase tracking-widest text-brand-soft font-semibold font-mono">Portfolio</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight leading-tight">
            Service <span className="gradient-text">Showcase</span>
          </h2>
          <p className="text-base text-brand-muted font-light max-w-xl mx-auto">
            A polished presentation of the service areas that define Velqontech’s operational strength and digital execution capability.
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex justify-center flex-wrap gap-3 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setFilter(cat.id)}
              className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 border ${
                filter === cat.id
                  ? 'bg-gradient-to-r from-brand-violet to-brand-blue border-brand-violet text-white shadow-glow'
                  : 'bg-white/5 border-white/10 text-brand-muted hover:bg-white/10 hover:text-white'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                key={project.id}
                className="bg-white/5 border border-white/8 rounded-[24px] p-8 flex flex-col justify-between text-left shadow-xl group hover:border-brand-violet/20"
              >
                <div>
                  {/* Tag */}
                  <span className="inline-block px-3.5 py-1.5 rounded-full bg-brand-violet/10 text-brand-soft font-semibold text-xs tracking-wider uppercase mb-6 border border-brand-violet/15">
                    {project.tagLabel}
                  </span>
                  
                  <h3 className="text-xl font-bold text-white mb-4 tracking-tight leading-tight group-hover:text-brand-soft transition-colors duration-200">
                    {project.title}
                  </h3>
                  
                  {/* Description */}
                  <p className="text-brand-muted text-sm font-light leading-relaxed">
                    {project.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

      </div>
      
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
    </section>
  );
}
