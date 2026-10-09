import React, { useState } from "react";
import { motion } from "motion/react";
import { Code2, Server, Database, Wrench, Layout, CheckCircle2 } from "lucide-react";

export default function SkillsSection() {
  const SKILL_CATEGORIES = [
    {
      id: "frontend",
      title: "Frontend Engineering",
      icon: Code2,
      skills: [
        { name: "React.js / React 19", level: "95%" },
        { name: "Next.js (App Router)", level: "90%" },
        { name: "JavaScript (ES6+) / TypeScript", level: "92%" },
        { name: "Tailwind CSS v3 / v4", level: "98%" },
        { name: "HTML5 / CSS3 / Sass", level: "95%" },
        { name: "Framer Motion & GSAP", level: "88%" },
        { name: "Three.js / Canvas 3D", level: "82%" },
        { name: "Vite / Webpack", level: "90%" },
      ]
    },
    {
      id: "backend",
      title: "Backend Development",
      icon: Server,
      skills: [
        { name: "Node.js & Express.js", level: "90%" },
        { name: "Python / FastAPI", level: "85%" },
        { name: "RESTful API Architecture", level: "95%" },
        { name: "GraphQL & WebSockets", level: "84%" },
        { name: "JWT & OAuth 2.0 Auth", level: "90%" },
        { name: "Microservices Architecture", level: "82%" },
      ]
    },
    {
      id: "database_cloud",
      title: "Databases & Cloud",
      icon: Database,
      skills: [
        { name: "PostgreSQL & SQL", level: "88%" },
        { name: "MongoDB & Mongoose", level: "90%" },
        { name: "Redis Caching", level: "82%" },
        { name: "AWS (S3, EC2, Lambda)", level: "80%" },
        { name: "Vercel & Netlify", level: "95%" },
        { name: "Docker Containers", level: "78%" },
      ]
    },
    {
      id: "tools_design",
      title: "Tools & Design Systems",
      icon: Wrench,
      skills: [
        { name: "Git & GitHub Workflows", level: "95%" },
        { name: "CI/CD Deployment Pipelines", level: "85%" },
        { name: "Figma to Code Translation", level: "95%" },
        { name: "Postman & API Testing", level: "92%" },
        { name: "Responsive & Accessible UI (a11y)", level: "94%" },
        { name: "Performance Optimization", level: "90%" },
      ]
    }
  ];

  const [activeTab, setActiveTab] = useState("frontend");

  const currentCategory = SKILL_CATEGORIES.find(c => c.id === activeTab) || SKILL_CATEGORIES[0];

  return (
    <section id="skills" className="relative bg-[#09090b] text-white py-20 sm:py-28 border-t border-white/10">
      
      {/* Decorative Radial Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_40%,rgba(229,135,31,0.08),transparent_45%)] pointer-events-none" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/15 px-4 py-1.5 mb-4 shadow-sm"
          >
            <span className="text-xs font-semibold tracking-wider text-[#ff9d31] uppercase">
              Technical Arsenal
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-5xl font-bold tracking-tight text-white leading-tight"
          >
            Skills & <span className="brand-gradient-text">Technologies</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mt-4 text-sm sm:text-base text-zinc-400 font-normal leading-relaxed"
          >
            A comprehensive overview of programming languages, frameworks, databases, and development tools I use to craft digital products.
          </motion.p>
        </div>

        {/* Tab Navigation */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-12">
          {SKILL_CATEGORIES.map((cat) => {
            const Icon = cat.icon;
            const isActive = activeTab === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveTab(cat.id)}
                className={`flex items-center gap-2 px-5 py-3 rounded-2xl text-xs sm:text-sm font-semibold transition-all duration-300 cursor-pointer ${
                  isActive
                    ? "bg-[#ff9d31] text-black shadow-xl scale-105"
                    : "bg-white/5 text-zinc-300 border border-white/10 hover:bg-white/10 hover:text-white"
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{cat.title}</span>
              </button>
            );
          })}
        </div>

        {/* Skill Category Content Panel */}
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="rounded-3xl bg-white/5 border border-white/10 p-7 sm:p-10 backdrop-blur-xl shadow-2xl max-w-5xl mx-auto"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {currentCategory.skills.map((skill, idx) => (
              <div
                key={skill.name}
                className="p-4 rounded-2xl bg-white/5 border border-white/10 hover:border-white/20 transition-all flex flex-col justify-between group"
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#ff9d31]" />
                    <span className="text-sm font-bold text-white group-hover:text-[#ff9d31] transition-colors">
                      {skill.name}
                    </span>
                  </div>
                  <span className="text-xs font-semibold text-zinc-400">
                    {skill.level}
                  </span>
                </div>

                {/* Progress Bar */}
                <div className="w-full bg-white/10 h-2 rounded-full overflow-hidden mt-1">
                  <div
                    className="bg-gradient-to-r from-[#E5871F] via-[#F27A45] to-[#B8441A] h-full rounded-full transition-all duration-700 ease-out"
                    style={{ width: skill.level }}
                  />
                </div>
              </div>
            ))}
          </div>
        </motion.div>

      </div>
    </section>
  );
}
