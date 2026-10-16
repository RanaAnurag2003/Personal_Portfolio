import React, { useRef } from "react";
import { useNavigate } from "react-router-dom";
import { motion, useScroll, useTransform, useSpring } from "motion/react";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import ContactSection from "../components/home/ContactSection";

// Authentic Framer and Figma SVG Icons
function FramerIcon(props) {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="#0055FF" {...props}>
      <path d="M4 0h16v8h-8zM4 8h8l8 8H4zM4 16h8v8z" />
    </svg>
  );
}

function FigmaIcon(props) {
  return (
    <svg viewBox="0 0 38 57" width="18" height="26" fill="none" {...props}>
      <path d="M19 28.5a9.5 9.5 0 1 1 19 0 9.5 9.5 0 0 1-19 0z" fill="#1ABCFE" />
      <path d="M0 47.5a9.5 9.5 0 0 1 9.5-9.5H19v9.5a9.5 9.5 0 1 1-19 0z" fill="#0ACF83" />
      <path d="M19 0v19h9.5a9.5 9.5 0 1 0 0-19H19z" fill="#FF7262" />
      <path d="M0 9.5A9.5 9.5 0 0 0 9.5 19H19V0H9.5A9.5 9.5 0 0 0 0 9.5z" fill="#F24E1E" />
      <path d="M0 28.5A9.5 9.5 0 0 0 9.5 38H19V19H9.5A9.5 9.5 0 0 0 0 28.5z" fill="#A259FF" />
    </svg>
  );
}

