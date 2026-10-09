import React from "react";
import { motion } from "motion/react";
import { Briefcase, Calendar, CheckCircle2, Building2, ChevronRight } from "lucide-react";

export default function ExperienceSection() {
  const EXPERIENCES = [
    {
      role: "Senior Full-Stack Developer & Tech Lead",
      company: "Digital Solutions & Tech Enterprise",
      period: "2023 - Present",
      location: "India / Remote",
      highlights: [
        "Architected scalable web applications, microservices, and interactive client dashboards using React, Next.js, and Node.js.",
        "Improved page speed index by 45% through aggressive asset compression, SSR/SSG caching, and code splitting.",
        "Mentored junior engineers and instituted clean code standards, automated testing, and CI/CD deployment pipelines."
      ],
      skills: ["React", "Next.js", "Node.js", "TypeScript", "Tailwind CSS", "REST APIs", "AWS"]
    },
    {
      role: "Full-Stack Software Engineer",
      company: "Innovation Systems Studio",
      period: "2021 - 2023",
      location: "Full-Time",
      highlights: [
        "Engineered custom e-commerce stores, AI workflow portals, and real-time operational analytics interfaces.",
        "Integrated secure payment gateways (Stripe, Razorpay), OAuth 2.0 authentication, and WebSocket streams.",
        "Collaborated with product designers to establish modular design systems used across 10+ client products."
      ],
      skills: ["React.js", "Express.js", "MongoDB", "PostgreSQL", "Tailwind CSS", "Framer Motion"]
    },
    {
      role: "Frontend Developer & UI Specialist",
      company: "Web Experience Agency",
      period: "2019 - 2021",
      location: "Full-Time",
      highlights: [
        "Created pixel-perfect responsive user interfaces from high-fidelity Figma mockups.",
        "Optimized web animations (GSAP, CSS3) to achieve smooth 60fps performance across desktop and mobile devices.",
        "Ensured strict WCAG accessibility guidelines and full cross-browser compatibility."
      ],
      skills: ["JavaScript", "HTML5", "CSS3/Sass", "React", "Redux", "Git/GitHub"]
    }
  ];

  return (
    <section id="experience" className="relative bg-[#09090b] text-white py-20 sm:py-28 border-t border-white/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/15 px-4 py-1.5 mb-4 shadow-sm"
          >
            <span className="text-xs font-semibold tracking-wider text-[#ff9d31] uppercase">
              Career Timeline
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-5xl font-bold tracking-tight text-white leading-tight"
          >
            Professional <span className="brand-gradient-text">Experience</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mt-4 text-sm sm:text-base text-zinc-400 font-normal leading-relaxed"
          >
            A history of building impactful web solutions, leading engineering teams, and shipping production code.
          </motion.p>
        </div>

        {/* Timeline Stack */}
        <div className="max-w-4xl mx-auto space-y-8 relative before:absolute before:inset-0 before:left-4 sm:before:left-1/2 before:-translate-x-px before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-white/15 before:to-transparent">
          {EXPERIENCES.map((exp, idx) => (
            <motion.div
              key={exp.role}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.15 * idx, duration: 0.6 }}
              className="relative flex flex-col sm:flex-row items-start group"
            >
              
              {/* Timeline Center Dot */}
              <div className="absolute left-4 sm:left-1/2 -translate-x-1/2 top-6 h-5 w-5 rounded-full bg-[#09090b] border-2 border-[#ff9d31] z-20 group-hover:scale-125 group-hover:bg-[#ff9d31] transition-all shadow-lg" />

              {/* Card Container */}
              <div className="w-full pl-12 sm:pl-0 sm:pr-8 sm:w-1/2 sm:text-right group-even:sm:pl-8 group-even:sm:pr-0 group-even:sm:text-left group-even:sm:ml-auto">
                <div className="rounded-3xl bg-white/5 border border-white/10 p-6 sm:p-7 backdrop-blur-xl hover:border-white/20 transition-all shadow-xl hover:shadow-2xl">
                  
                  {/* Period Badge & Company */}
                  <div className="flex flex-wrap items-center gap-2 mb-3 justify-start sm:justify-start group-even:sm:justify-start">
                    <span className="inline-flex items-center gap-1 text-xs font-semibold px-3 py-1 rounded-full bg-[#ff9d31]/20 text-[#ff9d31] border border-[#ff9d31]/30">
                      <Calendar className="w-3.5 h-3.5" />
                      {exp.period}
                    </span>
                    <span className="text-xs font-medium text-zinc-400">
                      {exp.location}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-white tracking-tight">
                    {exp.role}
                  </h3>

                  <div className="flex items-center gap-1.5 text-zinc-300 text-sm font-semibold mt-1">
                    <Building2 className="w-4 h-4 text-[#ff9d31]" />
                    <span>{exp.company}</span>
                  </div>

                  {/* Highlights List */}
                  <ul className="mt-4 space-y-2 text-xs sm:text-sm text-zinc-300 text-left">
                    {exp.highlights.map((item, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#ff9d31] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Tech Badges */}
                  <div className="mt-5 pt-4 border-t border-white/10 flex flex-wrap gap-1.5">
                    {exp.skills.map((skill) => (
                      <span
                        key={skill}
                        className="text-[11px] font-medium text-zinc-300 bg-white/10 px-2.5 py-0.5 rounded-md border border-white/10"
                      >
                        {skill}
                      </span>
                    ))}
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
