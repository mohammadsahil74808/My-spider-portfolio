import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import TiltedCard from './TiltedCard';

// Reuse our hero assets
import imgMan from '../assets/man/1775519899126.png';

gsap.registerPlugin(ScrollTrigger);

export default function About() {
  const sectionRef = useRef(null);
  const textContainerRef = useRef(null);
  const imageContainerRef = useRef(null);

  // 1. ScrollTrigger entrance animation
  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
          toggleActions: "play none none reverse"
        }
      });

      const textElements = textContainerRef.current.querySelectorAll('.stagger-reveal');
      const imgElement = imageContainerRef.current;

      tl.fromTo(imgElement,
        { opacity: 0, x: -50 },
        { opacity: 1, x: 0, duration: 1.2, ease: "power3.out" }
      )
        .fromTo(textElements,
          { opacity: 0, y: 40 },
          { opacity: 1, y: 0, duration: 1, stagger: 0.15, ease: "power3.out" },
          "-=0.8"
        );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id='about'
      ref={sectionRef}
      className="relative w-full min-h-screen bg-black flex items-center justify-center pt-12 pb-24 px-6 md:px-12 lg:px-24 overflow-hidden"
    >
      {/* Background Ambience Layer */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-red-900/10 blur-[120px] rounded-full mix-blend-screen" />
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0IiBoZWlnaHQ9IjQiPjxyZWN0IHdpZHRoPSI0IiBoZWlnaHQ9IjQiIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wMiIvPjwvc3ZnPg==')] opacity-30 mix-blend-overlay" />
      </div>

      <div className="max-w-[90rem] w-full grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start relative z-10">

        {/* Left Column: Tilted Card Portrait */}
        <div ref={imageContainerRef} className="w-full flex justify-center">
          <TiltedCard
            imageSrc={imgMan}
            altText="Sahil Portrait"
            captionText="Sahil - Full Stack Developer"
            containerHeight="500px"
            containerWidth="100%"
            imageHeight="500px"
            imageWidth="375px"
            rotateAmplitude={12}
            scaleOnHover={1.05}
            showTooltip={true}
            displayOverlayContent={true}
            overlayContent={
              <div className="absolute bottom-4 left-4 bg-red-600/80 backdrop-blur-md text-white text-[10px] font-black uppercase tracking-widest px-4 py-2 rounded-lg">
                Developer Identity Verified
              </div>
            }
          />
        </div>

        {/* Right Column: Story & Details */}
        <div ref={textContainerRef} className="flex flex-col justify-center space-y-10">

          <div className="overflow-hidden">
            <h2 className="stagger-reveal text-5xl md:text-6xl font-bold tracking-tighter text-white font-sans leading-tight">
              About <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-400 via-red-600 to-red-800 font-serif italic pr-4 drop-shadow-[0_0_30px_rgba(220,38,38,0.7)]">Me</span>
            </h2>
          </div>

          <div className="overflow-hidden">
            <p className="stagger-reveal text-lg md:text-xl text-gray-400 font-light leading-relaxed max-w-xl">
              I am a Computer Science student specializing in Artificial Intelligence and Machine Learning, with a strong focus on building practical and real-world projects. I have experience in full stack development using technologies like React, Node.js, and modern web tools. Along with web development, I actively work on AI-based systems such as voice assistants and automation tools.
            </p>
            <p className="stagger-reveal text-lg md:text-xl text-gray-400 font-light leading-relaxed max-w-xl mt-4">
              I believe in learning by building. Most of my skills come from hands-on projects where I solve real problems, design systems, and continuously improve my development approach.
            </p>
          </div>

          <div className="overflow-hidden">
            <h3 className="stagger-reveal text-2xl font-bold text-white mb-6 uppercase tracking-widest border-b border-red-500/30 pb-2 w-fit">Skills</h3>
            <div className="stagger-reveal grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8 pt-4">
              {[
                { cat: "Programming", items: ["Python", "JavaScript", "C (Basic)"] },
                { cat: "Web Development", items: ["React.js", "Node.js", "Express.js", "HTML/CSS"] },
                { cat: "AI / ML", items: ["Machine Learning", "Voice Assistants", "NLP"] },
                { cat: "Tools", items: ["Git & GitHub", "REST APIs", "Firebase", "VS Code"] }
              ].map((group, i) => (
                <div key={i} className="space-y-3">
                  <h4 className="text-red-500 text-xs font-bold tracking-[0.2em] uppercase">{group.cat}</h4>
                  <div className="flex flex-wrap gap-3">
                    {group.items.map((item, j) => (
                      <span 
                        key={j} 
                        className="animate-text-shimmer text-[10px] font-black tracking-[0.2em] bg-gradient-to-br from-red-600/20 to-transparent px-4 py-2 rounded-lg border border-red-600/30 shadow-[0_0_15px_rgba(220,38,38,0.1)] hover:border-red-500 hover:text-white hover:from-red-600/40 hover:to-red-900/20 hover:shadow-[0_0_25px_rgba(239,68,68,0.4)] transition-all duration-500 cursor-default uppercase"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quote Block */}
          <div className="overflow-hidden mt-6">
            <blockquote className="stagger-reveal border-l-4 border-red-600 pl-6 py-4 bg-red-600/5 rounded-r-lg">
              <p className="text-xl md:text-2xl text-gray-200 font-serif italic">
                “I believe in learning by building. <br /> Logic solve problems, Design creates experience.”
              </p>
            </blockquote>
          </div>

        </div>

      </div>
    </section>
  );
}
