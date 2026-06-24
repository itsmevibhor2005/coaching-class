import React from 'react';
import { motion } from 'framer-motion';

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.8 // Wait for loader
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.21, 0.47, 0.32, 0.98] } }
  };

  const titleWords = "Master Your".split(" ");
  const sublineText = "Premium coaching tailored for academic excellence and guaranteed success in competitive exams.";

  return (
    <section id="home" className="relative w-full h-screen flex items-center justify-center overflow-hidden z-10 pointer-events-none">
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center pointer-events-auto mt-20"
      >
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold text-white mb-6 leading-tight drop-shadow-2xl overflow-visible flex justify-center flex-wrap gap-x-4 pr-2">
          {titleWords.map((word, i) => (
            <motion.span key={i} variants={itemVariants} className="inline-block">
              {word}
            </motion.span>
          ))}
          <motion.span variants={itemVariants} className="inline-block text-transparent bg-clip-text bg-gradient-to-r from-gold-300 to-gold-500 pr-2 pb-2">
            Future
          </motion.span>
        </h1>
        
        <motion.p variants={itemVariants} className="mt-4 text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto font-light tracking-wide mb-10">
          {sublineText}
        </motion.p>
        
        <motion.div variants={itemVariants} className="flex flex-col sm:flex-row items-center justify-center gap-6">
          <motion.button 
            whileHover={{ scale: 1.05, boxShadow: "0px 0px 20px rgba(212,175,55,0.5)" }}
            whileTap={{ scale: 0.95 }}
            className="bg-gradient-to-r from-gold-500 to-gold-400 text-black px-8 py-4 rounded font-bold text-lg transition-colors w-full sm:w-auto"
          >
            Explore Courses
          </motion.button>
          <motion.button 
            whileHover={{ scale: 1.05, backgroundColor: "rgba(255,255,255,0.05)" }}
            whileTap={{ scale: 0.95 }}
            className="border border-gold-500/50 text-white px-8 py-4 rounded font-bold text-lg hover:border-gold-500 transition-colors w-full sm:w-auto"
          >
            View Success Stories
          </motion.button>
        </motion.div>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0 }} 
        animate={{ opacity: 0.7 }} 
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2 flex flex-col items-center animate-bounce"
      >
        <span className="text-xs uppercase tracking-[0.2em] text-gold-500 mb-2 font-bold">Scroll</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-gold-500 to-transparent"></div>
      </motion.div>
    </section>
  );
}
