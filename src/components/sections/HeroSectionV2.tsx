"use client";

import React, { useEffect, useRef } from "react";
import { WorldBackground } from "@/components/world/WorldBackground";
import { CloudLayer } from "@/components/world/CloudLayer";
import { BirdLayer } from "@/components/world/BirdLayer";
import { ParticleLayer } from "@/components/world/ParticleLayer";
import { GrassLayer } from "@/components/world/GrassLayer";
import { GithubIcon, LinkedinIcon } from "@/components/ui/icons";
import { motion, useScroll, useTransform, useMotionTemplate } from "framer-motion";

export function HeroSectionV2() {
  const skills = [
    "React.js", "Node.js", "Express.js", "MongoDB", 
    "JavaScript", "Python", "PHP", "SQL", "AI Integration"
  ];

  const sectionRef = useRef<HTMLElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"]
  });

  // Scale the grass up massively (1x to 15x) as user scrolls down through the 200vh section
  const grassScale = useTransform(scrollYProgress, [0, 1], [1, 15]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!sectionRef.current) return;
      
      // Calculate normalized mouse position (-1 to 1)
      const x = (e.clientX / window.innerWidth - 0.5) * 2;
      const y = (e.clientY / window.innerHeight - 0.5) * 2;
      
      requestAnimationFrame(() => {
        if (sectionRef.current) {
          sectionRef.current.style.setProperty('--mouse-x', x.toString());
          sectionRef.current.style.setProperty('--mouse-y', y.toString());
        }
      });
    };
    
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <section ref={sectionRef} id="home" className="relative min-h-screen w-full flex flex-col justify-center font-body overflow-hidden">
      <WorldBackground type="hero-kingdom" className="absolute inset-0 z-0">
        
        {/* Layer 1: Sky and Far Clouds */}
        <CloudLayer type="cloud-far" zIndex={10} />
        <CloudLayer type="cloud-mid" zIndex={11} />
        <CloudLayer type="cloud-near" zIndex={12} />

        {/* Layer 2: Bird Flocks */}
        <BirdLayer zIndex={15} />

        {/* Layer 2.2: Subtle God Rays (Blending into clouds) */}
        <div className="absolute inset-0 pointer-events-none z-[16] overflow-hidden mix-blend-screen">
          {/* Ray 1 - Main wide ray */}
          <div 
            className="absolute top-[-10%] left-[-10%] w-[150vw] h-[25vh] origin-top-left transform rotate-[35deg]"
            style={{
              background: "linear-gradient(to right, rgba(255, 255, 220, 0.08) 0%, rgba(255, 255, 220, 0.03) 40%, transparent 100%)",
              filter: "blur(40px)"
            }}
          />
          {/* Ray 2 - Sharper core ray */}
          <div 
            className="absolute top-[-5%] left-[-5%] w-[150vw] h-[10vh] origin-top-left transform rotate-[28deg]"
            style={{
              background: "linear-gradient(to right, rgba(255, 255, 240, 0.10) 0%, rgba(255, 255, 240, 0.04) 50%, transparent 100%)",
              filter: "blur(20px)"
            }}
          />
          {/* Ray 3 - Steep angled soft ray */}
          <div 
            className="absolute top-[-15%] left-[5%] w-[150vw] h-[35vh] origin-top-left transform rotate-[45deg]"
            style={{
              background: "linear-gradient(to right, rgba(255, 250, 200, 0.05) 0%, rgba(255, 250, 200, 0.01) 60%, transparent 100%)",
              filter: "blur(60px)"
            }}
          />
        </div>

        {/* Layer 2.5: Global Canvas Particles (Behind text protection) */}
        <ParticleLayer zIndex={18} opacity={0.8} />

        {/* Background Overlay - Smooth gradient for text contrast without hard blur seams */}
        <div 
          className="absolute inset-0 w-full h-full pointer-events-none z-[20]" 
          style={{ background: "linear-gradient(to right, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.3) 40%, transparent 70%)" }}
        />

        {/* Layer 3: Hero Content */}
        <div className="relative z-[25] max-w-7xl mx-auto px-8 md:px-16 lg:px-24 w-full h-full flex flex-col items-start justify-center pt-20 pb-[35vh]">
          
          {/* Unboxed Content - Sits directly on the environment */}
          <div className="flex flex-col items-start text-left w-full">
            
            {/* Small Label */}
            <div className="mb-4">
              <span 
                className="text-xs md:text-sm text-amber-300 font-heading font-bold tracking-[0.4em] uppercase"
                style={{ textShadow: "0 2px 4px rgba(0,0,0,0.8), 0 1px 2px rgba(0,0,0,0.6)" }}
              >
                The Kingdom of Dreams
              </span>
            </div>
            
            {/* Main Heading */}
            <h1 
              className="text-5xl md:text-[5rem] font-semibold tracking-tight text-white font-heading leading-tight mb-4"
              style={{ textShadow: "0 4px 24px rgba(0,0,0,0.45), 0 2px 12px rgba(0,0,0,0.35)" }}
            >
              Ben Sebastian
            </h1>
            
            {/* Subtitle - Stacked vertically */}
            <div 
              className="flex flex-col gap-1 text-base md:text-xl text-white font-body font-medium tracking-widest mb-6"
              style={{ textShadow: "0 2px 6px rgba(0,0,0,0.8), 0 1px 3px rgba(0,0,0,0.6)" }}
            >
              <span>Software Engineer</span>
              <span className="text-white/70 text-sm md:text-base">Full Stack Developer</span>
              <span className="text-white/70 text-sm md:text-base">AI Explorer</span>
            </div>
            
            {/* Description */}
            <div className="mb-8 max-w-[550px]">
              <p 
                className="text-white leading-loose font-body font-normal text-base md:text-lg"
                style={{ textShadow: "0 2px 8px rgba(0,0,0,0.6)" }}
              >
                Passionate software developer specializing in full-stack web development. Experienced in building scalable applications with a strong focus on user experience and creative problem-solving.
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center gap-6 justify-start w-full sm:w-auto mt-2">
              {/* Primary Button: Gold-white gradient, soft glow, slight lift */}
              <a 
                href="#projects" 
                className="w-full sm:w-auto px-10 py-4 bg-gradient-to-br from-amber-50 via-white to-amber-200 text-amber-950 rounded-xl hover:-translate-y-1 hover:scale-[1.02] transition-all duration-500 ease-out font-body font-bold tracking-wider text-sm text-center shadow-[0_4px_24px_rgba(255,215,0,0.25)] hover:shadow-[0_8px_32px_rgba(255,215,0,0.5)] border border-white/50"
              >
                Begin the Journey
              </a>
              
              {/* Secondary Button: Frosted glassmorphism, subtle blue tint, lift */}
              <a 
                href="/resume.pdf" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="w-full sm:w-auto px-10 py-4 bg-sky-300/10 backdrop-blur-xl border border-white/20 border-t-white/40 text-white rounded-xl hover:bg-sky-300/20 hover:border-white/40 hover:-translate-y-1 hover:scale-[1.02] transition-all duration-500 ease-out font-body font-bold tracking-wider text-sm text-center shadow-[0_8px_32px_rgba(0,0,0,0.25),inset_0_1px_0_rgba(255,255,255,0.1)] hover:shadow-[0_8px_32px_rgba(125,211,252,0.15),inset_0_1px_0_rgba(255,255,255,0.2)]"
              >
                View Resume
              </a>
            </div>
          </div>

        </div>



        {/* Layer 5: Foreground Meadow and Grass (Scroll-linked Scaling) */}
        <motion.div 
          className="absolute inset-x-0 bottom-0 z-50 pointer-events-none origin-bottom"
          style={{ scale: grassScale }}
        >
          <GrassLayer opacity={1} />
        </motion.div>

      {/* Scroll Indicator */}
      <style>{`
        @keyframes float-indicator {
          0%, 100% { transform: translate(-50%, 0); }
          50% { transform: translate(-50%, 10px); }
        }
        .animate-float-indicator {
          animation: float-indicator 3s ease-in-out infinite;
        }
      `}</style>
      <div className="absolute bottom-10 left-1/2 z-[60] flex flex-col items-center animate-float-indicator opacity-50 pointer-events-none drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]">
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="6 9 12 15 18 9"></polyline>
        </svg>
      </div>

      </WorldBackground>
    </section>
  );
}
