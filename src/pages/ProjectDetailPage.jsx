import React, { useRef, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { motion, useScroll, useTransform, useSpring } from "motion/react";
import { ArrowUpRight, ArrowLeft, ArrowDown, ExternalLink, Play, Eye } from "lucide-react";
import { BuzzworthyLineAnim, BuzzworthySectionTag, BuzzworthyCircleLink } from "../components/common/BuzzworthyElements";
import ContactSection from "../components/home/ContactSection";

// Project Catalog Data for Dynamic Case Studies
const CASE_STUDIES = {
  slingshot: {
    id: "slingshot",
    title: "SLING SHOT",
    subtitle: "Intergalactic File Transfers for Film & Television",
    date: "OCT 2024",
    services: [
      "Paid Search Advertising",
      "Front-end Development",
      "Digital Strategy",
      "Web Design & Motion",
      "Strapi Headless CMS",
      "Global Cloud Architecture",
      "SEO Optimization",
    ],
    theProject:
      "Sling Shot Intergalactic is the foremost choice for file transfers among film producers, spanning from Hollywood to Paris and Bangkok. Our mission was to design a cutting-edge website that mirrors the warp-speed efficiency with which they handle transfers.",
    results: [
      {
        value: "30",
        suffix: "%",
        label: "Keywords achieved top 20 ranking in first month",
      },
      {
        value: "279",
        suffix: "%",
        label: "Increased inquiries in first month",
      },
    ],
    challengeHeadline: "FUSING TECH WITH HUMANITY",
    challengeText:
      "Welcome to a digital realm where creativity and innovation intersect. Our website embarks on an immersive journey driven by cutting-edge animations. Step into a space where innovation greets you with every click, redefining your interaction with the digital landscape.",
    visualStyleHeadline: "GUIDED BY SPACE & LIGHT",
    visualStyleText:
      "We provide a window into the essence of this company, visually capturing our aspirations. Through a dark background, image distortion, the integration of floating 3D elements, oversized fonts, and a vibrant burst of color against the backdrop, we craft an immersive experience that envelops users in the brand's narrative, evoking a spectrum of emotions.",
    detailsHeadline: "FEATURED ELEMENTS",
    detailsText:
      "To ensure a genuinely immersive experience, we've incorporated scroll triggers, morphing effects, smooth scroll, and distinctive hover effects that conjure a gaseous sphere reminiscent of a celestial body. Our aim was to use as many elements from the cosmos as possible.",
    awards: [
      {
        title: "Website of the Day",
        category: "Awwwards & FWA Honors",
        year: "2024",
      },
      {
        title: "Developer Award",
        category: "Best Frontend Architecture",
        year: "2024",
      },
    ],
    liveUrl: "https://slingshotintergalactic.tv/",
    nextProject: {
      id: "bloomcare",
      title: "BLOOMCARE",
      category: "Mental Health App Architecture",
      image: "/project/bloomcare.jpg",
      link: "/project/bloomcare",
    },
  },
  bloomcare: {
    id: "bloomcare",
    title: "BLOOM CARE",
    subtitle: "Empathetic Mental Health Ecosystem",
    date: "NOV 2024",
    services: [
      "Product Strategy",
      "Mobile Architecture",
      "Design Systems",
      "Full-Stack Development",
      "Accessibility & WCAG",
    ],
    theProject:
      "BloomCare bridges human compassion and clinical rigor. We designed and engineered a calm, tranquil digital haven that eliminates friction, offering instant support and guided wellness journeys at moments of greatest vulnerability.",
    results: [
      {
        value: "4.9",
        suffix: "★",
        label: "Average user satisfaction rating across 40k reviews",
      },
      {
        value: "310",
        suffix: "%",
        label: "Growth in daily active meditation sessions",
      },
    ],
    challengeHeadline: "SERENITY THROUGH PRECISION",
    challengeText:
      "Digital wellness often suffers from sensory overload. Our challenge was stripping away every micro-distraction to craft a serene, grounded interface that calms the nervous system through fluid kinetic rhythm and deliberate pacing.",
    visualStyleHeadline: "MINIMALIST TRANQUILITY",
    visualStyleText:
      "Employing soft natural gradients, tactile micro-interactions, and responsive typography that breathes with the user, BloomCare redefines healthcare software into a sanctuary of peace and intentionality.",
    detailsHeadline: "FLUID BIOMETRICS",
    detailsText:
      "Every animation curve mirrors human resting breath rates (4 seconds inhale, 4 seconds exhale). Physics-driven spring dynamics ensure interactions feel weightless, organic, and effortlessly responsive.",
    awards: [
      {
        title: "Healthtech Innovation Award",
        category: "Human Centered UI",
        year: "2024",
      },
    ],
    liveUrl: "https://bloomcare.app",
    nextProject: {
      id: "fragwater",
      title: "FRAGWATER",
      category: "Luxury Fragrance eCommerce",
      image: "/project/fragwater.jpg",
      link: "/project/fragwater",
    },
  },
  fragwater: {
    id: "fragwater",
    title: "FRAG WATER",
    subtitle: "High-End Olfactory Storytelling & WebGL",
    date: "SEP 2024",
    services: [
      "Kinetic WebGL & Shaders",
      "Headless Shopify",
      "Visual Identity",
      "Editorial Typography",
      "Motion Direction",
    ],
    theProject:
      "FragWater is a luxury fragrance house engineered around sensory memory. We built a hyper-tactile eCommerce experience featuring real-time Three.js liquid distortion and bespoke typography that translates scent notes into visual poetry.",
    results: [
      {
        value: "64",
        suffix: "%",
        label: "Increase in average session duration",
      },
      {
        value: "185",
        suffix: "%",
        label: "Surge in direct checkout conversion rate",
      },
    ],
    challengeHeadline: "TRANSLATING SCENT INTO LIGHT",
    challengeText:
      "Fragrance cannot be smelled through a screen. Our challenge was translating invisible aromatic notes into tangible, emotional visual kinetic sculptures that evoke crisp citrus, deep cedarwood, and ethereal ozone.",
    visualStyleHeadline: "MONOCHROME OPULENCE",
    visualStyleText:
      "Deep blacks, refractive glass bottles, and sharp typography elevate FragWater from simple commerce to an exclusive luxury gallery where every product reveal feels like an unveiling.",
    detailsHeadline: "REFRACTIVE SHADERS",
    detailsText:
      "Custom GLSL fragment shaders simulate the optical refraction of liquid through hand-cut crystal flacons. As visitors move their cursor, light caustic patterns dance across the dark background.",
    awards: [
      {
        title: "eCommerce Site of the Year",
        category: "Luxury Visual Experience",
        year: "2024",
      },
    ],
    liveUrl: "https://fragwater.com",
    nextProject: {
      id: "slingshot",
      title: "SLING SHOT",
      category: "Film & Television File Transfer",
      image: "/project/slingshot_desktop_ui.jpg",
      link: "/project/slingshot",
    },
  },
};

export default function ProjectDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  // Load project based on URL param, fallback to Slingshot
  const projectKey = id && CASE_STUDIES[id] ? id : "slingshot";
  const project = CASE_STUDIES[projectKey];

  // Parallax scroll hooks
  const containerRef = useRef(null);
  const galleryRef = useRef(null);
  const parallaxScreenRef = useRef(null);

  // Parallax for gallery columns
  const { scrollYProgress: galleryProgress } = useScroll({
    target: galleryRef,
    offset: ["start end", "end start"],
  });
  const leftColY = useTransform(galleryProgress, [0, 1], ["0%", "-8%"]);
  const rightColY = useTransform(galleryProgress, [0, 1], ["6%", "-14%"]);

  // Parallax for floating mobile screens
  const { scrollYProgress: mobileProgress } = useScroll({
    target: parallaxScreenRef,
    offset: ["start end", "end start"],
  });
  const mobile1Y = useTransform(mobileProgress, [0, 1], ["15%", "-25%"]);
  const mobile2Y = useTransform(mobileProgress, [0, 1], ["30%", "-15%"]);

  // Smooth spring physics for parallax
  const smoothLeftY = useSpring(leftColY, { stiffness: 90, damping: 20 });
  const smoothRightY = useSpring(rightColY, { stiffness: 90, damping: 20 });
  const smoothMobile1Y = useSpring(mobile1Y, { stiffness: 80, damping: 22 });
  const smoothMobile2Y = useSpring(mobile2Y, { stiffness: 80, damping: 22 });

  return (
    <div
      ref={containerRef}
      className="relative w-full bg-[#09090b] text-white selection:bg-white selection:text-black overflow-hidden font-sans"
    >
      {/* ═══════════════════════════════════════════════════════════════════════════
          01. BREADCRUMBS & TOP BAR (#breadcrumb)
          Matches exact Buzzworthy Breadcrumb: Buzzworthy / Work / Project + Date + Control
          ═══════════════════════════════════════════════════════════════════════════ */}
      <nav
        aria-label="Breadcrumb"
        className="w-full max-w-[1360px] 2xl:max-w-[1440px] mx-auto pt-6 sm:pt-8 px-4 sm:px-8 flex items-center justify-between text-xs font-mono uppercase tracking-[0.2em] text-zinc-400 select-none"
      >
        {/* Left: Breadcrumbs with Hexagonal Separator Glyphs */}
        <div className="flex items-center gap-2.5 sm:gap-3 flex-wrap">
          <Link
            to="/"
            className="hover:text-white transition-colors duration-200 cursor-pointer text-zinc-400"
          >
            PROBEY
          </Link>
          <svg width="8" height="9" viewBox="0 0 10 11" fill="none" className="shrink-0 text-zinc-600">
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M10 8.12543L5 11L-2.25534e-07 8.12543L2.3356e-07 2.87401L5 2.18537e-07L10 2.87401L10 8.12543Z"
              fill="currentColor"
            />
          </svg>
          <Link
            to="/#work"
            className="hover:text-white transition-colors duration-200 cursor-pointer text-zinc-400"
          >
            WORK
          </Link>
          <svg width="8" height="9" viewBox="0 0 10 11" fill="none" className="shrink-0 text-zinc-600">
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M10 8.12543L5 11L-2.25534e-07 8.12543L2.3356e-07 2.87401L5 2.18537e-07L10 2.87401L10 8.12543Z"
              fill="currentColor"
            />
          </svg>
          <span className="text-white font-bold flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#ef4444]" />
            {project.title}
          </span>
        </div>

        {/* Center: Monospace Project Date */}
        <div className="hidden md:flex items-center gap-2 text-zinc-400 font-mono tracking-[0.25em]">
          <span>{project.date}</span>
        </div>

        {/* Right: Spacer for fixed BuzzworthyTVFrame Menu button */}
        <div className="w-11 h-11 shrink-0" aria-hidden="true" />
      </nav>

      {/* ═══════════════════════════════════════════════════════════════════════════
          02. HERO SECTION (#hero)
          Exact Buzzworthy Hero: Giant bs-240 Headline + Masked Split Entry + Scroll Prompt
          ═══════════════════════════════════════════════════════════════════════════ */}
      <section
        id="hero"
        className="w-full max-w-[1360px] 2xl:max-w-[1440px] mx-auto min-h-[75vh] sm:min-h-[82vh] flex flex-col justify-between items-center px-4 sm:px-8 pt-12 sm:pt-20 pb-10 select-none"
      >
        {/* Invisible spacer for vertical balance */}
        <div className="w-full flex justify-between items-center text-xs font-mono uppercase tracking-[0.2em] text-zinc-500">
          <span className="hidden sm:inline">PROJECT ARCHIVE // {project.id}</span>
          <span className="hidden sm:inline">{project.subtitle}</span>
        </div>

        {/* Monumental Condensed Headline with Masked Split Reveal */}
        <div className="w-full overflow-hidden my-auto py-4 text-center">
          <motion.h1
            initial={{ y: "115%", opacity: 0 }}
            animate={{ y: "0%", opacity: 1 }}
            transition={{
              duration: 1.1,
              ease: [0.19, 1, 0.22, 1],
              delay: 0.1,
            }}
            className="font-buzzworthy text-[15vw] sm:text-[14vw] md:text-[13vw] lg:text-[12.5vw] uppercase text-white leading-[0.88] tracking-tight will-change-transform"
          >
            {project.title}
          </motion.h1>
        </div>

        {/* Bottom Hero Metadata & Scroll Prompt */}
        <div className="w-full flex items-center justify-between text-xs font-mono uppercase tracking-[0.25em] text-zinc-400">
          <span className="hidden sm:block">{project.date}</span>
          <a
            href="#workIntro"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector("#workIntro")?.scrollIntoView({ behavior: "smooth" });
            }}
            className="mx-auto sm:mx-0 flex items-center gap-2 hover:text-white transition-colors group cursor-pointer"
          >
            <span className="underline-offset-4 group-hover:underline">SCROLL FOR DETAILS</span>
            <motion.span
              animate={{ y: [0, 4, 0] }}
              transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
            >
              <ArrowDown className="w-3.5 h-3.5 stroke-[2.5]" />
            </motion.span>
          </a>
          <span className="hidden sm:block">CASE STUDY</span>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════════════
          03. ANIMATED LINE DIVIDER 1
          ═══════════════════════════════════════════════════════════════════════════ */}
      <div className="w-full max-w-[1360px] 2xl:max-w-[1440px] mx-auto px-4 sm:px-8">
        <BuzzworthyLineAnim />
      </div>

      {/* ═══════════════════════════════════════════════════════════════════════════
          04. WORK INTRO SECTION (#workIntro)
          Asymmetrical 2-Column: Left = Services list, Right = The Project + Results (30%, 279%)
          ═══════════════════════════════════════════════════════════════════════════ */}
      <section
        id="workIntro"
        className="w-full max-w-[1360px] 2xl:max-w-[1440px] mx-auto px-4 sm:px-8 py-8 sm:py-16"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column (4 cols): Services List */}
          <aside className="lg:col-span-4 flex flex-col items-start select-none">
            <BuzzworthySectionTag label="SERVICES" className="mb-6 sm:mb-8" />
            <ul className="flex flex-col gap-3 sm:gap-4 w-full">
              {project.services.map((service, idx) => (
                <li
                  key={idx}
                  className="group flex items-center justify-between py-2 border-b border-white/10 text-sm sm:text-base text-zinc-300 hover:text-white transition-colors duration-200"
                >
                  <span className="font-display font-normal">{service}</span>
                  <span className="w-1.5 h-1.5 rounded-full bg-zinc-600 group-hover:bg-[#ef4444] transition-colors" />
                </li>
              ))}
            </ul>
          </aside>

          {/* Right Column (8 cols): The Project Editorial Statement & Results */}
          <div className="lg:col-span-8 flex flex-col justify-between">
            {/* The Project Headline & Narrative */}
            <div>
              <BuzzworthySectionTag label="THE PROJECT" className="mb-4 sm:mb-6" />
              <p className="font-display text-2xl sm:text-3xl md:text-4xl text-white font-light leading-[1.25] tracking-tight">
                {project.theProject}
              </p>
            </div>

            {/* Results Counters */}
            <div className="mt-14 sm:mt-20 pt-8 border-t border-white/10">
              <BuzzworthySectionTag label="RESULTS" className="mb-6 sm:mb-8" />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 sm:gap-12">
                {project.results.map((result, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: idx * 0.15, ease: [0.19, 1, 0.22, 1] }}
                    className="flex flex-col"
                  >
                    <div className="flex items-baseline gap-1 font-buzzworthy text-6xl sm:text-7xl lg:text-8xl text-white leading-none">
                      <span>{result.value}</span>
                      <small className="text-3xl sm:text-4xl text-[#ef4444] font-mono">{result.suffix}</small>
                    </div>
                    <span className="mt-3 font-mono text-xs uppercase tracking-widest text-zinc-400 max-w-xs leading-relaxed">
                      {result.label}
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════════════
          05. ANIMATED LINE DIVIDER 2
          ═══════════════════════════════════════════════════════════════════════════ */}
      <div className="w-full max-w-[1360px] 2xl:max-w-[1440px] mx-auto px-4 sm:px-8">
        <BuzzworthyLineAnim />
      </div>

      {/* ═══════════════════════════════════════════════════════════════════════════
          06. ASYMMETRICAL PROJECT GALLERY (#project-gallery)
          Staggered 2-column image stream with differential vertical parallax scroll
          ═══════════════════════════════════════════════════════════════════════════ */}
      <section
        id="project-gallery"
        ref={galleryRef}
        className="w-full max-w-[1360px] 2xl:max-w-[1440px] mx-auto px-4 sm:px-8 py-12 sm:py-20 relative select-none"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 items-start">
          {/* Left Column (6 cols): Parallax Stream 1 */}
          <motion.div style={{ y: smoothLeftY }} className="lg:col-span-6 flex flex-col gap-10 sm:gap-16">
            {/* Gallery Image 1: Studio Set Cinematography */}
            <div className="group relative rounded-2xl sm:rounded-3xl overflow-hidden border border-white/10 bg-[#121216] shadow-[0_20px_50px_rgba(0,0,0,0.6)]">
              <div className="aspect-[4/3] w-full overflow-hidden">
                <img
                  src="/project/slingshot_set_cinematography.jpg"
                  alt="Film Production Soundstage"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-[cubic-bezier(0.19,1,0.22,1)]"
                />
              </div>
              <div className="p-4 sm:p-5 flex items-center justify-between text-xs font-mono uppercase tracking-widest text-zinc-400 border-t border-white/10 bg-[#0d0d11]">
                <span>FIG 01 // SOUNDSTAGE LIGHTING</span>
                <span className="text-zinc-600">ARRI ALEXA MINI LF</span>
              </div>
            </div>

            {/* Gallery Image 2: Audio Mixing Console & Waveform */}
            <div className="group relative rounded-2xl sm:rounded-3xl overflow-hidden border border-white/10 bg-[#121216] shadow-[0_20px_50px_rgba(0,0,0,0.6)]">
              <div className="aspect-[4/3] w-full overflow-hidden">
                <img
                  src="/project/slingshot_editorial_monitor.jpg"
                  alt="Post-Production Editing Waveform"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-[cubic-bezier(0.19,1,0.22,1)]"
                />
              </div>
              <div className="p-4 sm:p-5 flex items-center justify-between text-xs font-mono uppercase tracking-widest text-zinc-400 border-t border-white/10 bg-[#0d0d11]">
                <span>FIG 02 // WAVEFORM TELEMETRY</span>
                <span className="text-zinc-600">AUDIO BUS 01</span>
              </div>
            </div>
          </motion.div>

          {/* Right Column (6 cols): Parallax Stream 2 (Offset downward) */}
          <motion.div style={{ y: smoothRightY }} className="lg:col-span-6 flex flex-col gap-10 sm:gap-16 lg:mt-24">
            {/* Gallery Image 3: Director with Viewfinder */}
            <div className="group relative rounded-2xl sm:rounded-3xl overflow-hidden border border-white/10 bg-[#121216] shadow-[0_20px_50px_rgba(0,0,0,0.6)]">
              <div className="aspect-[3/4] w-full overflow-hidden">
                <img
                  src="/project/slingshot_editorial_director.jpg"
                  alt="Director Viewfinder Anamorphic"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-[cubic-bezier(0.19,1,0.22,1)]"
                />
              </div>
              <div className="p-4 sm:p-5 flex items-center justify-between text-xs font-mono uppercase tracking-widest text-zinc-400 border-t border-white/10 bg-[#0d0d11]">
                <span>FIG 03 // ANAMORPHIC FRAMING</span>
                <span className="text-zinc-600">DIRECTOR'S POV</span>
              </div>
            </div>

            {/* Gallery Image 4: High-Tech Web Application UI */}
            <div className="group relative rounded-2xl sm:rounded-3xl overflow-hidden border border-white/10 bg-[#121216] shadow-[0_20px_50px_rgba(0,0,0,0.6)]">
              <div className="aspect-[16/9] w-full overflow-hidden">
                <img
                  src="/project/slingshot_desktop_ui.jpg"
                  alt="Sling Shot Interface Dashboard"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-[cubic-bezier(0.19,1,0.22,1)]"
                />
              </div>
              <div className="p-4 sm:p-5 flex items-center justify-between text-xs font-mono uppercase tracking-widest text-zinc-400 border-t border-white/10 bg-[#0d0d11]">
                <span>FIG 04 // WARP TRANSFER PORTAL</span>
                <span className="text-[#ef4444]">LIVE ENGINE</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* ── Editorial Challenge Callout Box (FUSING TECH WITH HUMANITY) ── */}
        <div className="mt-20 sm:mt-32 max-w-5xl mx-auto border-t border-white/10 pt-12 sm:pt-16">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: [0.19, 1, 0.22, 1] }}
            className="font-buzzworthy text-4xl sm:text-6xl md:text-7xl lg:text-8xl uppercase text-white leading-[0.92] tracking-tight mb-8 sm:mb-12"
          >
            {project.challengeHeadline}
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-10 items-start">
            <div className="md:col-span-4">
              <BuzzworthySectionTag label="CHALLENGE" />
            </div>
            <div className="md:col-span-8">
              <p className="font-display text-base sm:text-lg lg:text-xl text-zinc-300 font-light leading-relaxed">
                {project.challengeText}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════════════
          07. PARALLAX SCREEN & FLOATING MOBILE SHOWCASES (screen-double-mobile)
          Cinematic background vista with centered MacBook bezel and staggered mobile phones
          ═══════════════════════════════════════════════════════════════════════════ */}
      <section
        ref={parallaxScreenRef}
        className="relative w-full py-20 sm:py-32 overflow-hidden my-12 select-none"
      >
        {/* Full-Bleed Parallax Cinematic Background */}
        <div className="absolute inset-0 z-0 overflow-hidden">
          <img
            src="/project/slingshot_parallax_bg.jpg"
            alt="Cinematic Parallax City Skyline"
            className="w-full h-full object-cover object-center opacity-30 brightness-75 scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#09090b] via-transparent to-[#09090b]" />
        </div>

        <div className="relative z-10 max-w-[1360px] 2xl:max-w-[1440px] mx-auto px-4 sm:px-8">
          {/* Main Desktop Browser Mockup Frame */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 1.0, ease: [0.19, 1, 0.22, 1] }}
            className="w-full max-w-5xl mx-auto rounded-2xl sm:rounded-3xl overflow-hidden border border-white/20 bg-[#141418] shadow-[0_30px_90px_rgba(0,0,0,0.8)] backdrop-blur-xl"
          >
            {/* Top Browser Control Bar */}
            <div className="flex items-center justify-between px-4 sm:px-6 py-3 border-b border-white/10 bg-[#0d0d11]">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-white/20" />
                <span className="w-3 h-3 rounded-full bg-white/20" />
                <span className="w-3 h-3 rounded-full bg-white/20" />
              </div>
              <div className="px-6 py-1 rounded-full bg-black/50 border border-white/10 text-[11px] font-mono tracking-widest text-zinc-400">
                https://slingshotintergalactic.tv/dashboard
              </div>
              <div className="w-12 text-right">
                <span className="w-2 h-2 rounded-full bg-[#ef4444] inline-block" />
              </div>
            </div>

            {/* Desktop Screen Image */}
            <div className="w-full aspect-[16/9] overflow-hidden bg-black">
              <img
                src="/project/slingshot_desktop_ui.jpg"
                alt="Desktop Web Application Interface"
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>

          {/* Floating Mobile Phone Mockups drifting at differential speeds */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center mt-12 sm:mt-16">
            {/* Mobile Phone 1 */}
            <motion.div
              style={{ y: smoothMobile1Y }}
              className="md:col-span-5 md:col-start-2 w-full max-w-[280px] sm:max-w-[320px] mx-auto rounded-[38px] p-2.5 bg-[#18181c] border border-white/20 shadow-[0_25px_60px_rgba(0,0,0,0.85)] will-change-transform"
            >
              <div className="rounded-[30px] overflow-hidden bg-black aspect-[9/16] relative border border-white/10">
                <img
                  src="/project/slingshot_mobile_ui.jpg"
                  alt="Mobile Application Interface"
                  className="w-full h-full object-cover"
                />
              </div>
            </motion.div>

            {/* Mobile Phone 2 (Offset Parallax) */}
            <motion.div
              style={{ y: smoothMobile2Y }}
              className="md:col-span-5 md:col-start-7 w-full max-w-[280px] sm:max-w-[320px] mx-auto rounded-[38px] p-2.5 bg-[#18181c] border border-white/20 shadow-[0_25px_60px_rgba(0,0,0,0.85)] will-change-transform"
            >
              <div className="rounded-[30px] overflow-hidden bg-black aspect-[9/16] relative border border-white/10">
                <img
                  src="/project/slingshot_mobile_ui.jpg"
                  alt="Mobile Application Synapse Transfer"
                  className="w-full h-full object-cover scale-105"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════════════
          08. BIG PAGE SHOWCASE & EDITORIAL CALLOUT (big-page-wrap)
          "GUIDED BY SPACE & LIGHT" + Visual Style Narrative
          ═══════════════════════════════════════════════════════════════════════════ */}
      <section className="w-full max-w-[1360px] 2xl:max-w-[1440px] mx-auto px-4 sm:px-8 py-16 sm:py-24 select-none">
        <div className="max-w-5xl mx-auto mb-16 sm:mb-24">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: [0.19, 1, 0.22, 1] }}
            className="font-buzzworthy text-4xl sm:text-6xl md:text-7xl lg:text-8xl uppercase text-white leading-[0.92] tracking-tight mb-8 sm:mb-12"
          >
            {project.visualStyleHeadline}
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-10 items-start">
            <div className="md:col-span-4">
              <BuzzworthySectionTag label="VISUAL STYLE" />
            </div>
            <div className="md:col-span-8">
              <p className="font-display text-base sm:text-lg lg:text-xl text-zinc-300 font-light leading-relaxed">
                {project.visualStyleText}
              </p>
            </div>
          </div>
        </div>

        {/* Dual Page Architecture Spread */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-10">
          <div className="rounded-2xl sm:rounded-3xl overflow-hidden border border-white/15 bg-[#121216] shadow-2xl">
            <div className="p-4 border-b border-white/10 bg-[#0d0d11] flex items-center justify-between text-xs font-mono tracking-widest text-zinc-400">
              <span>PAGE 01 // OVERVIEW & ARCHITECTURE</span>
              <span>100% SCALE</span>
            </div>
            <div className="aspect-[16/10] overflow-hidden bg-black">
              <img
                src="/project/slingshot_set_cinematography.jpg"
                alt="Production Architecture Spread"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="rounded-2xl sm:rounded-3xl overflow-hidden border border-white/15 bg-[#121216] shadow-2xl">
            <div className="p-4 border-b border-white/10 bg-[#0d0d11] flex items-center justify-between text-xs font-mono tracking-widest text-zinc-400">
              <span>PAGE 02 // WAVEFORM TELEMETRY SUITE</span>
              <span>LIVE GLSL</span>
            </div>
            <div className="aspect-[16/10] overflow-hidden bg-black">
              <img
                src="/project/slingshot_editorial_monitor.jpg"
                alt="Waveform Telemetry Spread"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════════════
          09. MOOD GALLERY & DETAILS SECTION (mood-gallery)
          "FEATURED ELEMENTS" + The Details Narrative
          ═══════════════════════════════════════════════════════════════════════════ */}
      <section className="w-full max-w-[1360px] 2xl:max-w-[1440px] mx-auto px-4 sm:px-8 py-16 sm:py-24 select-none">
        <div className="max-w-5xl mx-auto mb-16 sm:mb-20">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: [0.19, 1, 0.22, 1] }}
            className="font-buzzworthy text-4xl sm:text-6xl md:text-7xl lg:text-8xl uppercase text-white leading-[0.92] tracking-tight mb-8 sm:mb-12"
          >
            {project.detailsHeadline}
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-10 items-start">
            <div className="md:col-span-4">
              <BuzzworthySectionTag label="THE DETAILS" />
            </div>
            <div className="md:col-span-8">
              <p className="font-display text-base sm:text-lg lg:text-xl text-zinc-300 font-light leading-relaxed">
                {project.detailsText}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════════════
          10. AWARDS & RECOGNITIONS SECTION (work-results)
          Framed between animated lines with Awwwards ribbon glyph and circular "View Live" button
          ═══════════════════════════════════════════════════════════════════════════ */}
      <section className="w-full max-w-[1360px] 2xl:max-w-[1440px] mx-auto px-4 sm:px-8 my-12 sm:my-20 select-none">
        <BuzzworthyLineAnim />

        <div className="py-12 sm:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left: Giant Awards Title */}
          <div className="lg:col-span-5">
            <h3 className="font-buzzworthy text-3xl sm:text-5xl lg:text-6xl uppercase tracking-tight text-white leading-tight">
              AWARDS &<br />RECOGNITIONS
            </h3>
          </div>

          {/* Center: Award Glyphs & Labels */}
          <div className="lg:col-span-4 flex flex-col gap-6">
            {project.awards.map((award, idx) => (
              <div key={idx} className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-white/10 border border-white/20 flex items-center justify-center shrink-0">
                  <svg viewBox="0 0 27 25" fill="none" className="w-5 h-5 text-white">
                    <path
                      d="M16.2198 16.0396L8.10989 8.01978L16.2198 0H8.10989L0 8.01978L4.05494 12.0747L12.1648 20.0044L16.2198 16.0396Z"
                      fill="currentColor"
                    />
                    <path
                      d="M21.9868 12.0747L17.9319 8.01978L13.8769 4.05494L9.91209 8.01978L17.9319 16.0396L9.82198 24.0593H17.9319L21.9868 20.0945L26.0418 16.0396L21.9868 12.0747Z"
                      fill="currentColor"
                    />
                  </svg>
                </div>
                <div className="flex flex-col">
                  <span className="font-display font-medium text-base sm:text-lg text-white">
                    {award.title}
                  </span>
                  <span className="font-mono text-xs uppercase tracking-wider text-zinc-400">
                    {award.category} // {award.year}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Right: Circular Magnetic "View Live" Button */}
          <div className="lg:col-span-3 flex lg:justify-end">
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative inline-flex items-center gap-4 px-6 py-4 rounded-full bg-white text-black hover:bg-zinc-200 transition-all duration-300 shadow-[0_10px_35px_rgba(255,255,255,0.2)] hover:scale-105 active:scale-95"
            >
              <span className="font-mono text-xs uppercase font-bold tracking-widest text-black">
                VIEW LIVE
              </span>
              <div className="w-7 h-7 rounded-full bg-black text-white flex items-center justify-center group-hover:rotate-45 transition-transform duration-300">
                <ArrowUpRight className="w-4 h-4 stroke-[2.5]" />
              </div>
            </a>
          </div>
        </div>

        <BuzzworthyLineAnim />
      </section>

      {/* ═══════════════════════════════════════════════════════════════════════════
          11. NEXT PROJECT TEASER (#work.next-project)
          Signature Buzzworthy Next Project Card with Wavy SVG, Hover-Expand & Link
          ═══════════════════════════════════════════════════════════════════════════ */}
      <section
        id="work"
        className="w-full max-w-[1360px] 2xl:max-w-[1440px] mx-auto px-4 sm:px-8 py-16 sm:py-24 select-none"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Column: Next Project Headline */}
          <div className="lg:col-span-5 flex flex-col items-start">
            <BuzzworthySectionTag label="NEXT PROJECT" className="mb-4 sm:mb-6" />
            <Link
              to={project.nextProject.link}
              className="font-buzzworthy text-5xl sm:text-7xl lg:text-8xl uppercase text-white hover:text-zinc-300 transition-colors duration-300 leading-none"
            >
              {project.nextProject.title}
            </Link>
            <p className="mt-4 font-mono text-xs uppercase tracking-widest text-zinc-400">
              {project.nextProject.category}
            </p>
          </div>

          {/* Right Column: Next Project Preview Card */}
          <div className="lg:col-span-7">
            <Link to={project.nextProject.link} className="group block relative">
              <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden border border-white/20 bg-[#121216] shadow-2xl">
                {/* Wavy SVG Contour line */}
                <div className="absolute top-0 inset-x-0 z-10 pointer-events-none opacity-80">
                  <svg viewBox="0 0 660 660" fill="none" className="w-full h-auto">
                    <path
                      d="M0 0.5C0 0.223858 0.223858 0 0.5 0H659.5C659.776 0 660 0.223858 660 0.5V0.5C660 0.776142 659.829 1 659.553 1C653.058 1 577.308 1 528 1C476.451 1 447.549 1 396 1C344.451 1 315.549 1 264 1C212.451 1 183.549 1 132 1C82.6923 1 6.94176 1 0.447341 1C0.171199 1 0 0.776142 0 0.5V0.5Z"
                      fill="#ffffff"
                    />
                  </svg>
                </div>

                <div className="aspect-[16/9] w-full overflow-hidden bg-black">
                  <img
                    src={project.nextProject.image}
                    alt={project.nextProject.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-[cubic-bezier(0.19,1,0.22,1)]"
                  />
                </div>

                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-end p-6 sm:p-8">
                  <div className="flex items-center justify-between w-full">
                    <span className="font-mono text-xs uppercase tracking-widest text-white/90">
                      EXPLORE CASE STUDY ↗
                    </span>
                    <div className="w-10 h-10 rounded-full bg-white text-black flex items-center justify-center group-hover:scale-110 transition-transform">
                      <ArrowUpRight className="w-5 h-5 stroke-[2.5]" />
                    </div>
                  </div>
                </div>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════════════
          12. SITE FOOTER (#footer)
          Buzzworthy Triad Footer with LET'S TALK, STUDIO, SERVICES, WORK
          ═══════════════════════════════════════════════════════════════════════════ */}
      <footer id="footer" className="w-full">
        <ContactSection />
      </footer>
    </div>
  );
}
