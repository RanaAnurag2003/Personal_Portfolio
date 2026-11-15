import React from "react";
import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import BuzzworthyOrganicBlob from "../common/BuzzworthyOrganicBlob";
import { BuzzworthyTextReveal } from "../common/BuzzworthyElements";
import { toastResume } from "../../lib/notify";

/**
 * Buzzworthy Studio Exact Re-creation: #intro (About Section)
 * Strict 3-column asymmetrical grid with condensed uppercase display statement,
 * split lines text reveals, and background Three.js WebGL liquid sphere.
 */
export default function IntroAboutSection({ onNavigate }) {
  const scrollTo = (id) => {
    if (onNavigate) {
      onNavigate(id);
    } else {
      const el = document.getElementById(id);
      if (el) {
        if (window.__lenis) {
          window.__lenis.scrollTo(el, { offset: -30 });
        } else {
          el.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }
    }
  };

  return (
    <section
      id="intro"
      className="relative w-full bg-transparent text-white pt-24 sm:pt-36 md:pt-44 pb-6 sm:pb-8 px-6 sm:px-10 lg:px-16 overflow-hidden select-none"
    >
      {/* ── Real-Time Three.js WebGL Organic Liquid Sphere (Buzzworthy honey-ball) ── */}
      <div className="absolute right-0 lg:-right-[85px] top-1/2 -translate-y-1/2 w-full max-w-[820px] h-full max-h-[820px] pointer-events-none opacity-[0.18] lg:opacity-45 mix-blend-screen z-0">
        <BuzzworthyOrganicBlob />
      </div>

      <div className="max-w-[1440px] mx-auto relative z-10">
        {/* Asymmetrical 2-Column Editorial Grid matching Buzzworthy bs-grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          
          {/* Column 1: Subhead Narrative */}
          <div className="lg:col-span-4">
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="text-xs sm:text-sm font-mono uppercase tracking-[0.18em] text-zinc-300 leading-relaxed"
            >
              Full stack developer and team lead with 2+ years of experience, mentoring developers and shipping scalable web and mobile products end to end.
            </motion.p>
          </div>

          {/* Column 2: Massive Condensed Headline & Links */}
          <div className="lg:col-span-8 flex flex-col justify-between">
            <BuzzworthyTextReveal as="div">
              <h2 className="font-buzzworthy text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-normal uppercase tracking-tight text-white leading-[1.02]">
                Building fast, scalable mobile and web apps that take ideas from first screen to the App Store.
              </h2>
            </BuzzworthyTextReveal>

            {/* Bottom Arrow Links (Buzzworthy .arrow-link) */}
            <div className="mt-10 sm:mt-16 flex flex-col items-start gap-5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-8 pt-7 sm:pt-8 border-t border-white/10">
              <button
                onClick={() => scrollTo("work")}
                className="group flex items-center gap-3 text-xs sm:text-sm font-mono font-bold uppercase tracking-[0.2em] text-white hover:text-zinc-300 transition-colors cursor-pointer bg-transparent border-none p-0"
              >
                <span className="w-8 h-8 rounded-full border border-white/30 flex items-center justify-center group-hover:border-white transition-colors">
                  <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
                <span>View Projects</span>
              </button>

              <button
                onClick={() => scrollTo("footer")}
                className="group flex items-center gap-3 text-xs sm:text-sm font-mono font-bold uppercase tracking-[0.2em] text-white hover:text-zinc-300 transition-colors cursor-pointer bg-transparent border-none p-0"
              >
                <span className="w-8 h-8 rounded-full border border-white/30 flex items-center justify-center group-hover:border-white transition-colors">
                  <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
                <span>Get In Touch</span>
              </button>

              <a
                href="/Abhishek_Kumar_Resume.pdf"
                download="Abhishek_Kumar_Resume.pdf"
                onClick={toastResume}
                className="group flex items-center gap-3 text-xs sm:text-sm font-mono font-bold uppercase tracking-[0.2em] text-white hover:text-zinc-300 transition-colors cursor-pointer bg-transparent border-none p-0"
              >
                <span className="w-8 h-8 rounded-full border border-white/30 flex items-center justify-center group-hover:border-white transition-colors">
                  <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
                <span>Download CV</span>
              </a>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
