import React, { useState } from "react";
import { motion } from "motion/react";
import { ExternalLink, Code2, ArrowUpRight, Sparkles, Layers } from "lucide-react";

const GithubIcon = (props) => (
  <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" {...props}>
    <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
  </svg>
);

const PROJECTS = [
  {
    id: "celestiqbeauty",
    title: "Celestiq Beauty",
    category: "E-Commerce & Retail",
    description: "High-performance headless e-commerce store built for smooth product catalog browsing, dynamic cart management, and multi-currency checkout.",
    image: "/project/celestiqbeauty.webp",
    logo: "/project/celestiqbeauty_logo.webp",
    techStack: ["React", "Vite", "Tailwind CSS", "Node.js", "Stripe"],
    demoUrl: "#",
    githubUrl: "https://github.com/IMPRINCE09",
    features: ["Sub-second page transitions", "Custom cart drawer", "Stripe payment integration", "Mobile responsive UI"]
  },
  {
    id: "induspromptlegal",
    title: "IndusPrompt Legal",
    category: "AI & Legal Tech Suite",
    description: "AI-powered legal document generation, contract analysis, and intelligent vector search platform engineered for law firms.",
    image: "/project/induspromptlegal.webp",
    logo: "/project/induspromptlegal_logo.webp",
    techStack: ["React", "TypeScript", "Python", "FastAPI", "Vector DB"],
    demoUrl: "#",
    githubUrl: "https://github.com/IMPRINCE09",
    features: ["RAG vector database search", "Automated contract summaries", "Role-based document permissions"]
  },
  {
    id: "onedash",
    title: "OneDash Analytics",
    category: "Enterprise SaaS & Telemetry",
    description: "Real-time executive telemetry dashboard for monitoring SaaS subscription metrics, user funnel progression, and server vitals.",
    image: "/project/onedash.webp",
    logo: "/project/onedash_logo.webp",
    techStack: ["Next.js", "Chart.js", "Tailwind CSS", "WebSockets", "Node.js"],
    demoUrl: "#",
    githubUrl: "https://github.com/IMPRINCE09",
    features: ["Live WebSocket streaming", "Custom metric widgets", "Dark mode UI system"]
  },
  {
    id: "pacexsports",
    title: "Pacex Sports",
    category: "Sports Tech Platform",
    description: "Comprehensive tournament management and sports operations platform featuring live scores, player profiles, and registration portals.",
    image: "/project/pacexsports.webp",
    logo: "/project/pacexsports_logo.webp",
    techStack: ["React", "Node.js", "Express", "MongoDB", "Tailwind CSS"],
    demoUrl: "#",
    githubUrl: "https://github.com/IMPRINCE09",
    features: ["Live match leaderboard", "Player stats analytics", "Automated fixture generation"]
  }
];

export default function ProjectsSection() {
  const [activeCategory, setActiveCategory] = useState("All");

  const categories = ["All", "E-Commerce & Retail", "AI & Legal Tech Suite", "Enterprise SaaS & Telemetry", "Sports Tech Platform"];

  const filteredProjects = activeCategory === "All" 
    ? PROJECTS 
    : PROJECTS.filter(p => p.category === activeCategory);

  return (
    <section id="projects" className="relative bg-[#09090b] text-white py-20 sm:py-28 border-t border-white/10">
      
      {/* Background Decorative Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(242,122,69,0.08),transparent_45%)] pointer-events-none" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/15 px-4 py-1.5 mb-4 shadow-sm"
          >
            <span className="text-xs font-semibold tracking-wider text-[#ff9d31] uppercase">
              Selected Works
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-5xl font-bold tracking-tight text-white leading-tight"
          >
            Featured <span className="brand-gradient-text">Projects</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mt-4 text-sm sm:text-base text-zinc-400 font-normal leading-relaxed"
          >
            Explore a curated selection of full-stack web applications, AI tools, and enterprise digital solutions I have designed and engineered.
          </motion.p>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-full text-xs font-semibold transition-all duration-200 cursor-pointer ${
                activeCategory === cat
                  ? "bg-[#ff9d31] text-black shadow-lg scale-105"
                  : "bg-white/5 text-zinc-400 border border-white/10 hover:bg-white/10 hover:text-white"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredProjects.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.15 * idx, duration: 0.6 }}
              className="group rounded-3xl bg-white/5 border border-white/10 overflow-hidden backdrop-blur-xl hover:border-white/25 transition-all duration-300 flex flex-col justify-between shadow-2xl hover:-translate-y-1.5"
            >
              {/* Image Preview Window */}
              <div className="relative h-60 sm:h-72 w-full overflow-hidden bg-black/40">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700 ease-out opacity-90 group-hover:opacity-100"
                  onError={(e) => {
                    e.target.style.display = 'none';
                  }}
                />
                
                {/* Category Badge overlay */}
                <div className="absolute top-4 left-4 z-10">
                  <span className="text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-black/80 backdrop-blur-md text-[#ff9d31] border border-white/15">
                    {project.category}
                  </span>
                </div>

                {/* Hover overlay with links */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#09090b] via-[#09090b]/40 to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />
              </div>

              {/* Project Body */}
              <div className="p-6 sm:p-8 flex flex-col justify-between flex-1">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-2xl font-bold text-white tracking-tight group-hover:text-[#ff9d31] transition-colors">
                      {project.title}
                    </h3>
                  </div>

                  <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed mt-2">
                    {project.description}
                  </p>

                  {/* Features List */}
                  <div className="mt-4 space-y-1">
                    {project.features.map((feat, i) => (
                      <span key={i} className="block text-[11px] text-zinc-400">
                        • {feat}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Footer: Tech Stack & Action Links */}
                <div className="mt-6 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <div className="flex flex-wrap gap-1.5">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="text-[10px] font-semibold text-zinc-300 bg-white/10 px-2 py-0.5 rounded-md border border-white/10"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-3 shrink-0">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-colors"
                      title="View Source Code"
                    >
                      <GithubIcon className="w-4 h-4" />
                    </a>

                    <a
                      href={project.demoUrl}
                      onClick={(e) => {
                        if (project.demoUrl === "#") {
                          e.preventDefault();
                          alert(`Demo link for ${project.title} is available upon request.`);
                        }
                      }}
                      className="btn-skew-fill btn-skew-fill-white group text-[11px] font-semibold uppercase tracking-wider py-2 px-4"
                    >
                      <span>Live Demo</span>
                      <ArrowUpRight className="btn-arrow w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>

              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
