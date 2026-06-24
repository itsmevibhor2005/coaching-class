import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { Trophy } from 'lucide-react';

export default function Results() {
  const sectionRef = useRef();

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.result-num',
        { innerText: 0 },
        {
          innerText: (i, el) => el.dataset.val,
          duration: 2,
          snap: { innerText: 1 },
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 75%',
          }
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="results" ref={sectionRef} className="py-24 relative z-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        
        <Trophy className="w-16 h-16 text-gold-500 mx-auto mb-6 opacity-80 drop-shadow-[0_0_15px_rgba(212,175,55,0.5)]" />
        
        <h2 className="text-4xl md:text-5xl font-serif font-bold text-white mb-16">
          A Legacy of <span className="text-gold-500">Triumph</span>
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          
          <div className="glass-card-dark p-8 rounded-2xl border-t border-gold-500/20 hover:-translate-y-2 hover:shadow-[0_0_25px_rgba(212,175,55,0.2)] transition-all duration-300">
            <div className="text-5xl md:text-6xl font-serif font-bold text-white mb-2 flex justify-center">
              <span className="result-num" data-val="50">0</span>+
            </div>
            <p className="text-gray-400 font-medium tracking-wide uppercase text-sm">Top 100 AIR<br/>(JEE Advanced)</p>
          </div>
          
          <div className="glass-card-dark p-8 rounded-2xl border-t border-gold-500/20 hover:-translate-y-2 hover:shadow-[0_0_25px_rgba(212,175,55,0.2)] transition-all duration-300">
            <div className="text-5xl md:text-6xl font-serif font-bold text-white mb-2 flex justify-center">
              <span className="result-num" data-val="120">0</span>+
            </div>
            <p className="text-gray-400 font-medium tracking-wide uppercase text-sm">Selections in<br/>Top Medical Colleges</p>
          </div>

          <div className="glass-card-dark p-8 rounded-2xl border-t border-gold-500/20 hover:-translate-y-2 hover:shadow-[0_0_25px_rgba(212,175,55,0.2)] transition-all duration-300">
            <div className="text-5xl md:text-6xl font-serif font-bold text-white mb-2 flex justify-center">
              <span className="result-num" data-val="98">0</span>%
            </div>
            <p className="text-gray-400 font-medium tracking-wide uppercase text-sm">Board Exam<br/>Distinctions</p>
          </div>

          <div className="glass-card-dark p-8 rounded-2xl border-t border-gold-500/20 hover:-translate-y-2 hover:shadow-[0_0_25px_rgba(212,175,55,0.2)] transition-all duration-300">
            <div className="text-5xl md:text-6xl font-serif font-bold text-white mb-2 flex justify-center">
              <span className="result-num" data-val="15">0</span>k+
            </div>
            <p className="text-gray-400 font-medium tracking-wide uppercase text-sm">Total<br/>Alumni</p>
          </div>

        </div>
      </div>
    </section>
  );
}
