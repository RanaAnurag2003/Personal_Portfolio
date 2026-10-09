import React, { useState } from "react";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";

const PROCESS_STEPS = [
  {
    step: "01",
    phase: "Phase 1",
    badge: "5-Day Discovery",
    title: "Discovery & Scoping",
    desc: "5-day paid discovery sprint, fixed at $3,000. You leave with a written architectural spec, fixed quote and clear milestone timeline. Keep everything even if you don't continue with us.",
    author: "Strategy & Tech Leads",
    buttonText: "Book Discovery",
    img: "https://images.unsplash.com/photo-1531403009284-440f080d1e12",
  },
  {
    step: "02",
    phase: "Phase 2",
    badge: "UI/UX & Architecture",
    title: "Design & Architecture",
    desc: "Interactive wireframes, high-fidelity UI, clickable prototype, and unified design system. Reviewed weekly in Figma and locked before code begins. You sign off every screen and state.",
    author: "Product Design Team",
    buttonText: "View Designs",
    img: "https://images.unsplash.com/photo-1581291518857-4e27b48ff24e",
  },
  {
    step: "03",
    phase: "Phase 3",
    badge: "Agile Sprints",
    title: "Build in Two-Week Sprints",
    desc: "Working, tested software at the end of every sprint. Direct Slack access to your dedicated senior engineers. Transparent boards, zero PM gatekeeping, and instant velocity tracking.",
    author: "Engineering Core",
    buttonText: "Sprint Details",
    img: "https://images.unsplash.com/photo-1555066931-4365d14bab8c",
  },
  {
    step: "04",
    phase: "Phase 4",
    badge: "OWASP & UAT",
    title: "QA, Security & UAT",
    desc: "Automated regression tests, WCAG 2.1 AA accessibility audit, OWASP security scanning, and strict latency benchmarks. Guided stakeholder UAT with written bug-close SLAs.",
    author: "QA & InfoSec Team",
    buttonText: "Security Specs",
    img: "https://images.unsplash.com/photo-1563986768609-322da13575f3",
  },
  {
    step: "05",
    phase: "Phase 5",
    badge: "Production & SLA",
    title: "Launch & Ongoing Support",
    desc: "Zero-downtime blue/green deployment, real-time observability telemetry, and 60 days of guaranteed post-launch warranty. Flexible ongoing retainers or dedicated engineering teams.",
    author: "DevOps & SRE Team",
    buttonText: "Launch Roadmap",
    img: "https://images.unsplash.com/photo-1460925895917-afdab827c52f",
  },
];

