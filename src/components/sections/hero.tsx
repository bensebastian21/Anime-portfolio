"use client";

import { AuroraBackground } from "../ui/aurora-background";
import { motion } from "framer-motion";
import { GithubIcon, LinkedinIcon } from "../ui/icons";

export function HeroSection() {
  return (
    <section id="home" className="relative min-h-screen w-full flex flex-col justify-center">
      <AuroraBackground>
        <div className="max-w-6xl mx-auto px-4 w-full flex flex-col-reverse md:flex-row items-center justify-between gap-12 pt-20">
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex-1 text-center md:text-left"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/80 border-4 border-white shadow-sm mb-6 storybook-card">
              <span className="text-sm text-blue-600 font-bold">Open to Software Engineer & Web Dev opportunities!</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-slate-800 tracking-tight mb-6 font-heading drop-shadow-md">
              Ben <br className="hidden md:block"/> Sebastian
            </h1>
            
            <p className="text-xl md:text-2xl text-blue-600 font-bold mb-4 font-heading">
              MCA Graduate & MERN Stack Developer
            </p>
            
            <p className="text-slate-700 max-w-xl mx-auto md:mx-0 mb-8 leading-relaxed font-body font-medium bg-white/60 p-4 rounded-2xl border-2 border-white backdrop-blur-sm">
              Passionate software developer specializing in full-stack web development. Experienced in building scalable applications with a strong focus on user experience and creative problem-solving.
            </p>

            <div className="flex flex-col sm:flex-row items-center gap-4 justify-center md:justify-start mb-8">
              <a href="#projects" className="w-full sm:w-auto px-8 py-3 bg-amber-400 text-amber-950 border-4 border-white rounded-full font-bold hover:bg-amber-300 hover:-translate-y-1 transition-all text-center shadow-lg">
                View Projects
              </a>
              <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto px-8 py-3 bg-white text-blue-600 border-4 border-white rounded-full font-bold hover:bg-blue-50 hover:-translate-y-1 transition-all text-center shadow-lg">
                View Resume
              </a>
            </div>

            <div className="flex items-center gap-6 justify-center md:justify-start">
              <a href="https://github.com/bensebastian21" target="_blank" rel="noopener noreferrer" className="text-slate-600 hover:text-blue-500 hover:-translate-y-1 transition-all bg-white p-3 rounded-full shadow-md">
                <GithubIcon className="w-6 h-6" />
              </a>
              <a href="https://www.linkedin.com/in/bensebastian21" target="_blank" rel="noopener noreferrer" className="text-slate-600 hover:text-blue-500 hover:-translate-y-1 transition-all bg-white p-3 rounded-full shadow-md">
                <LinkedinIcon className="w-6 h-6" />
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: "spring", stiffness: 200, damping: 15, delay: 0.2 }}
            className="w-48 h-48 md:w-80 md:h-80 relative group animate-float"
          >
            <div className="absolute inset-0 rounded-full bg-white blur-xl opacity-60" />
            <img 
              src="/profile.jpg" 
              alt="Ben Sebastian" 
              className="w-full h-full object-cover rounded-full relative z-10 border-8 border-white shadow-xl transition-transform duration-300 group-hover:scale-105"
              onError={(e) => {
                e.currentTarget.src = "https://github.com/bensebastian21.png";
              }}
            />
          </motion.div>
        </div>

        {/* Featured Technologies Strip */}
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: "spring", delay: 1 }}
          className="absolute bottom-4 left-4 right-4 bg-white/80 backdrop-blur-md rounded-full border-4 border-white shadow-lg py-3 overflow-hidden"
        >
          <div className="max-w-6xl mx-auto px-4 flex items-center justify-center text-sm md:text-base text-blue-600 font-bold tracking-wide animate-pulse">
             React.js &nbsp;&bull;&nbsp; Node.js &nbsp;&bull;&nbsp; Express.js &nbsp;&bull;&nbsp; MongoDB &nbsp;&bull;&nbsp; JavaScript &nbsp;&bull;&nbsp; Python &nbsp;&bull;&nbsp; PHP &nbsp;&bull;&nbsp; SQL &nbsp;&bull;&nbsp; AI Integration
          </div>
        </motion.div>
      </AuroraBackground>
    </section>
  );
}
