"use client";

import { motion } from "framer-motion";

export function AboutSection() {
  return (
    <section id="about" className="py-32 relative bg-[#4ade80] w-full overflow-hidden">
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 mix-blend-overlay"></div>
      <div className="max-w-4xl mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-6xl font-bold mb-4 text-white font-heading drop-shadow-md">
            About <span className="text-amber-300">Me</span>
          </h2>
          <div className="h-2 w-24 bg-amber-300 mx-auto rounded-full shadow-sm" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ type: "spring", stiffness: 100, damping: 20, delay: 0.2 }}
          className="storybook-card p-8 md:p-12 text-lg text-slate-700 leading-relaxed space-y-6 font-body font-medium"
        >
          <p>
            I am an MCA graduate with a strong interest in software engineering, full-stack development, artificial intelligence, and emerging technologies. I enjoy designing and developing web applications that solve real-world problems and improve user experiences.
          </p>
          <p>
            My experience includes building MERN stack applications, PHP-based web systems, database-driven platforms, and AI-integrated solutions. I am continuously learning new technologies and actively seeking opportunities to contribute to innovative software projects while growing as a developer.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
