"use client";

import { motion } from "framer-motion";
import { HoverEffect } from "../ui/hover-effect";

const secondaryProjects = [
  {
    title: "Personal Notes Management Web Application",
    description: "A PHP and MySQL based web application that enables users to securely create, manage, update, and delete personal notes with image attachments.\n\nFeatures: User Registration, Authentication, Password Hashing, Session Management, CRUD Operations, Image Upload Support.\n\nTech: PHP, MySQL, HTML, CSS, JavaScript.",
    link: "https://github.com/bensebastian21",
  },
  {
    title: "Smart Cabin Automation System",
    description: "An IoT-based smart cabin automation solution developed to automate and monitor cabin operations through sensor-driven controls and intelligent device management.\n\nFeatures: Automated Cabin Controls, Sensor Integration, Device Monitoring, Energy Management, Smart Automation Workflows.\n\nTech: IoT, Embedded Systems, Sensors, Microcontrollers.",
    link: "https://github.com/bensebastian21",
  },
];

export function ProjectsSection() {
  return (
    <section id="projects" className="py-24 relative bg-[#e0f2fe] w-full border-t-8 border-white border-dashed">
      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-blue-900 font-heading">Other Projects</h2>
          <p className="text-slate-600 font-body text-lg font-medium">Additional applications and tools I&apos;ve built.</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <HoverEffect items={secondaryProjects} />
        </motion.div>
      </div>
    </section>
  );
}
