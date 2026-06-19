"use client";

import { motion } from "framer-motion";
import { Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "../ui/icons";

export function ContactSection() {
  return (
    <section id="contact" className="py-32 relative bg-[#4ade80] w-full border-t-8 border-white border-dashed">
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 mix-blend-overlay"></div>
      <div className="max-w-3xl mx-auto px-4 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="storybook-card p-12 bg-white/90"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border-4 border-white shadow-sm mb-8">
             <span className="w-3 h-3 rounded-full bg-amber-400 animate-pulse border-2 border-white shadow-sm" />
             <span className="text-sm font-bold text-blue-900">Available for new adventures</span>
          </div>

          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-blue-900 tracking-tight font-heading">
            Let&apos;s build something <br className="hidden md:block" />
            meaningful together.
          </h2>
          
          <div className="text-lg text-slate-600 mb-12 max-w-2xl mx-auto space-y-4 font-body font-medium">
            <p>I&apos;m actively seeking Software Engineering, Full Stack Development, and Web Dev opportunities.</p>
            <p>Let&apos;s connect and discuss how I can contribute to your team&apos;s story.</p>
          </div>

          <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
             <a 
               href="mailto:contact@bensebastian.com" 
               className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-3 bg-amber-400 text-amber-950 border-4 border-white rounded-full font-bold hover:bg-amber-300 hover:-translate-y-1 transition-all shadow-md text-lg"
             >
               <Mail className="w-5 h-5" /> Get In Touch
             </a>
             
             <div className="flex items-center gap-4 w-full sm:w-auto justify-center">
                <a
                  href="https://www.linkedin.com/in/bensebastian21"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-4 rounded-full bg-white border-4 border-white hover:border-blue-400 hover:bg-blue-50 transition-all text-blue-600 hover:-translate-y-1 shadow-md"
                  aria-label="LinkedIn Profile"
                >
                  <LinkedinIcon className="w-6 h-6" />
                </a>
                <a
                  href="https://github.com/bensebastian21"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-4 rounded-full bg-white border-4 border-white hover:border-blue-400 hover:bg-blue-50 transition-all text-blue-600 hover:-translate-y-1 shadow-md"
                  aria-label="GitHub Profile"
                >
                  <GithubIcon className="w-6 h-6" />
                </a>
             </div>
          </div>
        </motion.div>
        
        <div className="mt-32 text-white font-bold font-body text-sm flex flex-col items-center gap-2 drop-shadow-md">
          <p>© {new Date().getFullYear()} Ben Sebastian. Built with Next.js & Tailwind.</p>
        </div>
      </div>
    </section>
  );
}
