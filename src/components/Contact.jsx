import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import BorderGlow from './BorderGlow';

gsap.registerPlugin(ScrollTrigger);

export default function Contact() {
  const sectionRef = useRef(null);
  const formRef = useRef(null);
  const groupRef = useRef(null);
  const headingRef = useRef(null);

  const [formData, setFormData] = useState({
    Identity: '',
    Email: '',
    Message: ''
  });
  const [status, setStatus] = useState('IDLE'); // IDLE, SENDING, SUCCESS, ERROR

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('SENDING');
    
    try {
      const response = await fetch("https://formsubmit.co/ajax/sahilansari74808@gmail.com", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          Name: formData.Identity,
          Email: formData.Email,
          Message: formData.Message,
          _subject: `New Mission from Portfolio: ${formData.Identity}`,
          _captcha: "false", // Disable captcha for 1-click experience
          _template: "table" // Clean email format
        }),
      });

      if (response.ok) {
        setStatus('SUCCESS');
        setTimeout(() => {
          setFormData({ Identity: '', Email: '', Message: '' });
          setStatus('IDLE');
        }, 5000);
      } else {
        setStatus('ERROR');
      }
    } catch (error) {
      console.error(error);
      setStatus('ERROR');
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 60%",
        }
      });

      // Initial state: dropped from top with a starting offset for the swing
      gsap.set(groupRef.current, { 
        y: -150, 
        rotation: -8, 
        opacity: 0,
        transformOrigin: "top center"
      });
      gsap.set(formRef.current, { opacity: 0, x: 30 });
      gsap.set(headingRef.current, { opacity: 0, y: 20 });

      // Entrance animation
      tl.to(groupRef.current, { 
        opacity: 1, 
        y: 0, 
        duration: 2, 
        ease: "elastic.out(1, 0.5)" 
      })
      .to(headingRef.current, { opacity: 1, y: 0, duration: 0.8 }, "-=1.2")
      .to(formRef.current, { opacity: 1, x: 0, duration: 1, ease: "power3.out" }, "-=0.8");

      // Continuous Both-Side Sway (Full Pendular Motion)
      gsap.to(groupRef.current, {
        rotation: 8, 
        duration: 3,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="contact" ref={sectionRef} className="relative w-full min-h-screen bg-black flex items-center justify-center py-24 px-6 overflow-hidden">
      
      {/* Atmosphere Background with Red Glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] bg-red-600/[0.03] rounded-full blur-[150px] animate-pulse" />
      </div>

      <div className="max-w-6xl w-full grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center relative z-10">
        
        {/* Left: Perfectly Aligned Swinging Hero (Both Side Swing) */}
        <div className="relative flex flex-col items-center justify-center min-h-[500px] lg:translate-x-12">
          
          <div ref={groupRef} className="relative flex flex-col items-center">
            {/* The "Anchor" Line - Perfectly overlaps the PNG's web */}
            <div className="absolute top-[-350px] left-[52%] -translate-x-1/2 w-[1.5px] h-[450px] bg-gradient-to-b from-transparent via-white/40 to-white shadow-[0_0_15px_white] z-0" />
            
            <div className="relative z-10">
              <img 
                src="/toppng.com-spider-man-png-clipart-spiderman-377x601.png" 
                alt="Hanging Hero" 
                className="w-[280px] md:w-[330px] h-auto object-contain filter drop-shadow-[0_30px_50px_rgba(239,68,68,0.4)] transition-transform duration-500 hover:scale-105"
              />
            </div>
          </div>

          <div ref={headingRef} className="mt-8 text-center">
            <h2 className="text-5xl md:text-7xl font-black italic tracking-tighter text-white uppercase leading-[0.85] select-none">
              Let's <br />
              <span className="text-red-700 animate-pulse drop-shadow-[0_0_40px_rgba(185,28,28,0.7)]">Connect</span>
            </h2>
          </div>
        </div>

        {/* Right: Premium Form or Success State */}
        <div ref={formRef} className="w-full lg:-translate-x-10 relative">
          
          {/* Mission Success Overlay */}
          {status === 'SUCCESS' && (
            <div className="absolute inset-0 z-50 flex flex-col items-center justify-center bg-black/90 backdrop-blur-3xl rounded-[4.5rem] border border-red-600/50 shadow-[0_0_50px_rgba(220,38,38,0.3)] animate-in fade-in zoom-in duration-500">
               <div className="w-24 h-24 mb-8 relative">
                  <div className="absolute inset-0 bg-red-600 rounded-full animate-ping opacity-20" />
                  <div className="relative bg-red-600 w-full h-full rounded-full flex items-center justify-center shadow-[0_0_30px_rgba(220,38,38,1)]">
                    <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <polyline points="20 6 9 17 4 12" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
               </div>
               <h3 className="text-3xl md:text-4xl font-black italic tracking-tighter text-white uppercase mb-2">Mission Accomplished</h3>
               <p className="text-red-500 font-mono text-xs font-bold tracking-[0.4em] uppercase">Data Streamed Successfully</p>
            </div>
          )}

          <div className={`bg-gradient-to-br from-white/[0.05] to-transparent backdrop-blur-3xl p-8 md:p-14 rounded-[4.5rem] border border-white/5 shadow-3xl relative overflow-visible transition-opacity duration-500 ${status === 'SUCCESS' ? 'opacity-0' : 'opacity-100'}`}>
            <div className="absolute top-0 right-14 -translate-y-1/2 bg-red-600/90 text-white px-8 py-2.5 rounded-full text-[10px] font-black uppercase tracking-[0.3em] shadow-[0_10px_30px_rgba(220,38,38,0.4)] z-50">
              Spider-Link
            </div>
            
            <form 
              onSubmit={handleSubmit} 
              className="space-y-8"
            >
              <BorderGlow 
                borderRadius={20} 
                glowRadius={30} 
                glowIntensity={0.8}
                backgroundColor="transparent"
                colors={['#ff0000', '#b91c1c', '#7f1d1d']}
                permanent={true}
                minProximity={0.3}
              >
                <input 
                  type="text" 
                  name="Identity"
                  value={formData.Identity}
                  onChange={handleChange}
                  placeholder="IDENTITY" 
                  className="w-full bg-transparent px-8 py-6 text-white outline-none placeholder:text-gray-700 font-bold tracking-tight border-none" 
                  disabled={status === 'SENDING'}
                  required
                />
              </BorderGlow>

              <BorderGlow 
                borderRadius={20} 
                glowRadius={30} 
                glowIntensity={0.8}
                backgroundColor="transparent"
                colors={['#ff0000', '#b91c1c', '#7f1d1d']}
                permanent={true}
                minProximity={0.3}
              >
                <input 
                  type="email" 
                  name="Email"
                  value={formData.Email}
                  onChange={handleChange}
                  placeholder="COMM LINK (EMAIL)" 
                  className="w-full bg-transparent px-8 py-6 text-white outline-none placeholder:text-gray-700 font-bold tracking-tight border-none" 
                  disabled={status === 'SENDING'}
                  required
                />
              </BorderGlow>

              <BorderGlow 
                borderRadius={24} 
                glowRadius={35} 
                glowIntensity={1}
                backgroundColor="transparent"
                colors={['#ff0000', '#b91c1c', '#7f1d1d']}
                permanent={true}
                minProximity={0.3}
              >
                <textarea 
                  rows="4" 
                  name="Message"
                  value={formData.Message}
                  onChange={handleChange}
                  placeholder="MISSION OBJECTIVES..." 
                  className="w-full bg-transparent px-8 py-6 text-white outline-none resize-none placeholder:text-gray-700 font-bold tracking-tight border-none" 
                  disabled={status === 'SENDING'}
                  required
                />
              </BorderGlow>

              <div className="group relative">
                <div className="absolute -inset-1 bg-gradient-to-r from-red-600 to-red-900 rounded-3xl blur opacity-25 group-hover:opacity-75 transition duration-1000 group-hover:duration-200" />
                <button 
                  type="submit" 
                  disabled={status === 'SENDING'}
                  className="relative w-full py-6 bg-red-700 text-white rounded-3xl font-black uppercase tracking-[0.4em] text-xs transition-all duration-500 hover:bg-white hover:text-black hover:tracking-[0.6em] shadow-2xl active:scale-95 flex items-center justify-center gap-4 overflow-hidden disabled:opacity-50 disabled:cursor-wait"
                >
                  <span className="relative z-10">
                    {status === 'SENDING' ? 'Streaming Data...' : 'Initiate Mission'}
                  </span>
                  {status === 'IDLE' && (
                    <svg className="w-5 h-5 relative z-10 transition-transform duration-500 group-hover:translate-x-2" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="5" y1="12" x2="19" y2="12"></line>
                      <polyline points="12 5 19 12 12 19"></polyline>
                    </svg>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-shimmer" />
                </button>
              </div>

              {status === 'ERROR' && (
                <p className="text-center text-red-500 text-[10px] font-black uppercase tracking-widest mt-4">Mission Failed. Retry Protocol Engaged.</p>
              )}
            </form>
          </div>
        </div>

      </div>

    </section>
  );
}