export default function ProcessSection({ onNavigate, sectionData }) {
  const d = sectionData || {};
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section
      id="process"
      className="relative overflow-hidden w-full pt-16 sm:pt-20 lg:pt-24 pb-16 sm:pb-20 lg:pb-24 bg-[#f7f4ee] flex flex-col justify-center min-h-0 lg:min-h-[calc(100vh-54px)]"
    >
      {/* ── Top Inverted Curve Cut ── */}
      <div className="hidden lg:block absolute left-1/2 top-0 -translate-x-1/2 z-20 w-[680px] xl:w-[880px] max-w-[calc(100vw-280px)] pointer-events-none">
        {/* Left Inverted Corner SVG */}
        <svg
          width="20"
          height="20"
          viewBox="0 0 20 20"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="pointer-events-none absolute -left-[19.5px] top-0 z-10 text-white"
        >
          <path d="M 20 20 L 20 0 L 0 0 C 11.046 0 20 11.046 20 20 Z" fill="currentColor" />
        </svg>

        {/* Right Inverted Corner SVG */}
        <svg
          width="20"
          height="20"
          viewBox="0 0 20 20"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="pointer-events-none absolute -right-[19.5px] top-0 z-10 text-white"
        >
          <path d="M 0 0 L 20 0 C 8.954 0 0 8.954 0 20 Z" fill="currentColor" />
        </svg>

        {/* Central White Cutout Body */}
        <div
          className="w-full h-[40px] lg:h-[48px] bg-white"
          style={{
            borderBottomLeftRadius: "16px",
            borderBottomRightRadius: "16px",
          }}
        />
      </div>

      <div className="relative z-10 max-w-8xl mx-auto px-4 sm:px-8 lg:px-14 w-full">
        {/* ── Section Header Row (Aligned 1:1 with StatsSection) ── */}
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-3 lg:gap-8 mb-5 sm:mb-6 lg:mb-8">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="w-2 h-2 rounded-full bg-[#ff9d31] inline-block animate-pulse" />
              <p className="text-[#ff9d31] text-[10px] sm:text-xs xl:text-xs font-semibold uppercase tracking-[0.15em] font-montserrat">
                Step-by-Step Process
              </p>
            </div>
            <h2 className="mt-0.5 uppercase font-urbanist font-bold max-w-2xl text-xl sm:text-2xl lg:text-3xl xl:text-[38px] leading-[1.15] tracking-normal text-[var(--theme-black,#1c1d20)]">
              From first call to live product in{" "}
              <span className="brand-gradient-text">
                five
              </span>{" "}
              predictable steps.
            </h2>
          </div>

          <p className="ty-body font-montserrat max-w-sm lg:text-right pt-0.5 lg:text-xs text-zinc-600 font-normal leading-relaxed shrink-0">
            We've refined our delivery process to eliminate guesswork. From the
            first discovery call to final launch, you'll know exactly what to
            expect, when to expect it, and how much it costs.
          </p>
        </div>

        {/* ── Butter-Smooth Hardware-Accelerated Accordion Timeline ── */}
        <div
          className="relative flex flex-col md:flex-row gap-2 sm:gap-2.5 lg:gap-3 h-[540px] sm:h-[560px] md:h-[460px] lg:h-[500px] xl:h-[540px] w-full"
        >
          {PROCESS_STEPS.map((item, index) => {
            const isActive = index === activeIndex;

            return (
              <div
                key={item.step}
                onMouseEnter={() => setActiveIndex(index)}
                onClick={() => setActiveIndex(index)}
                className={`relative h-full cursor-pointer border-none overflow-hidden rounded-2xl lg:rounded-3xl select-none transform-gpu transition-[flex-grow,flex-basis] duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] will-change-[flex-grow,flex-basis] ${
                  isActive ? "flex-[4.5] md:flex-[4.2]" : "flex-[0.7] md:flex-[0.7]"
                }`}
              >
                {/* Background Image Container */}
                <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none">
                  <img
                    src={`${item.img}?auto=format&fit=crop&w=1000&q=80`}
                    alt={item.title}
                    className={`w-full h-full object-cover transform-gpu [backface-visibility:hidden] [transform:translateZ(0)] transition-transform duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] ${
                      isActive ? "scale-105" : "scale-100"
                    }`}
                    loading="lazy"
                  />
                </div>

                {/* Lightened Bottom Gradient Overlay for Readability */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 via-55% to-transparent pointer-events-none" />

                {/* Ultra-Smooth Hardware-Accelerated Blurred Backdrop Dimming Overlay for Inactive Cards */}
                <div
                  className={`absolute inset-0 backdrop-blur-[5px] bg-black/40 pointer-events-none transform-gpu transition-opacity duration-600 ease-out ${
                    isActive ? "opacity-0" : "opacity-100"
                  }`}
                />

                {/* Top-Right Curved Cutout Tab */}
                <div
                  className={`absolute right-0 top-0 z-20 pointer-events-none transform-gpu transition-all duration-600 ease-[cubic-bezier(0.25,1,0.5,1)] ${
                    isActive
                      ? "translate-y-0 opacity-100"
                      : "-translate-y-full opacity-0"
                  }`}
                >
                  {/* Left Inverted Curve Cut Fillet SVG */}
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 16 16"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="pointer-events-none absolute -left-[15.5px] top-0 z-10 text-[#f7f4ee]"
                  >
                    <path d="M 16 0 L 0 0 C 8.837 0 16 7.163 16 16 Z" fill="currentColor" />
                  </svg>

                  {/* Bottom Inverted Curve Cut Fillet SVG */}
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 16 16"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="pointer-events-none absolute right-0 -bottom-[15.5px] z-10 text-[#f7f4ee]"
                  >
                    <path d="M 16 0 L 16 16 C 16 7.163 8.837 0 0 0 Z" fill="currentColor" />
                  </svg>

                  {/* Top-Right Corner Cutout Box */}
                  <div
                    className="bg-[#f7f4ee] px-3.5 py-2 sm:px-4 sm:py-2.5 flex items-center justify-center w-[180px] sm:w-[205px] h-[38px] sm:h-[42px]"
                    style={{
                      borderBottomLeftRadius: "16px",
                    }}
                  >
                    <span className="font-urbanist font-extrabold uppercase text-[#ff9d31] text-[11px] sm:text-[12.5px] tracking-wider whitespace-nowrap overflow-hidden text-ellipsis text-center block w-full">
                      {item.badge}
                    </span>
                  </div>
                </div>

                {/* Interactive Content Container */}
                <div className="absolute inset-0 flex flex-col justify-end z-10 p-4 sm:p-5 lg:p-7 text-left">
                  <div className="w-full flex flex-col items-start max-w-xl">
                    
                    {/* Big Step Number - Solid Orange Filled */}
                    <p
                      className={`font-urbanist font-extrabold tracking-tight transform-gpu transition-all duration-600 ease-[cubic-bezier(0.25,1,0.5,1)] ${
                        isActive
                          ? "text-4xl sm:text-5xl lg:text-6xl xl:text-7xl text-[#ff9d31] drop-shadow-[0_4px_24px_rgba(255,157,49,0.5)] mb-1"
                          : "text-2xl sm:text-3xl lg:text-4xl xl:text-5xl text-[#ff9d31] drop-shadow-[0_2px_10px_rgba(0,0,0,0.6)] mb-1"
                      }`}
                    >
                      {item.step}.
                    </p>

                    {/* Step Title */}
                    <h3
                      className={`font-bold font-urbanist text-white drop-shadow-sm tracking-tight transform-gpu transition-all duration-600 ease-[cubic-bezier(0.25,1,0.5,1)] ${
                        isActive
                          ? "text-lg sm:text-xl lg:text-2xl xl:text-[26px] mb-1.5"
                          : "text-xs sm:text-sm text-zinc-300 font-semibold line-clamp-1"
                      }`}
                    >
                      {item.title}
                    </h3>

                    {/* Butter-Smooth CSS Grid Expandable Details */}
                    <div
                      className={`w-full grid transform-gpu transition-all duration-600 ease-[cubic-bezier(0.25,1,0.5,1)] ${
                        isActive
                          ? "grid-rows-[1fr] opacity-100 translate-y-0"
                          : "grid-rows-[0fr] opacity-0 translate-y-2 pointer-events-none"
                      }`}
                    >
                      <div className="overflow-hidden">
                        {/* Paragraph */}
                        <p className="font-montserrat text-xs sm:text-sm lg:text-[14px] leading-relaxed text-zinc-200 font-normal text-left my-1.5 sm:my-2 drop-shadow-xs line-clamp-3 sm:line-clamp-none">
                          {item.desc}
                        </p>

                        <div className="flex flex-wrap items-center justify-between gap-2.5 pt-2.5 sm:pt-3 border-t border-white/15 mt-1">
                          <div className="flex items-center gap-1.5 text-zinc-300 text-xs sm:text-sm font-semibold">
                            <CheckCircle2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#ff9d31]" />
                            <span>{typeof item.author === 'object' ? item.author?.name || 'Admin' : item.author}</span>
                          </div>

                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              if (onNavigate) onNavigate("contact");
                            }}
                            className="btn-skew-fill btn-skew-fill-white group !py-1.5 !px-3.5 sm:!px-4 text-xs font-semibold cursor-pointer"
                          >
                            <span>{item.buttonText}</span>
                            <ArrowUpRight className="btn-arrow w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* ── Bottom Inverted Curve Cut ── */}
      <div className="hidden lg:block absolute left-1/2 bottom-0 -translate-x-1/2 z-20 w-[680px] xl:w-[880px] max-w-[calc(100vw-280px)] pointer-events-none">
        {/* Left Bottom Inverted Corner SVG */}
        <svg
          width="20"
          height="20"
          viewBox="0 0 20 20"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="pointer-events-none absolute -left-[19.5px] bottom-0 z-10 text-white"
        >
          <path d="M 20 20 L 0 20 C 11.046 20 20 11.046 20 0 Z" fill="currentColor" />
        </svg>

        {/* Right Bottom Inverted Corner SVG */}
        <svg
          width="20"
          height="20"
          viewBox="0 0 20 20"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="pointer-events-none absolute -right-[19.5px] bottom-0 z-10 text-white"
        >
          <path d="M 0 20 L 20 20 C 8.954 20 0 11.046 0 0 Z" fill="currentColor" />
        </svg>

        {/* Central White Cutout Body at Bottom */}
        <div
          className="w-full h-[40px] lg:h-[48px] bg-white"
          style={{
            borderTopLeftRadius: "16px",
            borderTopRightRadius: "16px",
          }}
        />
      </div>
    </section>
  );
}

