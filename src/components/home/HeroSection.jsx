import React, { useRef, useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { motion, useScroll, useTransform, useSpring, useMotionValue } from "motion/react";

const DribbbleIcon = ({ className = "w-4 h-4" }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <circle cx="12" cy="12" r="10" />
    <path d="M19.13 5.09C15.22 9.14 10 10.44 2.25 10.94" />
    <path d="M21.75 12.84c-6.62-1.41-12.14 1-16.38 6.32" />
    <path d="M8.56 2.75c4.37 6 6 9.42 8 17.72" />
  </svg>
);

const InstagramIcon = ({ className = "w-4 h-4" }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

const LinkedinIcon = ({ className = "w-4 h-4" }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9v8.37H9.25V10.9H6.46M7.86 6.72a1.47 1.47 0 1 0 0 2.94 1.47 1.47 0 0 0 0-2.94z" />
  </svg>
);

const BehanceIcon = ({ className = "w-4 h-4" }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M8.228 15.01c.42 0 .77-.07.98-.22.2-.14.33-.35.33-.65 0-.25-.1-.47-.28-.62-.19-.15-.47-.22-.84-.22H5.978v1.71h2.25zm-.21-3.27c.33 0 .6-.06.77-.18.17-.12.27-.3.27-.54 0-.25-.09-.44-.26-.55-.17-.12-.41-.18-.73-.18H5.978v1.45h2.04zM22 12c0 5.523-4.477 10-10 10S2 17.523 2 12 6.477 2 12 2s10 4.477 10 10zm-11.83-1.02c.57-.36.93-.93.93-1.74 0-.82-.3-1.44-.88-1.82-.57-.38-1.4-.57-2.47-.57H4.378v7.91h3.69c1.15 0 2.05-.22 2.67-.67.62-.45.96-1.16.96-2.07 0-.9-.5-1.58-1.52-2.04zm7.33 2.14h-3.69c.04.48.21.84.5 1.08.3.24.71.36 1.23.36.42 0 .78-.07 1.09-.2.31-.13.56-.3.74-.52l1.09 1.05c-.38.48-.86.85-1.45 1.11-.59.26-1.3.39-2.12.39-1.22 0-2.18-.38-2.88-1.14-.7-.76-1.05-1.8-1.05-3.13 0-1.35.34-2.42 1.02-3.2.68-.78 1.6-1.17 2.76-1.17 1.14 0 2.03.38 2.67 1.14.64.76.96 1.8.96 3.12 0 .39-.03.74-.08 1.11zm-1.37-1.19c-.03-.43-.19-.77-.47-1.01-.28-.24-.66-.36-1.15-.36-.46 0-.84.12-1.13.36-.29.24-.46.58-.51 1.01h3.26zm-.64-3.52h-2.28V7.51h2.28v.91z" />
  </svg>
);

export default function HeroSection({ onNavigate }) {
  const sectionRef = useRef(null);

  // Mouse 3D perspective tracking
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Fluid spring physics for mouse orientation
  const springMouseX = useSpring(mouseX, { stiffness: 100, damping: 22 });
  const springMouseY = useSpring(mouseY, { stiffness: 100, damping: 22 });

  // 3D rotations based on mouse cursor (gives living 3D character feel)
  const mouseRotateY = useTransform(springMouseX, [-0.5, 0.5], [-8, 8]);
  const mouseRotateX = useTransform(springMouseY, [-0.5, 0.5], [6, -6]);
  const mouseTranslateX = useTransform(springMouseX, [-0.5, 0.5], [-14, 14]);

  // Scroll tracking with spring smoothing
  const { scrollY } = useScroll();
  const smoothScrollY = useSpring(scrollY, { stiffness: 85, damping: 26, restDelta: 0.001 });

  // Forward head tilt on scroll (Cyberfiction second image perspective)
  const scrollRotateX = useTransform(smoothScrollY, [0, 600], [0, 14]);
  // Smooth dynamic zoom on scroll
  const scrollScale = useTransform(smoothScrollY, [0, 600], [1, 1.06]);
  // Parallax vertical depth motion
  const scrollYParallax = useTransform(smoothScrollY, [0, 600], [0, 110]);
  // Background typography subtle parallax
  const bgTextY = useTransform(smoothScrollY, [0, 600], [0, -35]);

  // Interactive color spotlight on avatar hover
  const imgWrapperRef = useRef(null);
  const [isImgHovered, setIsImgHovered] = useState(false);

  const handleAvatarMouseMove = (e) => {
    if (!imgWrapperRef.current) return;
    const rect = imgWrapperRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    imgWrapperRef.current.style.setProperty("--cursor-x", `${x}px`);
    imgWrapperRef.current.style.setProperty("--cursor-y", `${y}px`);
    if (!isImgHovered) setIsImgHovered(true);
  };

  const handleAvatarMouseLeave = () => {
    setIsImgHovered(false);
  };

  useEffect(() => {
    const handleMouseMove = (e) => {
      const { innerWidth, innerHeight } = window;
      const x = (e.clientX / innerWidth) - 0.5;
      const y = (e.clientY / innerHeight) - 0.5;
      mouseX.set(x);
      mouseY.set(y);
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [mouseX, mouseY]);

  const scrollTo = (id) => {
    if (onNavigate) {
      onNavigate(id);
    } else {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section 
      id="hero"
      ref={sectionRef} 
      className="relative w-full h-full min-h-[calc(100vh-8px)] sm:min-h-[calc(100vh-12px)] md:min-h-[calc(100vh-16px)] lg:min-h-[calc(100vh-20px)] bg-transparent text-white overflow-hidden select-none flex flex-col justify-between pt-3 sm:pt-4 md:pt-5"
    >
      
      {/* ── 0. Red Orbital Lines & Celestial Backlight Atmosphere ── */}
      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden select-none">
        {/* Responsive SVG Orbital Paths */}
        <svg 
          viewBox="0 0 1440 900" 
          fill="none" 
          xmlns="http://www.w3.org/2000/svg" 
          className="w-full h-full object-cover"
          preserveAspectRatio="xMidYMid slice"
        >
          <defs>
            {/* Soft Red Filter */}
            <filter id="heroRedGlow" x="-30%" y="-30%" width="160%" height="160%">
              <feGaussianBlur stdDeviation="5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            {/* Intense Point Glow */}
            <filter id="heroRedPointGlow" x="-60%" y="-60%" width="220%" height="220%">
              <feGaussianBlur stdDeviation="7" result="blur1" />
              <feGaussianBlur stdDeviation="2.5" result="blur2" />
              <feMerge>
                <feMergeNode in="blur1" />
                <feMergeNode in="blur2" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            <linearGradient id="heroRedFadeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#ef4444" stopOpacity="0.95" />
              <stop offset="65%" stopColor="#ef4444" stopOpacity="0.75" />
              <stop offset="100%" stopColor="#dc2626" stopOpacity="0.2" />
            </linearGradient>
          </defs>

          {/* 1. Top-Right Sweeping Red Arc */}
          <path 
            d="M 1180 0 C 1240 130 1330 220 1440 260" 
            stroke="url(#heroRedFadeGrad)" 
            strokeWidth="2" 
            filter="url(#heroRedGlow)" 
          />
          
          {/* Glowing Red Node Dot on Top-Right Arc */}
          <circle cx="1368" cy="226" r="11" fill="#ef4444" fillOpacity="0.35" filter="url(#heroRedPointGlow)" />
          <circle cx="1368" cy="226" r="5" fill="#ef4444" filter="url(#heroRedPointGlow)" />
          <circle cx="1368" cy="226" r="2.5" fill="#ffffff" />
        </svg>
      </div>
      
      {/* ── 1. Background Typography: PROBEY with Scroll Parallax ── */}
      
      {/* Top: PROBEY - Positioned above the person's head */}
      <motion.div 
        style={{ y: bgTextY }}
        className="w-full relative z-0 flex justify-center items-center pointer-events-none px-4 pt-1 sm:pt-2 md:pt-2.5 translate-y-[1px] sm:translate-y-[0px] md:translate-y-[-2px] translate-x-1.5 sm:translate-x-2"
      >
        <motion.h1 
          initial={{ opacity: 0, y: -100 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="uppercase font-black tracking-tight leading-none text-7xl sm:text-8xl md:text-9xl lg:text-[14vw] xl:text-[13.5vw] font-montserrat select-none text-center will-change-transform"
        >
          <span
            style={{
              WebkitTextStroke: "2.5px rgba(255, 255, 255, 0.9)",
              color: "transparent",
            }}
            className="transition-all inline-block"
          >
            PROBEY
          </span>
        </motion.h1>
      </motion.div>

      {/* Middle Flanks: DIGITAL on the left & STUDIO on the right */}
      <motion.div 
        style={{ y: bgTextY }}
        className="absolute top-[41%] sm:top-[39%] md:top-[37%] lg:top-[37%] inset-x-0 z-0 flex justify-between items-center pointer-events-none px-4 sm:px-8 md:px-12 lg:px-16 select-none"
      >
        {/* DIGITAL: Left side with crisp white outline */}
        <motion.span
          initial={{ opacity: 0, x: -180 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.85, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
          style={{
            WebkitTextStroke: "2px rgba(255, 255, 255, 0.9)",
            color: "transparent",
          }}
          className="uppercase font-black tracking-tight leading-none text-[46px] sm:text-[58px] md:text-[70px] lg:text-[calc(8.5vw+10px)] xl:text-[calc(8vw+10px)] font-montserrat transition-all inline-block will-change-transform"
        >
          DIGITAL
        </motion.span>

        {/* STUDIO: Right side with solid white fill */}
        <motion.span
          initial={{ opacity: 0, x: 180 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.85, delay: 1.0, ease: [0.16, 1, 0.3, 1] }}
          className="uppercase font-black tracking-tight leading-none text-[46px] sm:text-[58px] md:text-[70px] lg:text-[calc(8.5vw+10px)] xl:text-[calc(8vw+10px)] font-montserrat text-white transition-all inline-block will-change-transform"
        >
          STUDIO
        </motion.span>
      </motion.div>

      {/* ── 2. Center Person Photo (Cinematic Scroll & Interactive 3D Motion) ── */}
      <div 
        className="absolute -bottom-1 sm:-bottom-1.5 md:-bottom-2 lg:-bottom-2.5 left-1/2 -translate-x-1/2 z-10 flex justify-center items-end pointer-events-none w-full max-w-4xl"
        style={{ perspective: 1200 }}
      >
        {/* Scroll Motion Container (Scroll Parallax + Forward Tilt like Cyberfiction) */}
        <motion.div
          style={{
            y: scrollYParallax,
            scale: scrollScale,
            rotateX: scrollRotateX,
            transformOrigin: "center bottom",
          }}
          className="flex justify-center items-end will-change-transform"
        >
          {/* Interactive Mouse 3D Tracking Layer */}
          <motion.div
            style={{
              rotateY: mouseRotateY,
              rotateX: mouseRotateX,
              x: mouseTranslateX,
              transformOrigin: "center bottom",
            }}
            className="flex justify-center items-end will-change-transform"
          >
            {/* Ambient Idle Breathing / Floating Layer - Pinned to bottom, subtle scaling */}
            <motion.div
              animate={{
                scale: [1, 1.008, 1],
                rotateZ: [0, 0.25, -0.25, 0],
              }}
              transition={{
                repeat: Infinity,
                duration: 5,
                ease: "easeInOut",
              }}
              style={{ transformOrigin: "center bottom" }}
              className="flex justify-center items-end"
            >
              {/* Entrance Animation on Load & Interactive Color Spotlight Wrapper */}
              <motion.div
                initial={{ opacity: 0, y: -140, scale: 0.95, filter: "blur(6px)" }}
                animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
                transition={{ duration: 1.15, delay: 1.45, ease: [0.16, 1, 0.3, 1] }}
                ref={imgWrapperRef}
                onMouseEnter={() => setIsImgHovered(true)}
                onMouseMove={handleAvatarMouseMove}
                onMouseLeave={handleAvatarMouseLeave}
                className="relative flex justify-center items-end pointer-events-auto select-none cursor-pointer"
              >
                {/* 1. Base Black & White Image */}
                <img
                  src="/Friendly Bearded Professional with Headphones.png"
                  alt="Probey"
                  className="h-[400px] sm:h-[480px] md:h-[540px] lg:h-[600px] xl:h-[660px] max-h-[76vh] w-auto object-contain object-bottom grayscale contrast-105 drop-shadow-2xl select-none pointer-events-auto"
                />

                {/* 2. Full Color Spotlight Overlay (Reveals color strictly at mouse cursor) */}
                <div
                  style={{
                    maskImage: isImgHovered
                      ? "radial-gradient(circle 160px at var(--cursor-x, 50%) var(--cursor-y, 50%), black 0%, black 50%, transparent 100%)"
                      : "radial-gradient(circle 0px at var(--cursor-x, 50%) var(--cursor-y, 50%), black 0%, transparent 100%)",
                    WebkitMaskImage: isImgHovered
                      ? "radial-gradient(circle 160px at var(--cursor-x, 50%) var(--cursor-y, 50%), black 0%, black 50%, transparent 100%)"
                      : "radial-gradient(circle 0px at var(--cursor-x, 50%) var(--cursor-y, 50%), black 0%, transparent 100%)",
                    opacity: isImgHovered ? 1 : 0,
                    transition: "opacity 0.25s ease-out",
                  }}
                  className="absolute inset-0 flex justify-center items-end pointer-events-none select-none"
                >
                  <img
                    src="/Friendly Bearded Professional with Headphones.png"
                    alt="Probey (Color)"
                    className="h-[400px] sm:h-[480px] md:h-[540px] lg:h-[600px] xl:h-[660px] max-h-[76vh] w-auto object-contain object-bottom contrast-105 drop-shadow-2xl select-none pointer-events-none"
                  />
                </div>
              </motion.div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>

      {/* ── 3. Bottom Row: Left Info Column & Right Social Pills ── */}
      <div className="relative z-20 w-full max-w-[1550px] mx-auto px-6 sm:px-10 lg:px-14 pb-3 sm:pb-4 md:pb-5 lg:pb-6 flex flex-col md:flex-row items-start md:items-end justify-between gap-8 mt-auto pointer-events-none">
        
        {/* Left Side: Role, Description & CTA */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 1.6, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-xs sm:max-w-sm pointer-events-auto mb-6 sm:mb-8 md:mb-12"
        >
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight font-montserrat leading-tight">
            UI/UX Designer
          </h2>
          <p className="mt-3 text-sm sm:text-base text-zinc-400 font-normal leading-relaxed">
            Designing digital products that are clear, usable, and conversion focused.
          </p>

          <button
            onClick={() => scrollTo("contact")}
            className="mt-6 px-6 sm:px-7 py-3 sm:py-3.5 rounded-full bg-white hover:bg-zinc-200 text-black text-xs sm:text-sm font-semibold flex items-center gap-2 shadow-[0_4px_20px_rgba(255,255,255,0.15)] transition-all active:scale-95 group cursor-pointer border-none"
          >
            <span>Let's collaborate</span>
            <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>
        </motion.div>

        {/* Right Side: Social Link Pills Stack */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 1.75, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col items-start md:items-end gap-2.5 sm:gap-3 pointer-events-auto self-end mr-12 sm:mr-16 md:mr-20 lg:mr-24 mb-3 sm:mb-4 md:mb-5"
        >
          {/* Dribbble */}
          <a
            href="https://dribbble.com"
            target="_blank"
            rel="noopener noreferrer"
            className="w-36 sm:w-40 px-4 py-2 sm:py-2.5 rounded-full border border-white/15 bg-white/[0.04] hover:border-white/40 text-zinc-200 hover:text-white text-xs sm:text-sm font-medium flex items-center gap-2.5 shadow-[0_2px_12px_rgba(0,0,0,0.5)] transition-all hover:bg-white/[0.08] backdrop-blur-sm group"
          >
            <DribbbleIcon className="w-4 h-4 text-zinc-300 group-hover:text-white transition-colors" />
            <span>Dribbble</span>
          </a>

          {/* Intagram (matching original image spelling) */}
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="w-36 sm:w-40 px-4 py-2 sm:py-2.5 rounded-full border border-white/15 bg-white/[0.04] hover:border-white/40 text-zinc-200 hover:text-white text-xs sm:text-sm font-medium flex items-center gap-2.5 shadow-[0_2px_12px_rgba(0,0,0,0.5)] transition-all hover:bg-white/[0.08] backdrop-blur-sm group"
          >
            <InstagramIcon className="w-4 h-4 text-zinc-300 group-hover:text-white transition-colors" />
            <span>Intagram</span>
          </a>

          {/* LinkedIn */}
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            className="w-36 sm:w-40 px-4 py-2 sm:py-2.5 rounded-full border border-white/15 bg-white/[0.04] hover:border-white/40 text-zinc-200 hover:text-white text-xs sm:text-sm font-medium flex items-center gap-2.5 shadow-[0_2px_12px_rgba(0,0,0,0.5)] transition-all hover:bg-white/[0.08] backdrop-blur-sm group"
          >
            <LinkedinIcon className="w-4 h-4 text-zinc-300 group-hover:text-white transition-colors" />
            <span>LinkedIn</span>
          </a>

          {/* Behance */}
          <a
            href="https://behance.net"
            target="_blank"
            rel="noopener noreferrer"
            className="w-36 sm:w-40 px-4 py-2 sm:py-2.5 rounded-full border border-white/15 bg-white/[0.04] hover:border-white/40 text-zinc-200 hover:text-white text-xs sm:text-sm font-medium flex items-center gap-2.5 shadow-[0_2px_12px_rgba(0,0,0,0.5)] transition-all hover:bg-white/[0.08] backdrop-blur-sm group"
          >
            <BehanceIcon className="w-4 h-4 text-zinc-300 group-hover:text-white transition-colors" />
            <span>Behance</span>
          </a>
        </motion.div>

      </div>

    </section>
  );
}
