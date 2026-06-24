import React from 'react';
import { motion } from 'framer-motion';
import { Target, BookOpen, Users, Award, Zap, Brain } from 'lucide-react';

const features = [
  { icon: Target, title: 'Precision Strategy', desc: 'Targeted study plans designed for maximum output with minimal burnout.' },
  { icon: Brain, title: 'Analytical Approach', desc: 'Moving beyond rote memorization to deep conceptual problem-solving.' },
  { icon: Users, title: 'Small Batches', desc: 'Personalized attention ensuring no student is left behind in the curriculum.' },
  { icon: BookOpen, title: 'Premium Material', desc: 'Exhaustive, high-quality study resources updated with latest exam patterns.' },
  { icon: Zap, title: 'Regular Testing', desc: 'All-India mock test series to benchmark performance and build exam temperament.' },
  { icon: Award, title: 'Proven Track Record', desc: 'Consistently producing top 100 rankers year after year since inception.' }
];

export default function WhyUs() {
  const containerVars = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const itemVars = {
    hidden: { opacity: 0, y: 40 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  return (
    <section id="whyus" className="py-24 relative z-20 bg-black/30 border-y border-white/5 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-white mb-4">
            The Elite <span className="text-gold-500">Advantage</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            What sets us apart is our uncompromising commitment to excellence.
          </p>
        </motion.div>

        <motion.div 
          variants={containerVars}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12"
        >
          {features.map((feat, i) => (
            <motion.div 
              key={i} 
              variants={itemVars}
              whileHover={{ y: -5 }}
              className="flex items-start space-x-6 group cursor-pointer"
            >
              <motion.div 
                animate={{ y: [0, -5, 0] }}
                transition={{ repeat: Infinity, duration: 2 + i * 0.2, ease: "easeInOut" }}
                className="flex-shrink-0 w-14 h-14 rounded-full bg-gold-500/10 flex items-center justify-center border border-gold-500/30 group-hover:bg-gold-500/20 group-hover:border-gold-500/60 transition-colors duration-300 group-hover:shadow-[0_0_20px_rgba(212,175,55,0.4)]"
              >
                <feat.icon className="text-gold-500 w-6 h-6" />
              </motion.div>
              <div>
                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-gold-400 transition-colors">{feat.title}</h3>
                <p className="text-gray-400 leading-relaxed group-hover:text-gray-300 transition-colors">
                  {feat.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
