import React from "react";
import { motion } from "motion/react";
import { Code2, Cpu, Globe, Layers, ShieldCheck, Zap, UserCheck, Award } from "lucide-react";

export default function AboutSection() {
  const PILLARS = [
    {
      icon: Code2,
      title: "Full-Stack Mastery",
      description: "Building scalable web platforms using React, Next.js, Node.js, and modern TypeScript ecosystems.",
    },
    {
      icon: Layers,
      title: "UI/UX Craftsmanship",
      description: "Designing fluid, responsive interfaces with precise micro-interactions and modern design systems.",
    },
    {
      icon: Cpu,
      title: "Backend & System Architecture",
      description: "Architecting high-throughput REST APIs, database schemas, and cloud microservices.",
    },
    {
      icon: ShieldCheck,
      title: "Clean Code & Best Practices",
      description: "Ensuring 100% code ownership, performance optimization, SEO standards, and accessibility.",
    },
  ];

  return (
    <section id="about" className="relative bg-[#09090b] text-white py-20 sm:py-28 border-t border-white/10">
      
      {/* Background Decorative Radial Glows */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(229,135,31,0.08),transparent_50%)] pointer-events-none" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/15 px-4 py-1.5 mb-4 shadow-sm"
          >
            <span className="text-xs font-semibold tracking-wider text-[#ff9d31] uppercase">
              About Me
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-5xl font-bold tracking-tight text-white leading-tight"
          >
            Architecting Scalable Web Applications & <span className="brand-gradient-text">Digital Experiences</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mt-4 text-sm sm:text-base text-zinc-400 font-normal leading-relaxed"
          >
            I am Prince Kumar Patel, a full-stack developer and digital solutions expert dedicated to transforming complex business requirements into sleek, resilient web platforms.
          </motion.p>
        </div>

        {/* Bio & Approach Cards */}
        <div className="mt-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Main Story Card */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-6 flex flex-col justify-between rounded-3xl bg-white/5 border border-white/10 p-7 sm:p-9 backdrop-blur-xl relative overflow-hidden group hover:border-white/20 transition-all shadow-2xl"
          >
            <div className="absolute -right-12 -bottom-12 w-48 h-48 bg-gradient-to-br from-[#E5871F]/20 to-[#B8441A]/20 rounded-full blur-3xl group-hover:scale-125 transition-transform duration-500" />
            
            <div>
              <div className="flex items-center gap-3 mb-5">
                <div className="h-10 w-10 rounded-2xl bg-[#ff9d31]/20 border border-[#ff9d31]/30 flex items-center justify-center text-[#ff9d31]">
                  <UserCheck className="w-5 h-5" />
                </div>
                <h3 className="text-xl font-bold text-white tracking-tight">
                  Career Overview & Philosophy
                </h3>
              </div>

              <p className="text-sm sm:text-base text-zinc-300 leading-relaxed space-y-4">
                With extensive experience spanning front-end craftsmanship and back-end infrastructure, I specialize in building web applications that deliver top-tier user experiences alongside ironclad reliability.
              </p>

              <p className="mt-4 text-sm sm:text-base text-zinc-400 leading-relaxed">
                Whether launching new SaaS products, optimizing enterprise workflows, or engineering responsive frontend design systems, my focus remains on speed, maintainability, and clean architecture.
              </p>
            </div>

            {/* Quick Highlights */}
            <div className="mt-8 pt-6 border-t border-white/10 grid grid-cols-2 gap-4">
              <div>
                <span className="block text-2xl font-extrabold text-[#ff9d31]">100%</span>
                <span className="text-xs text-zinc-400 font-medium">Responsive & Accessible</span>
              </div>
              <div>
                <span className="block text-2xl font-extrabold text-[#ff9d31]">Zero</span>
                <span className="text-xs text-zinc-400 font-medium">Framework Bloat</span>
              </div>
            </div>
          </motion.div>

          {/* Core Pillars Grid */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {PILLARS.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <motion.div
                  key={pillar.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 * idx, duration: 0.6 }}
                  className="rounded-2xl bg-white/5 border border-white/10 p-5 backdrop-blur-md hover:bg-white/10 hover:border-white/20 transition-all duration-300 flex flex-col justify-between group"
                >
                  <div>
                    <div className="h-9 w-9 rounded-xl bg-white/10 flex items-center justify-center text-[#ff9d31] group-hover:scale-110 group-hover:bg-[#ff9d31]/20 transition-all">
                      <Icon className="w-4.5 h-4.5" />
                    </div>
                    <h4 className="mt-4 text-base font-bold text-white tracking-tight">
                      {pillar.title}
                    </h4>
                    <p className="mt-2 text-xs text-zinc-400 leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
}
