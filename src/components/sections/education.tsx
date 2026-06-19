"use client";

import { motion } from "framer-motion";
import { GraduationCap, Award, ChevronDown } from "lucide-react";
import { useState } from "react";

const majorCertifications = [
  "NPTEL Cloud Computing",
  "NPTEL Blockchain and its Applications",
  "NPTEL Introduction to Internet of Things",
  "MongoDB Developer",
  "Database and SQL",
  "Generative AI & Transformers",
  "Introduction to Artificial Intelligence",
  "Natural Language Processing"
];

const minorCertifications = [
  "React Workshop",
  "Azure Fundamentals",
  "Cyber Security Workshop",
  "Microservices Workshop",
  "PHP Programming",
  "jQuery"
];

export function EducationSection() {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <section id="education" className="py-32 relative bg-[#4ade80] w-full border-t-8 border-white border-dashed">
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 mix-blend-overlay"></div>
      <div className="max-w-5xl mx-auto px-4 relative z-10 grid md:grid-cols-2 gap-16">
        
        {/* Education Column */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="storybook-card p-8"
        >
          <div className="flex items-center gap-3 mb-8">
            <div className="p-3 bg-blue-100 rounded-full border-2 border-white">
               <GraduationCap className="w-8 h-8 text-blue-600" />
            </div>
            <h2 className="text-4xl font-bold text-blue-900 font-heading">Education</h2>
          </div>

          <div className="relative pl-6 border-l-4 border-white/50 space-y-12">
            <div className="relative">
              <div className="absolute -left-[31px] top-1 w-5 h-5 rounded-full bg-blue-400 border-4 border-white shadow-sm" />
              <h3 className="text-2xl font-bold text-slate-800 font-heading">Master of Computer Applications</h3>
              <p className="text-blue-600 font-bold mt-1 mb-4 text-sm bg-white/50 inline-block px-3 py-1 rounded-full border-2 border-white">Amal Jyothi College of Engineering | 2023 - 2025</p>
              <p className="text-slate-600 font-body font-medium leading-relaxed">
                Focused on advanced software engineering, database management systems, algorithms, and modern web architectures.
              </p>
            </div>
            
            <div className="relative">
              <div className="absolute -left-[31px] top-1 w-5 h-5 rounded-full bg-slate-300 border-4 border-white shadow-sm" />
              <h3 className="text-2xl font-bold text-slate-800 font-heading">Bachelor&apos;s Degree</h3>
              <p className="text-blue-600 font-bold mt-1 mb-4 text-sm bg-white/50 inline-block px-3 py-1 rounded-full border-2 border-white">Prior to 2021</p>
              <p className="text-slate-600 font-body font-medium leading-relaxed">
                Foundational computer science principles, mathematics, and programming logic.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Certifications Column */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="storybook-card p-8"
        >
          <div className="flex items-center gap-3 mb-8">
             <div className="p-3 bg-amber-100 rounded-full border-2 border-white">
                <Award className="w-8 h-8 text-amber-500" />
             </div>
            <h2 className="text-4xl font-bold text-blue-900 font-heading">Certifications</h2>
          </div>

          <div className="space-y-4">
            {majorCertifications.map((cert) => (
              <div key={cert} className="p-4 rounded-xl border-4 border-white bg-white/50 flex items-start gap-3 hover:-translate-y-1 transition-transform shadow-sm">
                <Award className="w-6 h-6 text-amber-500 shrink-0 mt-0.5" />
                <span className="text-slate-800 font-bold font-body">{cert}</span>
              </div>
            ))}

            <div className="pt-4 border-t-2 border-slate-100 mt-6">
              <button 
                onClick={() => setIsExpanded(!isExpanded)}
                className="flex items-center gap-2 text-sm text-blue-600 font-bold hover:text-blue-800 transition-colors w-full justify-center bg-white border-2 border-white shadow-sm rounded-full py-2 hover:bg-blue-50"
              >
                {isExpanded ? "Show Less" : "Show Minor Certifications & Workshops"}
                <ChevronDown className={`w-4 h-4 transition-transform ${isExpanded ? "rotate-180" : ""}`} />
              </button>
              
              {isExpanded && (
                <motion.div 
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  className="mt-4 space-y-3 pl-2"
                >
                  {minorCertifications.map(minor => (
                    <div key={minor} className="text-sm font-bold text-slate-600 flex items-center gap-2 font-body">
                       <span className="w-2 h-2 rounded-full bg-slate-300" />
                       {minor}
                    </div>
                  ))}
                </motion.div>
              )}
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
