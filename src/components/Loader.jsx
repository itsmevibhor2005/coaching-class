import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

export default function Loader({ onComplete }) {
  const loaderRef = useRef();
  const textRef = useRef();
  const progressRef = useRef();
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // Simulate loading progress
    let currentProgress = 0;
    const interval = setInterval(() => {
      currentProgress += Math.random() * 15;
      if (currentProgress >= 100) {
        currentProgress = 100;
        clearInterval(interval);
        
        // Outro animation
        gsap.to(textRef.current, { opacity: 0, y: -20, duration: 0.5 });
        gsap.to(progressRef.current, { scaleX: 0, opacity: 0, duration: 0.5, transformOrigin: 'right' });
        
        gsap.to(loaderRef.current, {
          yPercent: -100,
          duration: 1,
          ease: 'power4.inOut',
          delay: 0.5,
          onComplete: onComplete
        });
      }
      setProgress(Math.floor(currentProgress));
    }, 150);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <div ref={loaderRef} className="fixed inset-0 z-[100] bg-[#0a0a0f] flex flex-col items-center justify-center overflow-hidden">
      
      {/* Background glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.1)_0%,transparent_50%)]"></div>

      <div className="relative z-10 flex flex-col items-center">
        {/* Animated Brand */}
        <div ref={textRef} className="text-4xl md:text-6xl font-serif font-bold text-white tracking-widest mb-8 flex overflow-hidden">
          {'ELITE'.split('').map((char, i) => (
            <span 
              key={i} 
              className="inline-block opacity-0 animate-[fadeSlideUp_0.5s_ease-out_forwards]"
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              {char}
            </span>
          ))}
          <span className="text-gold-500 opacity-0 animate-[fadeSlideUp_0.5s_ease-out_forwards]" style={{ animationDelay: '0.5s' }}>.</span>
        </div>

        {/* Progress Line */}
        <div className="w-64 h-[1px] bg-white/10 relative overflow-hidden">
          <div 
            ref={progressRef}
            className="absolute top-0 left-0 h-full bg-gold-500 transition-all duration-200 ease-out"
            style={{ width: `${progress}%` }}
          ></div>
        </div>
        
        {/* Progress Number */}
        <div className="mt-4 text-gold-500 font-mono text-sm tracking-widest">
          {progress.toString().padStart(3, '0')}%
        </div>
      </div>

      <style jsx>{`
        @keyframes fadeSlideUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  );
}
