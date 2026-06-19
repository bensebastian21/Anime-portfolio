"use client";

import { motion } from "framer-motion";

const skillCategories = [
  {
    title: "Frontend Development",
    skills: ["React.js", "Tailwind CSS", "HTML5", "CSS3", "JavaScript"],
  },
  {
    title: "Backend Development",
    skills: ["Node.js", "Express.js", "PHP", "REST APIs", "JWT Authentication"],
  },
  {
    title: "Database Technologies",
    skills: ["MongoDB", "MySQL"],
  },
  {
    title: "Programming Languages",
    skills: ["Java", "JavaScript", "Python", "PHP", "C++", "SQL"],
  },
  {
    title: "AI & Emerging Technologies",
    skills: ["Generative AI", "Prompt Engineering", "RAG", "Gemini API", "Groq API", "Hugging Face"],
  },
  {
    title: "Tools & Platforms",
    skills: ["Git", "GitHub", "Postman", "Vercel", "Render", "Cloudinary", "XAMPP", "VS Code"],
  },
];

export function SkillsSection() {
  return (
    <section id="skills" className="py-32 relative bg-[#fef08a] w-full border-t-8 border-white border-dashed">
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 mix-blend-overlay"></div>
      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-amber-900 font-heading">
            Technical Proficiency
          </h2>
          <p className="text-amber-800 font-body font-medium text-lg max-w-2xl leading-relaxed bg-white/50 p-4 rounded-xl border-2 border-white inline-block">
            A comprehensive overview of my core technologies and tools, focusing on full-stack development and modern AI integration.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
          {skillCategories.map((category, idx) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ type: "spring", stiffness: 100, damping: 15, delay: idx * 0.1 }}
              className="storybook-card p-6"
            >
              <h3 className="text-xl font-bold text-blue-900 mb-6 border-b-2 border-slate-100 pb-4 font-heading">
                {category.title}
              </h3>
              <ul className="space-y-3 font-body font-medium">
                {category.skills.map((skill) => (
                  <li key={skill} className="text-slate-700 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-blue-400" />
                    {skill}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
