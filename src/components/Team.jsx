import React from 'react';
import { motion } from 'framer-motion';
import { FiLinkedin, FiMail, FiGlobe } from 'react-icons/fi';

export default function Team() {
  const members = [
    {
      name: "Abdul Ajees",
      role: "CEO & Founder",
      initials: "AA",
      gradient: "from-brand-violet to-brand-blue2",
      bio: "Leading Velqontech with a strong focus on business growth, service excellence, client trust, and long-term digital transformation."
    },
    {
      name: "Ram Kumar",
      role: "Business Developer",
      initials: "RK",
      gradient: "from-brand-blue2 to-brand-blue",
      bio: "Supporting business expansion through proactive communication, market coordination, and client engagement initiatives."
    }
  ];

  return (
    <section id="team" className="relative py-28 bg-brand-bg transition-colors duration-500">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Head */}
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-white/5 backdrop-blur-md">
            <span className="text-xs uppercase tracking-widest text-brand-soft font-semibold font-mono">Our Team</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight leading-tight">
            Leadership <span className="gradient-text">Team</span>
          </h2>
          <p className="text-base text-brand-muted font-light leading-relaxed max-w-xl mx-auto">
            Our expert team leads the way in delivering exceptional digital services and business support solutions.
          </p>
        </div>

        {/* Team Grid with Staggered Scroll Reveal */}
        <motion.div 
          variants={{
            hidden: {},
            visible: {
              transition: {
                staggerChildren: 0.12
              }
            }
          }}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto"
        >
          {members.map((member, idx) => (
            <motion.div
              key={idx}
              variants={{
                hidden: { opacity: 0, y: 35 },
                visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 80, damping: 14 } }
              }}
              whileHover={{ y: -8 }}
              className="bg-white/5 border border-white/8 rounded-[32px] p-8 text-center shadow-xl hover:border-brand-violet/20 backdrop-blur-md flex flex-col items-center justify-between transition-colors duration-300"
            >
              <div className="w-full flex flex-col items-center">
                {/* Glowing Avatar */}
                <div className={`w-28 h-28 rounded-full bg-gradient-to-br ${member.gradient} p-0.5 shadow-xl hover:scale-105 transition-all duration-300 mb-6 flex items-center justify-center`}>
                  <div className="w-full h-full rounded-full bg-brand-bg flex items-center justify-center text-white text-3xl font-extrabold tracking-wider animate-pulse transition-colors duration-500">
                    {member.initials}
                  </div>
                </div>

                {/* Info */}
                <h3 className="text-2xl font-bold text-white mb-1 tracking-tight">{member.name}</h3>
                <span className="text-sm font-semibold text-brand-soft uppercase tracking-wider block mb-4">{member.role}</span>
                
                <p className="text-brand-muted text-sm font-light leading-relaxed mb-6">
                  {member.bio}
                </p>
              </div>

              {/* Social links */}
              <div className="flex gap-4 border-t border-white/10 pt-6 w-full justify-center">
                <a href="#" className="p-2 border border-white/10 rounded-full text-brand-muted hover:text-white hover:bg-white/5 transition-colors duration-200" aria-label="LinkedIn">
                  <FiLinkedin size={18} />
                </a>
                <a href={`mailto:project@velqontech.com`} className="p-2 border border-white/10 rounded-full text-brand-muted hover:text-white hover:bg-white/5 transition-colors duration-200" aria-label="Email">
                  <FiMail size={18} />
                </a>
                <a href="#" className="p-2 border border-white/10 rounded-full text-brand-muted hover:text-white hover:bg-white/5 transition-colors duration-200" aria-label="Website">
                  <FiGlobe size={18} />
                </a>
              </div>

            </motion.div>
          ))}
        </motion.div>

      </div>
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
    </section>
  );
}
