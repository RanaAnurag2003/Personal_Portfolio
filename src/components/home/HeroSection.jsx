import React, { useRef, useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { motion, useScroll, useTransform, useSpring, useMotionValue } from "motion/react";

const GithubIcon = ({ className = "w-4 h-4" }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M12 .5C5.65.5.5 5.65.5 12a11.5 11.5 0 0 0 7.86 10.92c.58.1.79-.25.79-.56v-2c-3.2.7-3.87-1.37-3.87-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.03 1.76 2.69 1.25 3.35.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.18-3.09-.12-.29-.51-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.62 1.59.23 2.76.11 3.05.74.81 1.18 1.83 1.18 3.09 0 4.41-2.69 5.39-5.26 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5z" />
  </svg>
);

const XIcon = ({ className = "w-4 h-4" }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M18.24 2.25h3.31l-7.23 8.26 8.5 11.24h-6.66l-5.21-6.82-5.97 6.82H1.67l7.73-8.84L1.25 2.25h6.83l4.71 6.23 5.45-6.23zm-1.16 17.52h1.83L7.08 4.13H5.12l11.96 15.64z" />
  </svg>
);

const MailIcon = ({ className = "w-4 h-4" }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <rect width="20" height="16" x="2" y="4" rx="2" />
    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
  </svg>
);

const LinkedinIcon = ({ className = "w-4 h-4" }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9v8.37H9.25V10.9H6.46M7.86 6.72a1.47 1.47 0 1 0 0 2.94 1.47 1.47 0 0 0 0-2.94z" />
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
        className="w-full relative z-0 flex justify-center items-center pointer-events-none px-4 pt-[60px] sm:pt-[64px] md:pt-[64px] lg:pt-[56px] xl:pt-2.5 translate-y-[1px] sm:translate-y-[0px] md:translate-y-[-2px] translate-x-1.5 sm:translate-x-2"
      >
        <motion.h1 
          initial={{ opacity: 0, y: -100 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="uppercase font-black tracking-tight leading-none text-6xl sm:text-8xl md:text-[112px] lg:text-[14vw] xl:text-[13.5vw] font-montserrat select-none text-center will-change-transform"
        >
          <span
            style={{
              WebkitTextStroke: "2.5px rgba(255, 255, 255, 0.9)",
              color: "transparent",
            }}
            className="transition-all inline-block"
          >
            ABHISHEK
          </span>
        </motion.h1>
      </motion.div>

      {/* Middle Flanks: DIGITAL on the left & STUDIO on the right */}
      <motion.div 
        style={{ y: bgTextY }}
        className="absolute top-[150px] sm:top-[200px] md:top-[37%] lg:top-[37%] inset-x-0 z-0 flex justify-between items-center gap-3 pointer-events-none px-4 sm:px-8 md:px-12 lg:px-16 select-none"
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
          className="uppercase font-black tracking-tight leading-none text-[21px] min-[380px]:text-[24px] sm:text-[40px] md:text-[48px] lg:text-[4.4vw] xl:text-[4.8vw] 2xl:text-[5vw] font-montserrat transition-all inline-block will-change-transform"
        >
          MOBILE/WEB
        </motion.span>

        {/* STUDIO: Right side with solid white fill */}
        <motion.span
          initial={{ opacity: 0, x: 180 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.85, delay: 1.0, ease: [0.16, 1, 0.3, 1] }}
          className="uppercase font-black tracking-tight leading-none text-[21px] min-[380px]:text-[24px] sm:text-[40px] md:text-[48px] lg:text-[4.4vw] xl:text-[4.8vw] 2xl:text-[5vw] font-montserrat text-white transition-all inline-block will-change-transform"
        >
          DEVELOPER
        </motion.span>
      </motion.div>

      {/* ── 2. Center Person Photo (Cinematic Scroll & Interactive 3D Motion) ── */}
      <div 
        className="relative mt-[56px] sm:mt-[96px] mx-auto md:mt-0 md:absolute md:-bottom-2 lg:-bottom-2.5 md:left-1/2 md:-translate-x-1/2 z-10 flex justify-center items-end pointer-events-none w-full max-w-4xl"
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
                  alt="Abhishek Kumar"
                  className="h-[380px] sm:h-[480px] md:h-[540px] lg:h-[600px] xl:h-[660px] max-h-[76vh] w-auto object-contain object-bottom grayscale contrast-105 drop-shadow-2xl select-none pointer-events-auto"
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
                    alt="Abhishek Kumar (Color)"
                    className="h-[380px] sm:h-[480px] md:h-[540px] lg:h-[600px] xl:h-[660px] max-h-[76vh] w-auto object-contain object-bottom contrast-105 drop-shadow-2xl select-none pointer-events-none"
                  />
                </div>
              </motion.div>
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Mobile-only: floating icon-only social circles around the avatar (2 left, 2 right) */}
        {[
          { href: "https://github.com/Abhisheksaw", label: "GitHub", Icon: GithubIcon, pos: "top-[16%] left-[7%]", delay: 1.9, dur: 3.6 },
          { href: "https://www.linkedin.com/in/abhishek-kumar-saw", label: "LinkedIn", Icon: LinkedinIcon, pos: "top-[30%] right-[6%]", delay: 2.0, dur: 4.2 },
          { href: "https://x.com/Abhisheksaw07", label: "X", Icon: XIcon, pos: "top-[44%] left-[13%]", delay: 2.1, dur: 3.9 },
          { href: "mailto:abhishekkr7613@gmail.com", label: "Email", Icon: MailIcon, pos: "top-[8%] right-[15%]", delay: 2.2, dur: 4.5 },
        ].map(({ href, label, Icon, pos, delay, dur }) => (
          <motion.a
            key={label}
            href={href}
            aria-label={label}
            {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1, y: [0, -7, 0] }}
            transition={{
              opacity: { duration: 0.5, delay },
              scale: { duration: 0.5, delay, ease: [0.16, 1, 0.3, 1] },
              y: { duration: dur, delay, repeat: Infinity, ease: "easeInOut" },
            }}
            className={`md:hidden absolute ${pos} z-20 w-11 h-11 rounded-full border border-white/20 bg-white/[0.06] backdrop-blur-md flex items-center justify-center text-zinc-200 hover:text-white hover:border-white/50 shadow-[0_4px_18px_rgba(0,0,0,0.55)] pointer-events-auto active:scale-95`}
          >
            <Icon className="w-[18px] h-[18px]" />
          </motion.a>
        ))}
      </div>

      {/* ── 3. Bottom Row: Left Info Column & Right Social Pills ── */}
      <div className="relative z-20 w-full max-w-[1550px] mx-auto px-6 sm:px-10 lg:px-14 pb-3 sm:pb-4 md:pb-5 lg:pb-6 flex flex-col md:flex-row items-start md:items-end justify-between gap-6 md:gap-8 -mt-[130px] pt-16 md:pt-0 md:mt-auto bg-gradient-to-b from-transparent via-[#0a0a0c]/85 via-30% to-[#0a0a0c] md:bg-none pointer-events-none">
        
        {/* Left Side: Role, Description & CTA */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 1.6, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-xs sm:max-w-sm pointer-events-auto mb-6 sm:mb-8 md:mb-12"
        >
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight font-montserrat leading-tight">
            Full Stack Mobile Developer
          </h2>
          <p className="mt-3 text-sm sm:text-base text-zinc-400 font-normal leading-relaxed">
            Shipping production Android &amp; iOS apps with React Native, from UI to backend.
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
          className="hidden md:flex md:flex-col md:items-end gap-2.5 sm:gap-3 pointer-events-auto md:self-end md:mr-20 lg:mr-24 mb-3 sm:mb-4 md:mb-5"
        >
          {/* GitHub */}
          <a
            href="https://github.com/Abhisheksaw"
            target="_blank"
            rel="noopener noreferrer"
            className="w-36 sm:w-40 px-4 py-2 sm:py-2.5 rounded-full border border-white/15 bg-white/[0.04] hover:border-white/40 text-zinc-200 hover:text-white text-xs sm:text-sm font-medium flex items-center gap-2.5 shadow-[0_2px_12px_rgba(0,0,0,0.5)] transition-all hover:bg-white/[0.08] backdrop-blur-sm group"
          >
            <GithubIcon className="w-4 h-4 text-zinc-300 group-hover:text-white transition-colors" />
            <span>GitHub</span>
          </a>

          {/* LinkedIn */}
          <a
            href="https://www.linkedin.com/in/abhishek-kumar-saw"
            target="_blank"
            rel="noopener noreferrer"
            className="w-36 sm:w-40 px-4 py-2 sm:py-2.5 rounded-full border border-white/15 bg-white/[0.04] hover:border-white/40 text-zinc-200 hover:text-white text-xs sm:text-sm font-medium flex items-center gap-2.5 shadow-[0_2px_12px_rgba(0,0,0,0.5)] transition-all hover:bg-white/[0.08] backdrop-blur-sm group"
          >
            <LinkedinIcon className="w-4 h-4 text-zinc-300 group-hover:text-white transition-colors" />
            <span>LinkedIn</span>
          </a>

          {/* X (Twitter) */}
          <a
            href="https://x.com/Abhisheksaw07"
            target="_blank"
            rel="noopener noreferrer"
            className="w-36 sm:w-40 px-4 py-2 sm:py-2.5 rounded-full border border-white/15 bg-white/[0.04] hover:border-white/40 text-zinc-200 hover:text-white text-xs sm:text-sm font-medium flex items-center gap-2.5 shadow-[0_2px_12px_rgba(0,0,0,0.5)] transition-all hover:bg-white/[0.08] backdrop-blur-sm group"
          >
            <XIcon className="w-4 h-4 text-zinc-300 group-hover:text-white transition-colors" />
            <span>X</span>
          </a>

          {/* Email */}
          <a
            href="mailto:abhishekkr7613@gmail.com"
            className="w-36 sm:w-40 px-4 py-2 sm:py-2.5 rounded-full border border-white/15 bg-white/[0.04] hover:border-white/40 text-zinc-200 hover:text-white text-xs sm:text-sm font-medium flex items-center gap-2.5 shadow-[0_2px_12px_rgba(0,0,0,0.5)] transition-all hover:bg-white/[0.08] backdrop-blur-sm group"
          >
            <MailIcon className="w-4 h-4 text-zinc-300 group-hover:text-white transition-colors" />
            <span>Email</span>
          </a>
        </motion.div>

      </div>

    </section>
  );
}