export default function ProjectDetailPage() {
  const navigate = useNavigate();

  // Scroll references for each stacked card deck
  const s1Ref = useRef(null);
  const s2Ref = useRef(null);
  const s3Ref = useRef(null);
  const s4Ref = useRef(null);
  const s5Ref = useRef(null);

  // 1. Card 1 Receding: Recedes as Card 2 slides over it
  const { scrollYProgress: s2Progress } = useScroll({
    target: s2Ref,
    offset: ["start end", "start start"],
  });
  const smoothS2 = useSpring(s2Progress, { stiffness: 120, damping: 25, restDelta: 0.001 });
  const s1Scale = useTransform(smoothS2, [0, 1], [1, 0.90]);
  const s1Opacity = useTransform(smoothS2, [0, 0.7, 1], [1, 0.85, 0.4]);
  const s1Y = useTransform(smoothS2, [0, 1], ["0%", "-4%"]);

  // 2. Card 2 Receding: Recedes as Card 3 slides over it
  const { scrollYProgress: s3Progress } = useScroll({
    target: s3Ref,
    offset: ["start end", "start start"],
  });
  const smoothS3 = useSpring(s3Progress, { stiffness: 120, damping: 25, restDelta: 0.001 });
  const s2Scale = useTransform(smoothS3, [0, 1], [1, 0.90]);
  const s2Opacity = useTransform(smoothS3, [0, 0.7, 1], [1, 0.85, 0.4]);
  const s2Y = useTransform(smoothS3, [0, 1], ["0%", "-4%"]);

  // 3. Card 3 Receding: Recedes as Card 4 slides over it
  const { scrollYProgress: s4Progress } = useScroll({
    target: s4Ref,
    offset: ["start end", "start start"],
  });
  const smoothS4 = useSpring(s4Progress, { stiffness: 120, damping: 25, restDelta: 0.001 });
  const s3Scale = useTransform(smoothS4, [0, 1], [1, 0.90]);
  const s3Opacity = useTransform(smoothS4, [0, 0.7, 1], [1, 0.85, 0.4]);
  const s3Y = useTransform(smoothS4, [0, 1], ["0%", "-4%"]);

  // 4. Card 4 Receding: Recedes as Card 5 (Contact) slides over it
  const { scrollYProgress: s5Progress } = useScroll({
    target: s5Ref,
    offset: ["start end", "start start"],
  });
  const smoothS5 = useSpring(s5Progress, { stiffness: 120, damping: 25, restDelta: 0.001 });
  const s4Scale = useTransform(smoothS5, [0, 1], [1, 0.90]);
  const s4Opacity = useTransform(smoothS5, [0, 0.7, 1], [1, 0.85, 0.4]);
  const s4Y = useTransform(smoothS5, [0, 1], ["0%", "-4%"]);

  return (
    <div className="relative w-full bg-[#0a0a0c] text-zinc-950 font-sans selection:bg-zinc-900 selection:text-white overflow-visible">
      
      {/* ═════════════════════════════════════════════════════════════════════════════
          CARD 1 (Image 1): Project Header & Hero Information (Pinned Sticky Deck 1)
          ═════════════════════════════════════════════════════════════════════════════ */}
      <section
        ref={s1Ref}
        className="sticky top-0 min-h-screen w-full bg-[#f6f7f9] pt-8 sm:pt-12 pb-20 sm:pb-28 px-6 sm:px-10 lg:px-14 z-10 flex flex-col justify-between overflow-visible"
      >
        <motion.div
          style={{
            scale: s1Scale,
            opacity: s1Opacity,
            y: s1Y,
            transformOrigin: "center 35%",
          }}
          className="max-w-[1400px] w-full mx-auto will-change-transform flex-1 flex flex-col"
        >
          {/* Top Bar: Back Button & Status Badge */}
          <div className="flex items-center justify-between w-full mb-6 sm:mb-8">
            <button
              onClick={() => navigate("/")}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/95 backdrop-blur-md border border-zinc-200/80 shadow-[0_2px_12px_rgba(0,0,0,0.05)] hover:shadow-[0_4px_16px_rgba(0,0,0,0.1)] hover:scale-105 active:scale-95 text-zinc-900 font-medium text-xs sm:text-sm transition-all duration-200 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4 stroke-[2.2]" />
              <span>Back</span>
            </button>

            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/95 backdrop-blur-md border border-zinc-200/80 shadow-[0_2px_12px_rgba(0,0,0,0.05)] text-xs sm:text-sm font-medium text-zinc-800">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.8)]" />
              </span>
              <span>Available for New Project</span>
            </div>
          </div>

          {/* Main Info Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start my-auto py-6 sm:py-10">
            {/* Left Column (8 cols): Title, Subtitle, Buttons */}
            <div className="lg:col-span-8 flex flex-col items-start">
              {/* Category Pills */}
              <div className="flex items-center gap-2.5 mb-5 sm:mb-6">
                <span className="px-4 py-1.5 rounded-full bg-white border border-zinc-200/80 shadow-sm text-zinc-800 text-xs sm:text-sm font-medium">
                  Landing Page
                </span>
                <span className="px-4 py-1.5 rounded-full bg-white border border-zinc-200/80 shadow-sm text-zinc-800 text-xs sm:text-sm font-medium">
                  Kumpin Studio
                </span>
              </div>

              {/* Title with /Real Project */}
              <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold text-[#111111] font-montserrat tracking-tight flex flex-wrap items-baseline gap-3 sm:gap-4 leading-none">
                <span>FragWater</span>
                <span className="text-zinc-400 font-normal text-2xl sm:text-3xl md:text-4xl">
                  /Real Project
                </span>
              </h1>

              {/* Subtitle */}
              <p className="mt-5 text-zinc-600 text-sm sm:text-base md:text-lg font-normal leading-relaxed max-w-xl">
                a modern luxury fragrance brand brought to life through a clean, elegant, and high-end landing page experience.
              </p>

              {/* Action Buttons */}
              <div className="flex items-center gap-3.5 mt-8 sm:mt-10">
                <button
                  onClick={() => {
                    const el = s2Ref.current;
                    if (el) el.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="inline-flex items-center gap-2 px-7 sm:px-8 py-3.5 rounded-full bg-[#18181a] hover:bg-black text-white text-xs sm:text-sm font-medium tracking-wide shadow-[0_10px_24px_rgba(0,0,0,0.22)] hover:scale-105 active:scale-95 transition-all duration-200 cursor-pointer border-none"
                >
                  <span>Live Preview</span>
                  <ArrowUpRight className="w-4 h-4 stroke-[2.2]" />
                </button>

                <button
                  onClick={() => {
                    const el = s5Ref.current;
                    if (el) el.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="px-7 sm:px-8 py-3.5 rounded-full bg-white/95 hover:bg-white border border-zinc-200/90 text-zinc-900 text-xs sm:text-sm font-medium shadow-sm hover:scale-105 active:scale-95 transition-all duration-200 cursor-pointer"
                >
                  Contact Me
                </button>
              </div>
            </div>

            {/* Right Column (4 cols): Meta Info & Tools */}
            <div className="lg:col-span-4 flex flex-col lg:items-end gap-6 sm:gap-8 pt-2">
              {/* Service */}
              <div className="lg:text-right">
                <span className="text-xs text-zinc-400 font-medium uppercase tracking-wider block mb-1">
                  Service
                </span>
                <span className="text-base sm:text-lg font-bold text-zinc-900 font-montserrat">
                  UI/UX Design, Web Design
                </span>
              </div>

              {/* Timeline */}
              <div className="lg:text-right">
                <span className="text-xs text-zinc-400 font-medium uppercase tracking-wider block mb-1">
                  Timeline
                </span>
                <span className="text-lg sm:text-xl font-bold text-zinc-900 font-montserrat">
                  4 Weeks
                </span>
              </div>

              {/* Tools */}
              <div className="lg:text-right">
                <span className="text-xs text-zinc-400 font-medium uppercase tracking-wider block mb-2">
                  Tools
                </span>
                <div className="flex items-center lg:justify-end gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-white border border-zinc-200/90 shadow-[0_4px_14px_rgba(0,0,0,0.06)] flex items-center justify-center p-2.5 hover:scale-105 transition-transform">
                    <FramerIcon />
                  </div>
                  <div className="w-12 h-12 rounded-2xl bg-white border border-zinc-200/90 shadow-[0_4px_14px_rgba(0,0,0,0.06)] flex items-center justify-center p-2.5 hover:scale-105 transition-transform">
                    <FigmaIcon />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* ═════════════════════════════════════════════════════════════════════════════
          CARD 2 (Image 2): Primary Showcase Frame & Design Statement (Sticky Deck 2)
          ═════════════════════════════════════════════════════════════════════════════ */}
      <section
        ref={s2Ref}
        className="sticky top-0 min-h-screen w-full bg-[#f4f5f8] rounded-t-[44px] sm:rounded-t-[60px] shadow-[0_-35px_90px_rgba(0,0,0,0.25)] border-t border-zinc-200/90 z-20 flex flex-col justify-center py-16 sm:py-24 px-6 sm:px-10 lg:px-14 overflow-visible"
      >
        <motion.div
          style={{
            scale: s2Scale,
            opacity: s2Opacity,
            y: s2Y,
            transformOrigin: "center 35%",
          }}
          className="max-w-[1350px] w-full mx-auto will-change-transform flex flex-col items-center"
        >
          {/* Framed FragWater Website Mockup */}
          <div className="w-full rounded-[24px] sm:rounded-[36px] overflow-hidden border border-zinc-200/90 shadow-[0_25px_70px_rgba(0,0,0,0.12)] bg-white p-3 sm:p-5">
            <div className="w-full rounded-[18px] sm:rounded-[28px] overflow-hidden bg-black aspect-[16/9]">
              <img
                src="/project/fragwater_mockup_1.png"
                alt="FragWater Website Showcase"
                className="w-full h-full object-cover object-top select-none"
              />
            </div>
          </div>

          {/* Design Statement Callout Card */}
          <div className="w-full max-w-4xl bg-white/95 backdrop-blur-md rounded-2xl sm:rounded-3xl p-6 sm:p-9 shadow-[0_10px_35px_rgba(0,0,0,0.05)] border border-zinc-200/80 mt-10 sm:mt-14 select-none">
            <p className="text-zinc-800 text-sm sm:text-base md:text-lg font-normal leading-relaxed text-center sm:text-left">
              This design focuses on premium visual storytelling, editorial typography, and refined product presentation built to make every variant feel timeless, exclusive, and unforgettable.
            </p>
          </div>
        </motion.div>
      </section>

      {/* ═════════════════════════════════════════════════════════════════════════════
          CARD 3 (Image 3): Feature Showcase Cards (Scent & Difference) (Sticky Deck 3)
          ═════════════════════════════════════════════════════════════════════════════ */}
      <section
        ref={s3Ref}
        className="sticky top-0 min-h-screen w-full bg-[#f4f5f8] rounded-t-[44px] sm:rounded-t-[60px] shadow-[0_-35px_90px_rgba(0,0,0,0.25)] border-t border-zinc-200/90 z-30 flex flex-col justify-center py-16 sm:py-24 px-6 sm:px-10 lg:px-14 overflow-visible"
      >
        <motion.div
          style={{
            scale: s3Scale,
            opacity: s3Opacity,
            y: s3Y,
            transformOrigin: "center 35%",
          }}
          className="max-w-[1350px] w-full mx-auto will-change-transform flex flex-col gap-8 sm:gap-12"
        >
          {/* Card 1: Perfume Highlight & Discover Scent */}
          <div className="w-full rounded-[24px] sm:rounded-[36px] overflow-hidden border border-zinc-200/90 shadow-[0_25px_70px_rgba(0,0,0,0.14)] bg-white p-3 sm:p-5">
            <div className="w-full rounded-[18px] sm:rounded-[28px] overflow-hidden bg-black aspect-[16/8]">
              <img
                src="/project/fragwater_mockup_2.png"
                alt="FragWater Scent Notes"
                className="w-full h-full object-cover object-center select-none"
              />
            </div>
          </div>

          {/* Card 2: What Makes FragWater Different */}
          <div className="w-full rounded-[24px] sm:rounded-[36px] overflow-hidden border border-zinc-200/90 shadow-[0_25px_70px_rgba(0,0,0,0.14)] bg-white p-3 sm:p-5">
            <div className="w-full rounded-[18px] sm:rounded-[28px] overflow-hidden bg-black aspect-[16/8]">
              <img
                src="/project/fragwater_mockup_3.png"
                alt="What Makes FragWater Different"
                className="w-full h-full object-cover object-center select-none"
              />
            </div>
          </div>
        </motion.div>
      </section>

      {/* ═════════════════════════════════════════════════════════════════════════════
          CARD 4 (Image 4): /MORE WORK Grid (Sticky Deck 4)
          ═════════════════════════════════════════════════════════════════════════════ */}
      <section
        ref={s4Ref}
        className="sticky top-0 min-h-screen w-full bg-[#f4f5f8] rounded-t-[44px] sm:rounded-t-[60px] shadow-[0_-35px_90px_rgba(0,0,0,0.25)] border-t border-zinc-200/90 z-40 flex flex-col justify-center py-20 sm:py-28 px-6 sm:px-10 lg:px-14 overflow-visible"
      >
        <motion.div
          style={{
            scale: s4Scale,
            opacity: s4Opacity,
            y: s4Y,
            transformOrigin: "center 35%",
          }}
          className="max-w-[1350px] w-full mx-auto will-change-transform"
        >
          {/* Header */}
          <h2 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold text-[#111111] uppercase tracking-tight font-montserrat text-center mb-12 sm:mb-16 select-none">
            /MORE WORK
          </h2>

          {/* 2 Project Cards Side-by-Side */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
            {/* Project 1: BloomCare */}
            <div
              onClick={() => {
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className="group cursor-pointer select-none bg-white rounded-3xl p-4 sm:p-5 border border-zinc-200/80 shadow-[0_12px_40px_rgba(0,0,0,0.06)] hover:shadow-[0_20px_50px_rgba(0,0,0,0.12)] transition-all duration-300 hover:-translate-y-1"
            >
              {/* Image Frame with Badge */}
              <div className="relative w-full aspect-[16/10] rounded-2xl overflow-hidden bg-black mb-5">
                <img
                  src="/project/bloomcare.jpg"
                  alt="BloomCare"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4 z-10">
                  <span className="px-3 py-1 rounded-full bg-white/95 backdrop-blur-md text-[#111111] text-[10px] sm:text-xs font-bold tracking-wider uppercase shadow-sm">
                    REAL PROJECT
                  </span>
                </div>
              </div>

              {/* Title & Tags */}
              <h3 className="text-xl sm:text-2xl font-bold text-[#111111] font-montserrat tracking-tight mb-3 group-hover:text-zinc-700 transition-colors">
                BloomCare - Mental Health App Landing Page
              </h3>
              <div className="flex items-center gap-2">
                <span className="px-3.5 py-1 rounded-full bg-zinc-100 text-zinc-700 text-xs font-medium">
                  Landing Page
                </span>
                <span className="px-3.5 py-1 rounded-full bg-zinc-100 text-zinc-700 text-xs font-medium">
                  Kumpin Studio
                </span>
              </div>
            </div>

            {/* Project 2: Spenso */}
            <div
              onClick={() => {
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className="group cursor-pointer select-none bg-white rounded-3xl p-4 sm:p-5 border border-zinc-200/80 shadow-[0_12px_40px_rgba(0,0,0,0.06)] hover:shadow-[0_20px_50px_rgba(0,0,0,0.12)] transition-all duration-300 hover:-translate-y-1"
            >
              {/* Image Frame with Badge */}
              <div className="relative w-full aspect-[16/10] rounded-2xl overflow-hidden bg-[#18181a] mb-5">
                <img
                  src="/project/spenso.png"
                  alt="Spenso"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4 z-10">
                  <span className="px-3 py-1 rounded-full bg-white/95 backdrop-blur-md text-[#111111] text-[10px] sm:text-xs font-bold tracking-wider uppercase shadow-sm">
                    REAL PROJECT
                  </span>
                </div>
              </div>

              {/* Title & Tags */}
              <h3 className="text-xl sm:text-2xl font-bold text-[#111111] font-montserrat tracking-tight mb-3 group-hover:text-zinc-700 transition-colors">
                Spenso — Redefining Personal Finance with AI
              </h3>
              <div className="flex items-center gap-2">
                <span className="px-3.5 py-1 rounded-full bg-zinc-100 text-zinc-700 text-xs font-medium">
                  Mobile App
                </span>
                <span className="px-3.5 py-1 rounded-full bg-zinc-100 text-zinc-700 text-xs font-medium">
                  Mikan Team
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* ═════════════════════════════════════════════════════════════════════════════
          CARD 5: Ethereal Contact Footer Section (Sticky Deck 5)
          ═════════════════════════════════════════════════════════════════════════════ */}
      <section
        ref={s5Ref}
        className="sticky top-0 min-h-screen w-full bg-[#f4f5f8] rounded-t-[44px] sm:rounded-t-[60px] shadow-[0_-35px_90px_rgba(0,0,0,0.25)] border-t border-zinc-200/90 z-50 flex flex-col justify-center overflow-visible"
      >
        <ContactSection />
      </section>

    </div>
  );
}
