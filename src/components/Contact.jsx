import React from 'react';
import { motion } from 'framer-motion';

export default function Contact() {
  const containerVars = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const itemVars = {
    hidden: { opacity: 0, x: -30 },
    show: { opacity: 1, x: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  const formVars = {
    hidden: { opacity: 0, x: 30 },
    show: { opacity: 1, x: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  return (
    <section id="contact" className="py-24 relative z-20 bg-black/50 border-t border-white/5 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          <motion.div
            variants={containerVars}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-50px" }}
          >
            <motion.h2 variants={itemVars} className="text-4xl md:text-5xl font-serif font-bold text-white mb-6">
              Take the First <span className="text-gold-500">Step</span>
            </motion.h2>
            <motion.p variants={itemVars} className="text-gray-400 text-lg mb-8">
              Fill out the form to schedule a free demo class or counseling session with our academic experts.
            </motion.p>
            
            <div className="space-y-6">
              <motion.div variants={itemVars}>
                <h4 className="text-white font-bold mb-1">Campus Address</h4>
                <p className="text-gray-400">123 Elite Avenue, Knowledge Park<br/>New Delhi, India 110001</p>
              </motion.div>
              <motion.div variants={itemVars}>
                <h4 className="text-white font-bold mb-1">Contact Details</h4>
                <p className="text-gray-400">+91 98765 43210<br/>admissions@elitecoaching.edu</p>
              </motion.div>
            </div>
          </motion.div>

          <motion.div 
            initial="hidden"
            whileInView="show"
            variants={formVars}
            viewport={{ once: true, margin: "-50px" }}
            className="glass-card-dark p-8 rounded-2xl border border-white/10 relative"
          >
            {/* Glow effect behind form */}
            <div className="absolute -inset-1 bg-gradient-to-r from-gold-500/20 to-blue-500/20 blur-xl opacity-30 -z-10 rounded-2xl"></div>
            
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="relative">
                  <input type="text" id="name" className="peer w-full bg-transparent border-b border-gray-600 focus:border-gold-500 text-white pt-4 pb-2 px-0 outline-none transition-colors" placeholder=" " required />
                  <label htmlFor="name" className="absolute left-0 top-4 text-gray-500 text-sm transition-all peer-focus:-top-2 peer-focus:text-xs peer-focus:text-gold-500 peer-not-placeholder-shown:-top-2 peer-not-placeholder-shown:text-xs">Full Name</label>
                </div>
                <div className="relative">
                  <input type="email" id="email" className="peer w-full bg-transparent border-b border-gray-600 focus:border-gold-500 text-white pt-4 pb-2 px-0 outline-none transition-colors" placeholder=" " required />
                  <label htmlFor="email" className="absolute left-0 top-4 text-gray-500 text-sm transition-all peer-focus:-top-2 peer-focus:text-xs peer-focus:text-gold-500 peer-not-placeholder-shown:-top-2 peer-not-placeholder-shown:text-xs">Email Address</label>
                </div>
              </div>
              
              <div className="relative">
                <input type="tel" id="phone" className="peer w-full bg-transparent border-b border-gray-600 focus:border-gold-500 text-white pt-4 pb-2 px-0 outline-none transition-colors" placeholder=" " required />
                <label htmlFor="phone" className="absolute left-0 top-4 text-gray-500 text-sm transition-all peer-focus:-top-2 peer-focus:text-xs peer-focus:text-gold-500 peer-not-placeholder-shown:-top-2 peer-not-placeholder-shown:text-xs">Phone Number</label>
              </div>

              <div className="relative">
                <select id="course" className="peer w-full bg-transparent border-b border-gray-600 focus:border-gold-500 text-white pt-4 pb-2 px-0 outline-none transition-colors appearance-none" required defaultValue="">
                  <option value="" disabled className="bg-charcoal-900">Select a Program</option>
                  <option value="jee" className="bg-charcoal-900">JEE Main & Advanced</option>
                  <option value="neet" className="bg-charcoal-900">NEET Foundation</option>
                  <option value="olympiad" className="bg-charcoal-900">Olympiad Prep</option>
                </select>
                <label htmlFor="course" className="absolute left-0 -top-2 text-gold-500 text-xs">Interested Program</label>
              </div>

              <motion.button 
                whileHover={{ scale: 1.02, boxShadow: "0px 0px 20px rgba(212,175,55,0.4)" }}
                whileTap={{ scale: 0.98 }}
                type="submit" 
                className="w-full bg-gradient-to-r from-gold-500 to-gold-400 text-black py-4 rounded font-bold text-lg transition-all mt-4"
              >
                Submit Request
              </motion.button>
            </form>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
