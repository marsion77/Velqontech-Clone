import React from 'react';
import { motion } from 'framer-motion';
import { FiCheck, FiArrowRight } from 'react-icons/fi';

export default function Pricing() {
  const plans = [
    {
      name: "Starter",
      price: "$18",
      period: "/mo",
      desc: "For early-stage requirements and lightweight support workflows.",
      features: [
        "Basic team support",
        "Email assistance",
        "Manual time adding",
        "Reporting access",
        "Content workflow support",
        "Standard response level"
      ],
      isFeatured: false,
      cta: "Get Started"
    },
    {
      name: "Advance",
      price: "$19",
      period: "/mo",
      desc: "For businesses that need broader service coverage and improved visibility.",
      features: [
        "Priority team support",
        "Installed agents",
        "Real-time feedback",
        "Email/chat support",
        "Advanced reporting access",
        "Higher support levels"
      ],
      isFeatured: true,
      cta: "Get Started"
    },
    {
      name: "Team Plan",
      price: "$14",
      period: "/mo",
      desc: "For controlled service delivery and collaborative team operations.",
      features: [
        "Team support",
        "Manual time adding",
        "Email/chat support",
        "Basic reporting access",
        "Workflow coordination",
        "Flexible support model"
      ],
      isFeatured: false,
      cta: "Get Started"
    }
  ];

  return (
    <section id="pricing" className="relative py-28 bg-[#050a2b]/30">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Head */}
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-white/5 backdrop-blur-md">
            <span className="text-xs uppercase tracking-widest text-brand-soft font-semibold">Pricing</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-bold text-white tracking-tight leading-tight">
            Flexible Plans For <br />
            <span className="gradient-text">Growing Teams</span>
          </h2>
          <p className="text-base text-brand-muted font-light max-w-xl mx-auto">
            A polished pricing section that can be edited later based on your exact service packages, workflows, and engagement models.
          </p>
        </div>

        {/* Pricing Cards Grid with Staggered Scroll Reveal */}
        <motion.div 
          variants={{
            hidden: {},
            visible: {
              transition: {
                staggerChildren: 0.1
              }
            }
          }}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch"
        >
          {plans.map((plan, idx) => (
            <motion.div
              key={idx}
              variants={{
                hidden: { opacity: 0, y: 40 },
                visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 70, damping: 15 } }
              }}
              whileHover={{ y: -8 }}
              className={`relative rounded-[32px] p-8 flex flex-col justify-between shadow-2xl backdrop-blur-md transition-all duration-300 ${
                plan.isFeatured 
                  ? 'bg-gradient-to-b from-brand-violet/20 to-white/5 border-2 border-brand-violet/50 lg:-translate-y-4 shadow-brand-violet/10'
                  : 'bg-white/5 border border-white/8 hover:border-white/15'
              }`}
            >
              {plan.isFeatured && (
                <span className="absolute top-5 right-5 px-3 py-1 bg-gradient-to-r from-brand-violet to-brand-blue2 text-white font-bold text-xs rounded-full uppercase tracking-wider">
                  Recommended
                </span>
              )}
              
              <div className="text-left">
                {/* Plan Name */}
                <span className="block text-xs font-mono text-brand-soft/75 uppercase tracking-widest mb-4">{plan.name}</span>
                
                {/* Price */}
                <div className="flex items-baseline mb-4 text-white">
                  <span className="text-5xl font-black tracking-tight">{plan.price}</span>
                  <span className="text-base font-medium text-brand-muted ml-2">{plan.period}</span>
                </div>
                
                {/* Description */}
                <p className="text-sm text-brand-muted font-light leading-relaxed mb-6 border-b border-white/10 pb-6">
                  {plan.desc}
                </p>

                {/* Features List */}
                <ul className="space-y-4 mb-8">
                  {plan.features.map((feature, fIdx) => (
                    <li key={fIdx} className="flex items-start gap-3 text-sm text-brand-muted">
                      <FiCheck className="text-brand-blue2 mt-0.5 flex-shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Action CTA Button */}
              <a
                href="#contact"
                className={`w-full py-3.5 rounded-2xl font-bold text-center flex items-center justify-center gap-2 transition-all duration-200 ${
                  plan.isFeatured
                    ? 'bg-gradient-to-r from-brand-violet to-brand-blue text-white shadow-glow hover:shadow-brand-violet/30 hover:scale-[1.02] active:scale-[0.98]'
                    : 'bg-white/5 border border-white/10 text-white hover:bg-white/10 hover:scale-[1.02] active:scale-[0.98]'
                }`}
              >
                {plan.cta} <FiArrowRight />
              </a>

            </motion.div>
          ))}
        </motion.div>

      </div>
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
    </section>
  );
}
