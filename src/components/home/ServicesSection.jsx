import React from "react";
import { motion } from "motion/react";
import { Globe, Layout, Server, Zap, ArrowUpRight, CheckCircle2 } from "lucide-react";

export default function ServicesSection() {
  const SERVICES = [
    {
      icon: Globe,
      title: "Custom Web Application Development",
      description: "End-to-end engineering of modern web applications using React, Next.js, and Node.js. Built for speed, security, and effortless user interaction.",
      deliverables: ["Single-Page Apps & Portals", "Headless E-Commerce Integration", "Modular State Management", "Clean Code Architecture"]
    },
    {
      icon: Layout,
      title: "UI/UX & Design Systems",
      description: "Designing pixel-perfect responsive user interfaces, reusable component libraries, and engaging micro-animations that wows users on every device.",
      deliverables: ["Tailwind CSS & Utility Systems", "Framer Motion & GSAP Animations", "Dark / Light Mode Support", "Mobile-First Accessibility"]
    },
    {
      icon: Server,
      title: "Backend Engineering & API Design",
      description: "Architecting high-throughput RESTful APIs, WebSockets, and database structures powering resilient digital platforms and SaaS products.",
      deliverables: ["Node.js / Express Microservices", "PostgreSQL & MongoDB Schemas", "OAuth2 & JWT Auth Systems", "Cloud Deployment Pipelines"]
    },
    {
      icon: Zap,
      title: "Performance & Code Auditing",
      description: "Optimizing existing web applications for maximum lighthouse scores, sub-second load times, SEO visibility, and strict security compliance.",
      deliverables: ["Lighthouse Score 90+ Audits", "Asset & Bundle Compression", "Core Web Vitals Remediation", "SEO Meta & Schema Setup"]
    }
  ];

  return (
    <section id="services" className="relative bg-[#09090b] text-white py-20 sm:py-28 border-t border-white/10">
      
      {/* Background Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_80%,rgba(242,122,69,0.08),transparent_50%)] pointer-events-none" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/15 px-4 py-1.5 mb-4 shadow-sm"
          >
            <span className="text-xs font-semibold tracking-wider text-[#ff9d31] uppercase">
              What I Offer
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-5xl font-bold tracking-tight text-white leading-tight"
          >
            Professional <span className="brand-gradient-text">Services</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mt-4 text-sm sm:text-base text-zinc-400 font-normal leading-relaxed"
          >
            Delivering end-to-end digital solutions tailored to founders, agencies, and businesses aiming for high-impact web presence.
          </motion.p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {SERVICES.map((srv, idx) => {
            const Icon = srv.icon;
            return (
              <motion.div
                key={srv.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.15 * idx, duration: 0.6 }}
                className="group rounded-3xl bg-white/5 border border-white/10 p-8 backdrop-blur-xl hover:border-white/25 transition-all duration-300 flex flex-col justify-between shadow-xl hover:-translate-y-1"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="h-12 w-12 rounded-2xl bg-gradient-to-br from-[#E5871F]/20 to-[#B8441A]/20 border border-[#ff9d31]/30 flex items-center justify-center text-[#ff9d31] group-hover:scale-110 transition-transform">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-xs font-bold text-zinc-400 uppercase tracking-widest">
                      0{idx + 1}
                    </span>
                  </div>

                  <h3 className="text-2xl font-bold text-white tracking-tight group-hover:text-[#ff9d31] transition-colors">
                    {srv.title}
                  </h3>

                  <p className="mt-3 text-sm text-zinc-300 leading-relaxed">
                    {srv.description}
                  </p>

                  <div className="mt-6 pt-5 border-t border-white/10 space-y-2">
                    <span className="text-xs font-semibold text-zinc-400 uppercase tracking-wider block mb-2">
                      Key Deliverables:
                    </span>
                    {srv.deliverables.map((item, i) => (
                      <div key={i} className="flex items-center gap-2 text-xs text-zinc-300">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#ff9d31] shrink-0" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-8 pt-4">
                  <a
                    href="#contact"
                    onClick={(e) => {
                      e.preventDefault();
                      const el = document.getElementById("contact");
                      if (el) {
                        if (window.__lenis) window.__lenis.scrollTo(el, { offset: -80 });
                        else el.scrollIntoView({ behavior: "smooth" });
                      }
                    }}
                    className="inline-flex items-center gap-2 text-xs font-semibold text-[#ff9d31] hover:text-white transition-colors"
                  >
                    <span>Inquire About This Service</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>

              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
