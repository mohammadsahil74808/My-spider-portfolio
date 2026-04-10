import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const JOURNEY = [
  { year: '2021', title: 'The Beginning', desc: 'Completed 12th Grade (Science). Started exploring the world of technology and logic.' },
  { year: '2022', title: 'Foundation', desc: 'Joined B.Tech in CSE (AI & ML). Mastered C and Python basics. Built first mini-projects.' },
  { year: '2023', title: 'Deep Dive', desc: 'Explored Full Stack Web Dev (MERN). Built AI Voice Assistants and a Marketplace prototype.' },
  { year: '2024', title: 'Scale & Impact', desc: 'Developed Campus Navigator and Campus Mart. Specialized in building real-world AI-powered solutions.' }
];

export default function Timeline() {
  const sectionRef = useRef(null);
  const lineRef = useRef(null);
  const itemsRef = useRef([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animate the vertical line drawing down
      gsap.fromTo(lineRef.current, 
        { scaleY: 0 }, 
        { 
          scaleY: 1, 
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top center",
            end: "bottom center",
            scrub: true
          }
        }
      );

      // Animate items appearing as we scroll
      itemsRef.current.forEach((item, index) => {
        gsap.fromTo(item, 
          { opacity: 0, x: index % 2 === 0 ? -50 : 50 },
          { 
            opacity: 1, 
            x: 0, 
            duration: 1,
            scrollTrigger: {
              trigger: item,
              start: "top 80%",
              toggleActions: "play none none reverse"
            }
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="timeline" ref={sectionRef} className="relative min-h-screen py-20 bg-black overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-red-900/[0.05] rounded-full blur-[150px] pointer-events-none animate-pulse" />
      
      <div className="max-w-7xl mx-auto px-6 relative">
        <div className="text-center mb-16 relative z-20">
          <h2 className="text-5xl md:text-7xl font-black tracking-tighter text-white uppercase italic leading-none">
            The <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-red-900 drop-shadow-[0_0_30px_rgba(220,38,38,0.5)]">Journey</span>
          </h2>
          <p className="text-red-500/60 mt-4 tracking-[0.5em] uppercase text-xs font-bold font-mono">Mapping the path of growth</p>
          
          {/* Decorative Web Behind Heading */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] opacity-10 pointer-events-none">
            <svg viewBox="0 0 100 100" className="w-full h-full text-white animate-spin-slow">
              <path d="M50 0 L50 100 M0 50 L100 50 M15 15 L85 85 M15 85 L85 15" stroke="currentColor" strokeWidth="0.5" />
              <circle cx="50" cy="50" r="10" stroke="currentColor" fill="none" strokeWidth="0.5" />
              <circle cx="50" cy="50" r="20" stroke="currentColor" fill="none" strokeWidth="0.5" />
              <circle cx="50" cy="50" r="30" stroke="currentColor" fill="none" strokeWidth="0.5" />
            </svg>
          </div>
        </div>

        <div className="relative pt-12">
          {/* The Spider Web Connection (Thematic Line) */}
          <div className="absolute left-1/2 top-0 bottom-0 -translate-x-1/2 z-10 w-[200px] pointer-events-none opacity-40">
            <svg width="100%" height="100%" preserveAspectRatio="none" className="overflow-visible">
              <defs>
                <linearGradient id="web-gradient" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#ef4444" stopOpacity="0" />
                  <stop offset="50%" stopColor="#ef4444" stopOpacity="1" />
                  <stop offset="100%" stopColor="#991b1b" stopOpacity="0" />
                </linearGradient>
              </defs>
              
              {/* Main "Rope" */}
              <rect 
                ref={lineRef}
                x="99" y="0" width="2" height="100%" 
                fill="url(#web-gradient)"
                className="origin-top shadow-[0_0_15px_rgba(220,38,38,0.8)]" 
              />
              
              {/* Decorative Web Strands (CSS generated or SVG paths) */}
              <circle cx="100" cy="15%" r="40" fill="none" stroke="#ef4444" strokeWidth="0.2" strokeDasharray="2 4" />
              <circle cx="100" cy="40%" r="60" fill="none" stroke="#ef4444" strokeWidth="0.2" strokeDasharray="3 6" />
              <circle cx="100" cy="65%" r="50" fill="none" stroke="#ef4444" strokeWidth="0.2" strokeDasharray="1 5" />
              <circle cx="100" cy="90%" r="70" fill="none" stroke="#ef4444" strokeWidth="0.2" strokeDasharray="4 8" />
            </svg>
          </div>

          {/* Timeline Items */}
          <div className="space-y-24">
            {JOURNEY.map((item, index) => (
              <div 
                key={index} 
                ref={el => itemsRef.current[index] = el}
                className={`flex flex-col md:flex-row items-center justify-between w-full relative ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}
              >
                {/* Visual Interceptor (The Web Node) */}
                <div className="absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 z-20 group">
                   <div className="w-8 h-8 rounded-full bg-black border border-red-600 flex items-center justify-center shadow-[0_0_20px_rgba(220,38,38,0.4)] group-hover:scale-125 group-hover:bg-red-600 transition-all duration-500">
                      <div className="w-2 h-2 rounded-full bg-white animate-pulse" />
                   </div>
                   {/* Web Strands radiating from node */}
                   <div className="absolute inset-0 -z-10 w-24 h-24 -translate-x-1/2 -translate-y-1/2 left-1/2 top-1/2 opacity-20 pointer-events-none group-hover:opacity-60 transition-opacity">
                      <svg viewBox="0 0 100 100" className="w-full h-full text-red-500">
                        <line x1="50" y1="50" x2="0" y2="0" stroke="currentColor" strokeWidth="0.5" />
                        <line x1="50" y1="50" x2="100" y2="0" stroke="currentColor" strokeWidth="0.5" />
                        <line x1="50" y1="50" x2="0" y2="100" stroke="currentColor" strokeWidth="0.5" />
                        <line x1="50" y1="50" x2="100" y2="100" stroke="currentColor" strokeWidth="0.5" />
                      </svg>
                   </div>
                </div>
                
                {/* Content Box */}
                <div className="w-full md:w-[42%] p-10 bg-gradient-to-br from-white/5 to-transparent backdrop-blur-2xl rounded-3xl border border-white/5 hover:border-red-600/30 transition-all duration-700 group relative overflow-hidden shadow-2xl">
                  {/* Glassmorphism Shine */}
                  <div className="absolute inset-0 bg-gradient-to-tr from-red-600/0 via-red-600/5 to-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                  
                  <div className="absolute -top-6 -right-6 text-9xl font-black text-white/[0.02] group-hover:text-red-600/[0.05] transition-all duration-700 pointer-events-none uppercase italic transform group-hover:scale-110">
                    {item.year}
                  </div>
                  
                  <div className="relative z-10">
                    <div className="text-red-500 font-mono text-[10px] font-bold tracking-[0.4em] uppercase mb-4 opacity-50 group-hover:opacity-100 transition-opacity">
                      Archived_Data // {item.year}
                    </div>
                    <h3 className="text-3xl font-bold text-white mb-6 group-hover:text-red-500 transition-colors tracking-tight uppercase italic">{item.title}</h3>
                    <p className="text-gray-400 leading-relaxed font-light text-lg">{item.desc}</p>
                  </div>
                </div>
                
                {/* Spacer (Hidden on mobile) */}
                <div className="hidden md:block w-[42%]" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
