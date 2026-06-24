import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';

const faculty = [
  { name: 'Dr. A. Sharma', subject: 'Physics', exp: '15+ Years Exp.', qual: 'Ph.D. IIT Delhi' },
  { name: 'Prof. R. Verma', subject: 'Mathematics', exp: '12+ Years Exp.', qual: 'M.Tech IIT Kanpur' },
  { name: 'Dr. S. Gupta', subject: 'Chemistry', exp: '18+ Years Exp.', qual: 'Ph.D. IISc Bangalore' },
  { name: 'Mrs. K. Iyer', subject: 'Biology', exp: '10+ Years Exp.', qual: 'M.Sc AIIMS' },
];

export default function Faculty() {
  const sectionRef = useRef();

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.faculty-card',
        { opacity: 0, y: 40 },
        {
          opacity: 1, y: 0,
          stagger: 0.1,
          duration: 0.8,
          ease: 'power2.out',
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
    <section id="faculty" ref={sectionRef} className="py-24 relative z-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-white mb-4">
            Meet the <span className="text-gold-500">Mentors</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            Learn from the architects of thousands of success stories.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {faculty.map((member, i) => (
            <div key={i} className="faculty-card group [perspective:1000px]">
              <div className="relative w-full aspect-[3/4] transition-all duration-700 [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)] cursor-pointer">
                
                {/* Front */}
                <div className="absolute inset-0 backface-hidden [backface-visibility:hidden] glass-card-dark border border-white/10 rounded-2xl overflow-hidden flex flex-col justify-end p-6">
                  {/* Placeholder Image gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent z-10"></div>
                  <div className="absolute inset-0 bg-[#1a1a24] opacity-50"></div>
                  
                  <div className="relative z-20">
                    <p className="text-gold-500 text-sm font-bold uppercase tracking-widest mb-1">{member.subject}</p>
                    <h3 className="text-2xl font-serif font-bold text-white">{member.name}</h3>
                  </div>
                </div>

                {/* Back */}
                <div className="absolute inset-0 [backface-visibility:hidden] [transform:rotateY(180deg)] glass-card border border-gold-500/30 rounded-2xl flex flex-col items-center justify-center p-6 text-center shadow-[0_0_20px_rgba(212,175,55,0.1)]">
                  <h3 className="text-2xl font-serif font-bold text-white mb-2">{member.name}</h3>
                  <div className="w-10 h-0.5 bg-gold-500 mb-4"></div>
                  <p className="text-gray-300 font-medium mb-2">{member.qual}</p>
                  <p className="text-gray-400 text-sm">{member.exp}</p>
                  <p className="text-gray-500 text-xs mt-6 italic">Dedicated to pushing boundaries and building strong fundamentals.</p>
                </div>

              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
