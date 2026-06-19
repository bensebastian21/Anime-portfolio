"use client";

import { motion } from "framer-motion";
import { ExternalLink, CheckCircle2 } from "lucide-react";
import { GithubIcon } from "../ui/icons";

const features = [
  "Student Dashboard",
  "Host Dashboard",
  "Admin Dashboard",
  "Event Registration",
  "Certificate Generation",
  "Attendance Tracking",
  "Analytics Dashboard",
  "Real-Time Notifications",
  "AI-Powered Event Promotion",
  "Role-Based Authentication",
];

const techStack = [
  "React.js",
  "Node.js",
  "Express.js",
  "MongoDB",
  "JWT Authentication",
  "Cloudinary",
  "Gemini AI",
  "REST APIs",
];

export function EveniteSection() {
  return (
    <section id="evenite" className="py-32 relative bg-[#bae6fd] w-full min-h-screen border-t-8 border-white border-dashed">
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5 mix-blend-overlay"></div>
      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-16"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="h-2 w-12 bg-amber-400 rounded-full" />
            <span className="text-blue-800 font-bold tracking-wider text-sm uppercase">Featured Showcase</span>
          </div>
          <h2 className="text-4xl md:text-6xl font-bold mb-6 text-blue-900 font-heading drop-shadow-sm">
            Evenite – AI-Powered Event Platform
          </h2>
          <p className="text-xl md:text-2xl text-slate-700 max-w-3xl leading-relaxed font-body font-medium bg-white/60 p-4 rounded-xl border-2 border-white">
            A comprehensive full-stack MERN platform designed to streamline academic event management. Discover events, register, and interact with AI-powered event promotion tools.
          </p>
        </motion.div>

        {/* Hero Product Shot Mockup */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ type: "spring", stiffness: 100, damping: 20, delay: 0.2 }}
          className="relative w-full rounded-2xl md:rounded-[2.5rem] border-8 border-white bg-white overflow-hidden shadow-xl mb-24 aspect-[16/9] flex items-center justify-center group storybook-card"
        >
          <div className="absolute inset-0 bg-blue-50/50" />
          
          <div className="relative z-10 text-center space-y-4 p-8">
            <div className="w-20 h-20 mx-auto rounded-full bg-blue-100 border-4 border-blue-200 flex items-center justify-center mb-6 shadow-sm">
               <span className="text-blue-500 font-bold text-xs uppercase">App UI</span>
            </div>
            <h3 className="text-2xl text-blue-800 font-bold font-heading">Dashboard Interface</h3>
            <p className="text-slate-600 max-w-md mx-auto font-body">Replace with actual high-resolution screenshots of the Student, Host, and Admin dashboards.</p>
          </div>
          
          <div className="absolute top-0 left-0 right-0 h-12 bg-blue-100 border-b-4 border-white flex items-center px-6 gap-2">
            <div className="w-4 h-4 rounded-full bg-red-400 border-2 border-white shadow-sm" />
            <div className="w-4 h-4 rounded-full bg-yellow-400 border-2 border-white shadow-sm" />
            <div className="w-4 h-4 rounded-full bg-green-400 border-2 border-white shadow-sm" />
          </div>
        </motion.div>

        {/* Metrics & Details Grid */}
        <div className="grid md:grid-cols-2 gap-16 lg:gap-24 mb-24">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="storybook-card p-8"
          >
            <h3 className="text-3xl font-bold text-blue-900 mb-6 font-heading">Why Evenite?</h3>
            <p className="text-lg text-slate-600 leading-relaxed mb-8 font-body font-medium">
              Evenite was developed to centralize academic event discovery, registration, attendance tracking, certificate generation, and event promotion into a single platform for students, hosts, and administrators.
            </p>
            
            <div className="flex flex-wrap gap-4 mt-8">
              <a href="https://evenite1.onrender.com/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-6 py-3 bg-amber-400 text-amber-950 border-4 border-white rounded-full font-bold hover:bg-amber-300 hover:-translate-y-1 transition-all shadow-md">
                <ExternalLink className="w-5 h-5" /> Live Demo
              </a>
              <a href="https://github.com/bensebastian21/evenite" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-6 py-3 bg-white text-blue-600 border-4 border-white rounded-full font-bold hover:bg-blue-50 hover:-translate-y-1 transition-all shadow-md">
                <GithubIcon className="w-5 h-5" /> View Repository
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="space-y-12 storybook-card p-8"
          >
            <div>
              <h4 className="text-sm uppercase tracking-wider text-blue-500 font-bold mb-6 font-heading border-b-2 border-slate-100 pb-2">Key Features</h4>
              <ul className="space-y-4">
                {features.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-slate-700 font-body font-medium">
                    <CheckCircle2 className="w-6 h-6 text-green-500 shrink-0 bg-white rounded-full" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
            
            <div>
              <h4 className="text-sm uppercase tracking-wider text-blue-500 font-bold mb-6 font-heading border-b-2 border-slate-100 pb-2">Technology Stack</h4>
              <div className="flex flex-wrap gap-2">
                {techStack.map((tech) => (
                  <span key={tech} className="px-4 py-2 bg-blue-100 border-2 border-white rounded-full text-sm text-blue-800 font-bold shadow-sm">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
