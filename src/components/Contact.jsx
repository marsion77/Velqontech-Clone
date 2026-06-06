import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiSend, FiCheckCircle, FiMapPin, FiMail, FiPhone, FiClock } from 'react-icons/fi';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    service: '',
    message: ''
  });
  
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const contactDetails = [
    { 
      label: "Registered Corporate Office", 
      val: "213/B, Kalaivanar Nagar, NH Service Road, Pattanur, Rayapudupakkam, Villupuram, Tamil Nadu, India - 605111",
      icon: <FiMapPin className="text-brand-violet text-lg" />
    },
    { 
      label: "Operational Centers", 
      val: "Chennai, Pondicherry, and Madurai, Tamil Nadu, India",
      icon: <FiMapPin className="text-brand-blue2 text-lg" />
    },
    { 
      label: "Email Support", 
      val: "Project@VelqonTech.com (Inquiries) | info@VelqonTech.com (General)",
      icon: <FiMail className="text-brand-violet2 text-lg" />
    },
    { 
      label: "Phone & WhatsApp", 
      val: "+91 94866 19107 (Direct Call) | +91 94868 89106 (WhatsApp Support)",
      icon: <FiPhone className="text-brand-blue text-lg" />
    },
    { 
      label: "Business Hours", 
      val: "Monday to Saturday – 9:00 AM to 7:00 PM IST",
      icon: <FiClock className="text-brand-soft text-lg" />
    }
  ];

  const validate = () => {
    let tempErrors = {};
    if (!formData.name.trim()) tempErrors.name = "Name is required";
    if (!formData.email.trim()) {
      tempErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      tempErrors.email = "Email is invalid";
    }
    if (!formData.phone.trim()) tempErrors.phone = "Phone is required";
    if (!formData.company.trim()) tempErrors.company = "Company Name is required";
    if (!formData.service) tempErrors.service = "Please select a service";
    if (!formData.message.trim()) tempErrors.message = "Message cannot be empty";
    
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      setSubmitted(true);
      setTimeout(() => {
        setSubmitted(false);
        setFormData({ name: '', email: '', phone: '', company: '', service: '', message: '' });
      }, 5000);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    if (errors[name]) {
      setErrors({ ...errors, [name]: '' });
    }
  };

  return (
    <section id="contact" className="relative py-28 bg-brand-bg transition-colors duration-500">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Outer Grid Wrapper with Reveal Variants */}
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={{
            hidden: {},
            visible: {
              transition: {
                staggerChildren: 0.15
              }
            }
          }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-stretch"
        >
          
          {/* Left Panel: Contact Form */}
          <motion.div 
            variants={{
              hidden: { opacity: 0, x: -30 },
              visible: { opacity: 1, x: 0, transition: { type: "spring", stiffness: 60, damping: 15 } }
            }}
            className="bg-white/5 border border-white/8 rounded-[32px] p-8 md:p-10 shadow-2xl backdrop-blur-md text-left flex flex-col justify-between"
          >
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-white/5 backdrop-blur-md mb-6">
                <span className="text-xs uppercase tracking-widest text-brand-soft font-semibold font-mono">Contact</span>
              </div>
              <h2 className="text-3xl md:text-5xl font-extrabold text-white leading-tight mb-4">
                Let's Build Your <br />
                <span className="gradient-text">Next Project</span>
              </h2>
              <p className="text-sm md:text-base text-brand-muted font-light leading-relaxed mb-8">
                Share your requirement and our team can help you choose the right service model for your business.
              </p>
            </div>
            
            <AnimatePresence mode="wait">
              {!submitted ? (
                <motion.form
                  key="contact-form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit}
                  className="space-y-5"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {/* Name */}
                    <div className="space-y-1">
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        placeholder="Name"
                        className={`w-full px-5 py-4 bg-white/5 border rounded-2xl text-white outline-none focus:bg-white/8 focus:border-brand-violet/50 focus:ring-4 focus:ring-brand-violet/10 transition-all duration-200 placeholder:text-brand-muted/70 ${
                          errors.name ? 'border-red-500/50' : 'border-white/10'
                        }`}
                      />
                      {errors.name && <span className="text-xs text-red-400 font-medium pl-2">{errors.name}</span>}
                    </div>

                    {/* Email */}
                    <div className="space-y-1">
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="Email"
                        className={`w-full px-5 py-4 bg-white/5 border rounded-2xl text-white outline-none focus:bg-white/8 focus:border-brand-violet/50 focus:ring-4 focus:ring-brand-violet/10 transition-all duration-200 placeholder:text-brand-muted/70 ${
                          errors.email ? 'border-red-500/50' : 'border-white/10'
                        }`}
                      />
                      {errors.email && <span className="text-xs text-red-400 font-medium pl-2">{errors.email}</span>}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {/* Phone */}
                    <div className="space-y-1">
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        placeholder="Phone"
                        className={`w-full px-5 py-4 bg-white/5 border rounded-2xl text-white outline-none focus:bg-white/8 focus:border-brand-violet/50 focus:ring-4 focus:ring-brand-violet/10 transition-all duration-200 placeholder:text-brand-muted/70 ${
                          errors.phone ? 'border-red-500/50' : 'border-white/10'
                        }`}
                      />
                      {errors.phone && <span className="text-xs text-red-400 font-medium pl-2">{errors.phone}</span>}
                    </div>

                    {/* Company Name */}
                    <div className="space-y-1">
                      <input
                        type="text"
                        name="company"
                        value={formData.company}
                        onChange={handleInputChange}
                        placeholder="Company Name"
                        className={`w-full px-5 py-4 bg-white/5 border rounded-2xl text-white outline-none focus:bg-white/8 focus:border-brand-violet/50 focus:ring-4 focus:ring-brand-violet/10 transition-all duration-200 placeholder:text-brand-muted/70 ${
                          errors.company ? 'border-red-500/50' : 'border-white/10'
                        }`}
                      />
                      {errors.company && <span className="text-xs text-red-400 font-medium pl-2">{errors.company}</span>}
                    </div>
                  </div>

                  {/* Dropdown service (full width) */}
                  <div className="space-y-1">
                    <select
                      name="service"
                      value={formData.service}
                      onChange={handleInputChange}
                      className={`w-full px-5 py-4 bg-white/5 border rounded-2xl text-white outline-none focus:bg-white/8 focus:border-brand-violet/50 focus:ring-4 focus:ring-brand-violet/10 transition-all duration-200 appearance-none ${
                        errors.service ? 'border-red-500/50' : 'border-white/10'
                      }`}
                    >
                      <option value="" disabled className="bg-brand-bg text-white/50">Service Required</option>
                      <option value="XML Services" className="bg-brand-bg2 text-white">XML Services</option>
                      <option value="ePub Services" className="bg-brand-bg2 text-white">ePub Services</option>
                      <option value="PDF Accessibility" className="bg-brand-bg2 text-white">PDF Accessibility</option>
                      <option value="Data Entry" className="bg-brand-bg2 text-white">Data Entry</option>
                      <option value="Medical Coding" className="bg-brand-bg2 text-white">Medical Coding</option>
                      <option value="Web Designing" className="bg-brand-bg2 text-white">Web Designing</option>
                    </select>
                    {errors.service && <span className="text-xs text-red-400 font-medium pl-2">{errors.service}</span>}
                  </div>

                  {/* Message Textarea */}
                  <div className="space-y-1">
                    <textarea
                      name="message"
                      rows="6"
                      value={formData.message}
                      onChange={handleInputChange}
                      placeholder="Message"
                      className={`w-full px-5 py-4 bg-white/5 border rounded-2xl text-white outline-none focus:bg-white/8 focus:border-brand-violet/50 focus:ring-4 focus:ring-brand-violet/10 transition-all duration-200 placeholder:text-brand-muted/70 resize-none ${
                        errors.message ? 'border-red-500/50' : 'border-white/10'
                      }`}
                    ></textarea>
                    {errors.message && <span className="text-xs text-red-400 font-medium pl-2">{errors.message}</span>}
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    className="btn-gradient w-full py-4 rounded-2xl flex items-center justify-center gap-2 font-bold text-base hover:scale-[1.01] active:scale-[0.99] shadow-glow"
                  >
                    Send Inquiry <FiSend />
                  </button>
                </motion.form>
              ) : (
                <motion.div
                  key="submit-success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex flex-col items-center justify-center py-16 text-center space-y-4"
                >
                  <FiCheckCircle className="text-brand-blue2 text-6xl animate-bounce" />
                  <h4 className="text-2xl font-bold text-white">Request Submitted!</h4>
                  <p className="text-brand-muted font-light max-w-sm">
                    Thank you. Your inquiry has been submitted successfully!
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>

          {/* Right Panel: Contact info */}
          <motion.div 
            variants={{
              hidden: { opacity: 0, x: 30 },
              visible: { opacity: 1, x: 0, transition: { type: "spring", stiffness: 60, damping: 15 } }
            }}
            className="bg-white/5 border border-white/8 rounded-[32px] p-8 md:p-10 shadow-2xl backdrop-blur-md text-left flex flex-col justify-between"
          >
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-white/5 backdrop-blur-md mb-6">
                <span className="text-xs uppercase tracking-widest text-brand-soft font-semibold font-mono">Contact Information</span>
              </div>
              <h3 className="text-3xl md:text-4xl font-bold text-white tracking-tight mb-4">Reach Our Team</h3>
              <p className="text-sm md:text-base text-brand-muted font-light leading-relaxed mb-8">
                We are ready to provide custom content and operations workflows to match your corporate goals. Connect via call, email, or WhatsApp.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4">
              {contactDetails.map((detail, index) => (
                <div key={index} className="info-card flex items-start gap-4 p-5 bg-white/5 border border-white/8 rounded-2xl hover:border-brand-violet/20 hover:bg-white/8 transition-all duration-300">
                  <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center flex-shrink-0">
                    {detail.icon}
                  </div>
                  <div className="flex flex-col">
                    <strong className="text-white text-[11px] font-semibold uppercase tracking-wider font-mono mb-1">{detail.label}</strong>
                    <span className="text-brand-muted text-sm font-light leading-relaxed">{detail.val}</span>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

        </motion.div>

      </div>
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
    </section>
  );
}
