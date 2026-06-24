import React, { useRef, useEffect } from 'react';
import { Canvas } from '@react-three/fiber';
import { Environment } from '@react-three/drei';
import gsap from 'gsap';
import BlackboardModel from '../three/BlackboardModel';

export default function BlackboardSection() {
  const sectionRef = useRef();
  const contentWrapRef = useRef();
  const canvasContainerRef = useRef();
  
  // Refs for each segment's HTML content
  const segment1Ref = useRef();
  const segment2Ref = useRef();
  const segment3Ref = useRef();
  const segment4Ref = useRef();

  useEffect(() => {
    // Media query for prefers-reduced-motion
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const ctx = gsap.context(() => {
      // Pin the entire section
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: '+=400%', // 4 segments
          scrub: 1,
          pin: true,
          pinSpacing: true,
        }
      });

      if (prefersReducedMotion) {
        // Simple crossfades for reduced motion
        tl.to(segment1Ref.current, { opacity: 0, duration: 1 })
          .to(segment2Ref.current, { opacity: 1, duration: 1 })
          .to(segment2Ref.current, { opacity: 0, duration: 1 }, "+=1")
          .to(segment3Ref.current, { opacity: 1, duration: 1 })
          .to(segment3Ref.current, { opacity: 0, duration: 1 }, "+=1")
          .to(segment4Ref.current, { opacity: 1, duration: 1 });
      } else {
        // Complex Chalk-Wipe + Handwrite-in Transitions
        
        // Initial setup for segment 1 (About Us)
        gsap.set(segment1Ref.current, { opacity: 1, filter: 'blur(0px)', clipPath: 'inset(0 0% 0 0)' });
        gsap.set([segment2Ref.current, segment3Ref.current, segment4Ref.current], { opacity: 0 });

        // SEGMENT 1 -> SEGMENT 2
        tl.addLabel('erase1')
          // Erase segment 1 (Wipe left to right + blur)
          .to(segment1Ref.current, { 
            clipPath: 'inset(0 0 0 100%)', 
            filter: 'blur(4px)', 
            opacity: 0, 
            duration: 0.3 
          }, 'erase1')
          
          .addLabel('write2')
          // Write segment 2 (clip-path reveal rightwards)
          .fromTo(segment2Ref.current, 
            { opacity: 1, clipPath: 'inset(0 100% 0 0)' }, 
            { clipPath: 'inset(0 0% 0 0)', duration: 0.5, ease: 'none' }, 
            'write2'
          )
          // Stagger animate lines up inside segment 2
          .fromTo(segment2Ref.current.querySelectorAll('.chalk-line'), 
            { y: 15, opacity: 0, scale: 0.98, rotation: -1 },
            { y: 0, opacity: 1, scale: 1, rotation: 0, stagger: 0.1, duration: 0.4, ease: 'back.out(1.2)' },
            'write2+=0.1'
          )
          
          .addLabel('hold2', "+=0.5") // Hold period

          // SEGMENT 2 -> SEGMENT 3
          .addLabel('erase2', 'hold2')
          .to(segment2Ref.current, { 
            clipPath: 'inset(0 0 0 100%)', 
            filter: 'blur(4px)', 
            opacity: 0, 
            duration: 0.3 
          }, 'erase2')
          
          .addLabel('write3')
          .fromTo(segment3Ref.current, 
            { opacity: 1, clipPath: 'inset(0 100% 0 0)' }, 
            { clipPath: 'inset(0 0% 0 0)', duration: 0.5, ease: 'none' }, 
            'write3'
          )
          .fromTo(segment3Ref.current.querySelectorAll('.chalk-line'), 
            { y: 15, opacity: 0, scale: 0.98, rotation: -1 },
            { y: 0, opacity: 1, scale: 1, rotation: 0, stagger: 0.1, duration: 0.4, ease: 'back.out(1.2)' },
            'write3+=0.1'
          )
          // Count up stats
          .fromTo(segment3Ref.current.querySelectorAll('.stat-num'),
             { innerText: 0 },
             { innerText: (i, el) => el.dataset.val, duration: 0.5, snap: { innerText: 1 }, ease: 'none'},
             'write3+=0.2'
          )

          .addLabel('hold3', "+=0.5")

          // SEGMENT 3 -> SEGMENT 4
          .addLabel('erase3', 'hold3')
          .to(segment3Ref.current, { 
            clipPath: 'inset(0 0 0 100%)', 
            filter: 'blur(4px)', 
            opacity: 0, 
            duration: 0.3 
          }, 'erase3')
          
          .addLabel('write4')
          .fromTo(segment4Ref.current, 
            { opacity: 1, clipPath: 'inset(0 100% 0 0)' }, 
            { clipPath: 'inset(0 0% 0 0)', duration: 0.5, ease: 'none' }, 
            'write4'
          )
          .fromTo(segment4Ref.current.querySelectorAll('.chalk-line'), 
            { y: 15, opacity: 0, scale: 0.98, rotation: -1 },
            { y: 0, opacity: 1, scale: 1, rotation: 0, stagger: 0.1, duration: 0.4, ease: 'back.out(1.2)' },
            'write4+=0.1'
          );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="relative w-full h-screen bg-transparent z-20 flex items-center justify-center overflow-hidden">
      
      {/* 3D Blackboard Canvas */}
      <div ref={canvasContainerRef} className="absolute inset-0 pointer-events-none">
        <Canvas camera={{ position: [0, 0, 8], fov: 45 }}>
          <ambientLight intensity={0.5} />
          <directionalLight position={[5, 5, 5]} intensity={1} castShadow />
          <BlackboardModel position={[0, 0, 0]} />
          <Environment preset="night" />
        </Canvas>
      </div>

      {/* HTML Overlay Content on Blackboard */}
      {/* Aspect ratio box roughly matching the 8x4.5 ratio of the 3D board */}
      <div 
        ref={contentWrapRef} 
        className="relative z-10 w-[90%] max-w-[800px] aspect-[16/9] flex items-center justify-center pointer-events-auto"
      >
        {/* Segment 1: About Us */}
        <div ref={segment1Ref} className="absolute inset-0 flex flex-col items-center justify-center text-center p-8">
          <h2 className="font-chalk text-5xl md:text-7xl text-white mb-6">Our Mission</h2>
          <p className="font-chalk text-2xl md:text-3xl text-gray-200 leading-relaxed max-w-2xl">
            To ignite minds and empower students with the knowledge and strategy needed to conquer their goals.
          </p>
        </div>

        {/* Segment 2: Courses */}
        <div ref={segment2Ref} className="absolute inset-0 flex flex-col items-center justify-center text-left p-8 opacity-0">
          <h2 className="font-chalk text-5xl md:text-7xl text-white mb-8 chalk-line">Courses We Offer</h2>
          <ul className="space-y-4">
            {['JEE Main & Advanced Prep', 'NEET Medical Foundation', 'Olympiad Training', 'Board Exam Excellence'].map((course, i) => (
              <li key={i} className="font-chalk text-3xl text-gray-200 flex items-center chalk-line">
                <span className="text-gold-400 mr-4">-</span> {course}
              </li>
            ))}
          </ul>
        </div>

        {/* Segment 3: Why Choose Us (Stats) */}
        <div ref={segment3Ref} className="absolute inset-0 flex flex-col items-center justify-center text-center p-8 opacity-0">
          <h2 className="font-chalk text-5xl md:text-7xl text-white mb-12 chalk-line">Why Choose Us?</h2>
          <div className="grid grid-cols-2 gap-12 w-full max-w-xl">
            <div className="chalk-line">
              <div className="font-chalk text-6xl text-gold-400 font-bold mb-2">
                <span className="stat-num" data-val="15">0</span>+
              </div>
              <div className="font-chalk text-2xl text-gray-200">Years Experience</div>
            </div>
            <div className="chalk-line">
              <div className="font-chalk text-6xl text-gold-400 font-bold mb-2">
                <span className="stat-num" data-val="98">0</span>%
              </div>
              <div className="font-chalk text-2xl text-gray-200">Success Rate</div>
            </div>
            <div className="chalk-line col-span-2">
              <div className="font-chalk text-6xl text-gold-400 font-bold mb-2">
                <span className="stat-num" data-val="5000">0</span>+
              </div>
              <div className="font-chalk text-2xl text-gray-200">Students Mentored</div>
            </div>
          </div>
        </div>

        {/* Segment 4: Closing */}
        <div ref={segment4Ref} className="absolute inset-0 flex flex-col items-center justify-center text-center p-8 opacity-0">
          <h2 className="font-chalk text-6xl md:text-8xl text-white mb-6 chalk-line">Ready to Start?</h2>
          <p className="font-chalk text-3xl text-gold-400 chalk-line">Join the Elite today.</p>
        </div>
      </div>
      
    </section>
  );
}
