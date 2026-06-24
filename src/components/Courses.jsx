import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const courses = [
  {
    title: 'JEE Main & Advanced',
    desc: 'Rigorous 2-year program for engineering aspirants focusing on deep conceptual clarity and advanced problem-solving.',
    color: 'from-blue-500/20 to-transparent',
    accent: 'text-blue-400',
    border: 'group-hover:border-blue-500/50',
    glow: 'group-hover:shadow-[0_0_30px_rgba(59,130,246,0.2)]'
  },
  {
    title: 'NEET Foundation',
    desc: 'Comprehensive biology, physics, and chemistry curriculum designed to secure top ranks in medical entrances.',
    color: 'from-green-500/20 to-transparent',
    accent: 'text-green-400',
    border: 'group-hover:border-green-500/50',
    glow: 'group-hover:shadow-[0_0_30px_rgba(34,197,94,0.2)]'
  },
  {
    title: 'Olympiad Excellence',
    desc: 'Specialized training for national and international math and science Olympiads (NSO, IMO, KVPY).',
    color: 'from-gold-500/20 to-transparent',
    accent: 'text-gold-400',
    border: 'group-hover:border-gold-500/50',
    glow: 'group-hover:shadow-[0_0_30px_rgba(212,175,55,0.2)]'
  }
];

export default function Courses() {
  const sectionRef = useRef();
  const cardsRef = useRef([]);
  cardsRef.current = [];

  const addToRefs = el => {
    if (el && !cardsRef.current.includes(el)) {
      cardsRef.current.push(el);
    }
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(cardsRef.current,
        { opacity: 0, y: 50 },
        {
          opacity: 1, y: 0,
          stagger: 0.15,
          duration: 0.8,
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

  // Simple CSS 3D Tilt effect
  const handleMouseMove = (e, ref) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    const rotateX = ((y - centerY) / centerY) * -10;
    const rotateY = ((x - centerX) / centerX) * 10;
    
    el.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
  };

  const handleMouseLeave = (ref) => {
    const el = ref.current;
    if (!el) return;
    el.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
  };

  return (
    <section id="courses" ref={sectionRef} className="py-24 relative z-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-white mb-4">
            Elite <span className="text-gold-500">Programs</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            Structured curriculums engineered for peak performance and absolute mastery.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {courses.map((course, index) => {
            const cardRef = useRef();
            return (
              <div 
                key={index} 
                ref={addToRefs}
                className="perspective-1000"
              >
                <div 
                  ref={cardRef}
                  onMouseMove={(e) => handleMouseMove(e, cardRef)}
                  onMouseLeave={() => handleMouseLeave(cardRef)}
                  className={`group relative w-full h-full glass-card-dark rounded-2xl p-8 border border-white/10 transition-all duration-300 transform-gpu ${course.border} ${course.glow} cursor-pointer flex flex-col justify-between`}
                  style={{ transition: 'box-shadow 0.3s ease, border-color 0.3s ease, transform 0.1s ease-out' }}
                >
                  {/* Background gradient overlay */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${course.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl pointer-events-none`}></div>
                  
                  <div className="relative z-10">
                    <h3 className={`text-2xl font-serif font-bold text-white mb-4 ${course.accent} transition-colors duration-300`}>
                      {course.title}
                    </h3>
                    <p className="text-gray-300 leading-relaxed font-light mb-8">
                      {course.desc}
                    </p>
                  </div>
                  
                  <div className="relative z-10 flex items-center justify-between border-t border-white/10 pt-6 group-hover:border-white/20 transition-colors">
                    <span className="text-sm uppercase tracking-widest text-gray-400 font-semibold group-hover:text-white transition-colors">View Details</span>
                    <span className={`transform translate-x-0 group-hover:translate-x-2 transition-transform duration-300 ${course.accent}`}>→</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
