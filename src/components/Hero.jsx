import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import gsap from 'gsap';
import { vertexShader, fragmentShader } from './HeroShaders';

import imgSpiderman from '../assets/spiderman/20260407_055437.png';
import imgMan from '../assets/man/1775519899126.png';

export default function Hero() {
  const containerRef = useRef(null);
  const cursorRef = useRef(null);
  const textRef = useRef(null);

  // Create refs to hold things that need cleanup or updates
  const uniformRef = useRef(null);
  const mouseTarget = useRef({ x: 0.5, y: 0.5 });
  const mouseCurrent = useRef({ x: 0.5, y: 0.5 });

  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    if (!containerRef.current) return;

    const container = containerRef.current;

    // Initial Hero Entrance Animation (AOS style smooth fade-up)
    gsap.fromTo(container,
      { opacity: 0, y: 80 },
      { opacity: 1, y: 0, duration: 2, ease: "power3.out", delay: 0.1 }
    );

    // Text entrance animation (Fade down)
    if (textRef.current) {
      gsap.fromTo(textRef.current,
        { opacity: 0, y: -60 },
        { opacity: 1, y: 0, duration: 1.5, ease: "power3.out", delay: 0.8 }
      );
    }

    // 1. Setup Three.js Scene
    const scene = new THREE.Scene();

    // We use an orthographic camera to map perfectly to a screen setup
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance'
    });

    const width = container.clientWidth;
    const height = container.clientHeight;
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    container.appendChild(renderer.domElement);

    // 2. Load textures
    const textureLoader = new THREE.TextureLoader();
    let isTexturesLoaded = false;

    // Define uniforms up front so they can be mutated
    const uniforms = {
      uTexture1: { value: null }, // Spiderman
      uTexture2: { value: null }, // Man
      uMouse: { value: new THREE.Vector2(0.5, 0.5) },
      uHovered: { value: 0.0 }, // 0 to 1 value smoothly handled by GSAP
      uRadius: { value: 0.15 }, // Reveal radius size
      uSoftness: { value: 0.15 }, // Softness of the edge
      uScale: { value: 0.05 }, // Scale zoom amount
      uImageScale: { value: 2.1 }, // Base image size reduction (Higher = smaller image)
      uResolution: { value: new THREE.Vector2(width, height) },
      uImageResolution: { value: new THREE.Vector2(1920, 1080) } // Assuming 16:9 for default
    };

    uniformRef.current = uniforms;

    Promise.all([
      textureLoader.loadAsync(imgSpiderman),
      textureLoader.loadAsync(imgMan)
    ]).then(([tex1, tex2]) => {
      // Improve texture visual quality
      tex1.generateMipmaps = false;
      tex1.minFilter = THREE.LinearFilter;
      tex1.magFilter = THREE.LinearFilter;

      tex2.generateMipmaps = false;
      tex2.minFilter = THREE.LinearFilter;
      tex2.magFilter = THREE.LinearFilter;

      uniforms.uTexture1.value = tex1;
      uniforms.uTexture2.value = tex2;

      // Update image resolution based on the first loaded texture's actual dimensions
      if (tex1.image) {
        uniforms.uImageResolution.value.set(tex1.image.width, tex1.image.height);
      }

      isTexturesLoaded = true;
    });

    // 3. Create full-screen plane geometry and shader material
    const geometry = new THREE.PlaneGeometry(2, 2);
    const material = new THREE.ShaderMaterial({
      vertexShader,
      fragmentShader,
      uniforms
    });

    const mesh = new THREE.Mesh(geometry, material);
    scene.add(mesh);

    // 4. GSAP Ticker for render loop and smooth lerping
    const renderTick = () => {
      if (!isTexturesLoaded) return;

      // Lerp the mouse coordinates smoothly
      mouseCurrent.current.x = gsap.utils.interpolate(mouseCurrent.current.x, mouseTarget.current.x, 0.1);
      mouseCurrent.current.y = gsap.utils.interpolate(mouseCurrent.current.y, mouseTarget.current.y, 0.1);

      uniforms.uMouse.value.set(mouseCurrent.current.x, mouseCurrent.current.y);

      // Also update DOM custom cursor position if needed
      if (cursorRef.current) {
        gsap.set(cursorRef.current, {
          x: mouseCurrent.current.x * width,
          y: mouseCurrent.current.y * height, // using normalized, so 0 top wait...
          // Actually threejs UV y is 0 bottom, 1 top. But our uMouse is updated below. Let's fix cursor DOM below.
        });
      }

      renderer.render(scene, camera);
    };

    gsap.ticker.add(renderTick);

    // 5. Setup interaction event handlers
    const onMouseMove = (e) => {
      const rect = container.getBoundingClientRect();
      const x = (e.clientX - rect.left) / width;
      // In Three.js UV space, Y=0 is bottom, Y=1 is top.
      const y = 1.0 - ((e.clientY - rect.top) / height);

      mouseTarget.current.x = x;
      mouseTarget.current.y = y;

      // For DOM cursor, use standard coordinates
      if (cursorRef.current) {
        // Just store regular pixel coords in DOM cursor directly for zero latency, 
        // to have a quick cursor overlay if desired
        gsap.to(cursorRef.current, {
          x: e.clientX,
          y: e.clientY,
          duration: 0.1,
          ease: "power2.out"
        });
      }
    };

    const onMouseEnter = () => {
      setIsHovered(true);
      gsap.to(uniforms.uHovered, {
        value: 1.0,
        duration: 1.2,
        ease: "power3.out"
      });
      if (cursorRef.current) {
        gsap.to(cursorRef.current, { scale: 1, opacity: 1, duration: 0.3 });
      }
    };

    const onMouseLeave = () => {
      setIsHovered(false);
      gsap.to(uniforms.uHovered, {
        value: 0.0,
        duration: 1.2,
        ease: "power3.out"
      });
      if (cursorRef.current) {
        gsap.to(cursorRef.current, { scale: 0, opacity: 0, duration: 0.3 });
      }
    };

    container.addEventListener('mousemove', onMouseMove);
    container.addEventListener('mouseenter', onMouseEnter);
    container.addEventListener('mouseleave', onMouseLeave);

    // 6. Handle resize
    const onResize = () => {
      const w = container.clientWidth;
      const h = container.clientHeight;
      renderer.setSize(w, h);
      uniforms.uResolution.value.set(w, h);
    };

    window.addEventListener('resize', onResize);

    // Mobile fallback (Tap)
    const onTouch = (e) => {
      if (e.touches.length > 0) {
        const touch = e.touches[0];
        const rect = container.getBoundingClientRect();
        mouseTarget.current.x = (touch.clientX - rect.left) / width;
        mouseTarget.current.y = 1.0 - ((touch.clientY - rect.top) / height);

        // Toggle hover effect on touch
        if (!isHovered) {
          onMouseEnter();
        }
      }
    };

    container.addEventListener('touchstart', onTouch);
    container.addEventListener('touchmove', onTouch);

    // 7. Cleanup
    return () => {
      gsap.ticker.remove(renderTick);
      window.removeEventListener('resize', onResize);
      container.removeEventListener('mousemove', onMouseMove);
      container.removeEventListener('mouseenter', onMouseEnter);
      container.removeEventListener('mouseleave', onMouseLeave);
      container.removeEventListener('touchstart', onTouch);
      container.removeEventListener('touchmove', onTouch);

      container.removeChild(renderer.domElement);
      renderer.dispose();
      material.dispose();
      geometry.dispose();
      // NOTE: should realistically dispose textures too 
    };
  }, []);

  return (
    <div className="relative w-screen h-screen overflow-hidden bg-black flex items-center justify-center">
      {/* Three.js Canvas Container */}
      <div
        ref={containerRef}
        className="absolute inset-0 z-0 select-none"
      />

      {/* Custom Cursor / Light Bloom Overlay */}
      <div
        ref={cursorRef}
        className="fixed top-0 left-0 w-20 h-20 rounded-full pointer-events-none z-20 mix-blend-screen opacity-0 scale-0"
        style={{
          background: 'radial-gradient(circle, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0) 70%)',
          transform: 'translate(-50%, -50%)' // Center the glow on the mouse point
        }}
      />

      {/* Foreground UI Components */}
      <div ref={textRef} className="absolute inset-x-0 bottom-8 z-10 pointer-events-none flex flex-col justify-end mx-auto w-full max-w-[90rem] px-8 lg:px-16 pb-8">
        <div className="absolute inset-x-0 bottom-0 h-[60vh] bg-gradient-to-t from-black via-black/40 to-transparent pointer-events-none z-0" />
        <div
          className="w-full flex flex-col md:flex-row justify-between md:items-end transition-all duration-700 ease-out transform gap-10"
          style={{ transform: isHovered ? 'translateY(-20px)' : 'translateY(0px)' }}
        >

          {/* Left Side: Intro and Title */}
          <div className="flex-1 max-w-lg lg:max-w-xl text-left">
            <p className="text-sm md:text-base text-red-500 font-bold tracking-[0.3em] uppercase mb-6 animate-shine-red">
              Hi, I’m Sahil
            </p>

            <h1 className="text-3xl md:text-5xl lg:text-[1rem] xl:text-[4.5rem] font-bold tracking-tighter drop-shadow-[0_10px_10px_rgba(255,0,0,0.3)] leading-[1.05] font-sans text-white">
              Full Stack Developer<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-red-400 font-serif italic font-light pr-2 animate-shine-red">AI & ML</span> Enthusiast
            </h1>
          </div>

          {/* Right Side: Description and CTA */}
          <div className=" flex-1 max-w-md text-left md:text-right flex flex-col md:items-end">
            <p className="w-110 text-lg md:text-xl text-gray-400 drop-shadow-xl font-light tracking-wide leading-relaxed mb-8">
              I build scalable web applications, AI-powered systems, and real-world digital solutions using modern technologies.
            </p>

            <div className="group relative pointer-events-auto">
              <div className="absolute -inset-1 bg-gradient-to-r from-red-600 to-red-900 rounded-full blur opacity-25 group-hover:opacity-75 transition duration-1000 group-hover:duration-200" />
              <a 
                href="#projects"
                className="relative px-10 py-4 rounded-full border border-red-600/30 text-white text-sm tracking-[0.3em] uppercase font-black transition-all duration-500 backdrop-blur-md shadow-2xl flex items-center gap-3 overflow-hidden bg-black/60 !no-underline"
              >
                <span className="relative z-10 !text-red-500 group-hover:!text-white transition-colors duration-300">Explore Projects</span>
                <svg className="w-5 h-5 relative z-10 transition-transform duration-500 group-hover:translate-x-2" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="5" y1="12" x2="19" y2="12"></line>
                  <polyline points="12 5 19 12 12 19"></polyline>
                </svg>
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:animate-shimmer" />
              </a>
            </div>
          </div>

        </div>
      </div>

      {/* Overlay border/frame for cinematic effect */}
      <div className="absolute inset-0 border-[10px] border-red-600/5 z-20 pointer-events-none" />
      <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-black/80 to-transparent z-10 pointer-events-none" />
      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black to-transparent z-10 pointer-events-none" />
    </div>
  );
}
