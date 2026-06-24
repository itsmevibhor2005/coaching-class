import React from 'react';
import { motion } from 'framer-motion';

const testimonials = [
  { name: 'Rohan M.', exam: 'IIT-JEE AIR 45', text: "The conceptual clarity I received here is unmatched. They don't just teach the syllabus; they train your mind to think like a problem solver." },
  { name: 'Aisha K.', exam: 'NEET AIR 112', text: "The faculty's dedication is incredible. The rigorous test series and personalized doubt-clearing sessions were the key to my success in NEET." },
  { name: 'Vikram S.', exam: 'KVPY Scholar', text: "Joining the foundation course was the best decision. It gave me a head start and built a rock-solid base in physics and math." },
];

export default function Testimonials() {
  const containerVars = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  const itemVars = {
    hidden: { opacity: 0, scale: 0.9, y: 30 },
    show: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  return (
    <section id="testimonials" className="py-24 relative z-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-white mb-4">
            Student <span className="text-gold-500">Voices</span>
          </h2>
        </motion.div>

        <motion.div 
          variants={containerVars}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-50px" }}
          className="flex flex-col md:flex-row gap-8 justify-center"
        >
          {testimonials.map((t, i) => (
            <motion.div 
              key={i} 
              variants={itemVars}
              whileHover={{ y: -10, boxShadow: "0px 10px 30px rgba(212,175,55,0.15)" }}
              className="flex-1 glass-card p-8 rounded-2xl relative group cursor-pointer transition-colors duration-300 hover:border-gold-500/50"
            >
              <div className="absolute -top-4 -left-2 text-6xl text-gold-500/20 font-serif group-hover:text-gold-500/40 transition-colors">"</div>
              <p className="text-gray-300 italic mb-6 relative z-10 font-light leading-relaxed group-hover:text-white transition-colors">
                {t.text}
              </p>
              <div className="flex items-center">
                <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-gold-500 to-gold-300 flex items-center justify-center text-black font-bold text-lg group-hover:shadow-[0_0_15px_rgba(212,175,55,0.6)] transition-shadow">
                  {t.name.charAt(0)}
                </div>
                <div className="ml-4">
                  <h4 className="text-white font-bold">{t.name}</h4>
                  <p className="text-gold-400 text-sm">{t.exam}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
