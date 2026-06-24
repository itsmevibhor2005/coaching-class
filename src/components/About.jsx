import React from 'react';
import { motion } from 'framer-motion';

export default function About() {
  const containerVars = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  const itemVars = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
  };

  return (
    <section id="about" className="py-24 relative z-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          <motion.div 
            variants={containerVars}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-100px" }}
            className="space-y-8"
          >
            <motion.h2 variants={itemVars} className="text-4xl md:text-5xl font-serif font-bold text-white">
              Redefining <span className="text-gold-500">Excellence</span>
            </motion.h2>
            <motion.div variants={itemVars} className="w-20 h-1 bg-gold-500 rounded-full"></motion.div>
            <motion.p variants={itemVars} className="text-lg text-gray-300 leading-relaxed">
              At Elite Coaching Center, we don't just teach; we mentor. Founded on the principle that every student has untapped potential, our rigorous methodology is designed to stretch boundaries and foster deep analytical thinking.
            </motion.p>
            <motion.p variants={itemVars} className="text-lg text-gray-300 leading-relaxed">
              With a team of IITian and seasoned faculty, we provide an ecosystem where ambition meets expert guidance. From foundational learning to advanced problem-solving, our structured programs ensure you are always one step ahead.
            </motion.p>
            
            <motion.button 
              variants={itemVars}
              whileHover={{ x: 10 }}
              className="text-gold-500 font-bold uppercase tracking-widest text-sm border-b-2 border-transparent hover:border-gold-500 transition-colors duration-300 pb-1 flex items-center group"
            >
              Read Our Story
              <span className="ml-2">→</span>
            </motion.button>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.8, rotateX: 10 }}
            whileInView={{ opacity: 1, scale: 1, rotateX: 0 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            viewport={{ once: true, margin: "-100px" }}
            className="relative"
          >
            {/* Glassmorphism abstract frame */}
            <motion.div 
              animate={{ rotate: [3, 5, 3] }}
              transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
              className="absolute inset-0 bg-gradient-to-tr from-gold-500/20 to-transparent rounded-2xl transform rotate-3 scale-105 glass-card -z-10"
            ></motion.div>
            <motion.div 
              whileHover={{ scale: 1.02, boxShadow: "0px 0px 30px rgba(212,175,55,0.2)" }}
              className="glass-card-dark rounded-2xl p-8 border border-gold-500/20 relative overflow-hidden group"
            >
              {/* Decorative lighting */}
              <div className="absolute -top-20 -right-20 w-40 h-40 bg-gold-500/20 blur-3xl rounded-full"></div>
              
              <div className="aspect-square relative z-10 flex items-center justify-center">
                {/* Fallback geometric design since we don't have a specific image */}
                <div className="w-full h-full border border-white/10 rounded-xl bg-black/50 flex items-center justify-center relative overflow-hidden">
                  <div className="absolute w-[200%] h-[200%] bg-[linear-gradient(45deg,transparent_45%,rgba(212,175,55,0.1)_50%,transparent_55%)] animate-[spin_10s_linear_infinite]"></div>
                  <div className="text-center">
                    <h3 className="font-serif text-3xl text-white mb-2">Since 2008</h3>
                    <p className="text-gold-400 font-medium tracking-widest uppercase">Shaping Futures</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
