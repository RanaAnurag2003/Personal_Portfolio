import React, { useState, useEffect, useRef } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { motion, MotionConfig } from "framer-motion";
import { ArrowUpRight, ArrowLeft, ChevronRight, CheckCircle2, Smartphone, Star, Download, Wifi, Sparkles, Crown, Gift, Ticket, Zap, ShoppingBag, Shirt, Phone, Calendar, User, Heart, Battery, Bookmark, MoreHorizontal, Copy, Play, Search, Check, MapPin } from "lucide-react";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { api } from "../api/client";
import { mockProjects } from "../data/workData";
import { useAppNavigate } from "../navigation";
import NotFoundPage from "./NotFoundPage";
import CustomerReviewSection from "../components/home/CustomerReviewSection";
import ContactSection from "../components/home/ContactSection";
import { renderTwoLineTitle } from "../utils/titleUtils";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const EASE = [0.16, 1, 0.3, 1];

const heroIn = (delay) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, delay, ease: EASE },
});

const renderDynamicSection = (data, textClass = "font-montserrat text-zinc-600 text-sm sm:text-base leading-relaxed whitespace-pre-line") => {
  if (!data) return null;
  if (typeof data === "string") return <p className={textClass}>{data}</p>;
  if (Array.isArray(data)) {
    return (
      <div className="space-y-4 font-montserrat">
        {data.map((item, idx) => (
          <div key={idx}>
            {item.title && <h5 className="font-urbanist font-bold uppercase text-zinc-900 mb-1">{item.title}</h5>}
            <p className={textClass}>{item.description}</p>
          </div>
        ))}
      </div>
    );
  }
  return null;
};

const APP_ICONS = [Download, Star, Wifi, Smartphone];

export default function MobileAppsProjectDetailPage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const onNavigate = useAppNavigate();

  const heroContainerRef = useRef(null);
  const heroWrapperRef = useRef(null);
  const heroCardRef = useRef(null);

  const [project, setProject] = useState(null);
  const [relatedProjects, setRelatedProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    let isMounted = true;
    async function loadProjectDetail() {
      setLoading(true);
      setNotFound(false);
      try {
        const projectData = await api.getProjectBySlug(slug);
        if (projectData && isMounted) {
          setProject(projectData);
          try {
            const relRes = await api.getProjects({ limit: 4 });
            const list = relRes?.projects || (Array.isArray(relRes) ? relRes : []);
            setRelatedProjects(list.filter((p) => (p.slug || p.id) !== (projectData.slug || projectData.id)).slice(0, 3));
          } catch {
            setRelatedProjects(mockProjects.filter((p) => p.slug !== slug).slice(0, 3));
          }
          setLoading(false);
          return;
        }
      } catch (err) {
        console.warn("[MobileAppsProjectDetail] Backend failed:", err.message);
      }
      const foundMock = mockProjects.find((p) => p.slug === slug || p.id === slug);
      if (foundMock && isMounted) {
        setProject(foundMock);
        setRelatedProjects(mockProjects.filter((p) => p.slug !== slug).slice(0, 3));
        setLoading(false);
      } else if (isMounted) {
        setNotFound(true);
        setLoading(false);
      }
    }
    if (slug) loadProjectDetail();
  }, [slug]);

  useEffect(() => {
    if (!project) return;
    document.title = project.seo?.metaTitle || `${project.title} | Mobile App Case Study | ProbeySoft`;
  }, [project, slug]);

  // ── Lenis Momentum Smooth Scroll + GSAP ScrollTrigger Card Expansion (Exact Work & About Page Pattern) ──
  useEffect(() => {
    if (loading || notFound || !project) return;

    const lenis = new Lenis({
      duration: 1.0,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 1.0,
      touchMultiplier: 1.2,
    });

    function updateLenis(time) {
      lenis.raf(time * 1000);
    }

    gsap.ticker.add(updateLenis);
    gsap.ticker.lagSmoothing(0);

    lenis.on("scroll", ScrollTrigger.update);

    const ctx = gsap.context(() => {
      if (!heroContainerRef.current || !heroCardRef.current) return;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: heroContainerRef.current,
          start: "top top",
          end: "+=100",
          scrub: 0.1,
          invalidateOnRefresh: true,
        },
      });

      // Expand hero card smoothly on scroll with 100% GPU acceleration
      tl.fromTo(
        heroCardRef.current,
        {
          scaleX: 0.975,
          scaleY: 0.98,
          borderRadius: "24px",
        },
        {
          scaleX: 1,
          scaleY: 1,
          borderRadius: "28px",
          ease: "power1.out",
          force3D: true,
        }
      );
    });

    ScrollTrigger.refresh();

    return () => {
      ctx.revert();
      gsap.ticker.remove(updateLenis);
      lenis.destroy();
    };
  }, [loading, notFound, project]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#f7f4ee] flex flex-col items-center justify-center pt-24 pb-12 font-montserrat">
        <div className="w-10 h-10 border-4 border-[#ff9d31] border-t-transparent rounded-full animate-spin mb-4" />
        <p className="text-zinc-600 font-semibold text-sm">Loading Case Study...</p>
      </div>
    );
  }

  if (notFound || !project) return <NotFoundPage />;

  const clientName = project.clientName || project.client || "ProbeySoft";
  const year = project.year || "2024";
  const industry = project.industry || project.category || "Mobile Apps";
  const serviceName = project.service || project.serviceCategory || "Mobile Development";
  const workType = project.workType || "Client Platform";
  const country = project.country || "United States";
  const HERO_DEFAULT_BG = "/project/pacexsports.webp";
  const heroImage = project.heroImage || project.image || project.bgImage || HERO_DEFAULT_BG;
  const heroBgImage = project.heroBgImage || project.image || project.bgImage || HERO_DEFAULT_BG;
  const logoImage =
    project.logo ||
    project.clientLogo ||
    (project.slug ? `/project/${project.slug.replace(/-/g, "")}_logo.webp` : null) ||
    (project.slug ? `/project/${project.slug}_logo.webp` : null);
  const tags = project.tags?.length ? project.tags : project.technologies || [];
  const metrics = project.metrics?.length
    ? project.metrics
    : [
        { label: "User Rating", value: "4.9★" },
        { label: "Active Installs", value: "180k+" },
        { label: "Crash-free Rate", value: "99.9%" },
      ];

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative w-full bg-white text-zinc-900 font-montserrat selection:bg-[#ff9d31] selection:text-white">

        {/* ── 1. STICKY HERO SECTION (Scroll Expansion Container) ── */}
        <div data-hero="true" ref={heroContainerRef} className="relative w-full h-[calc(100vh+100px)] bg-white">
          <div
            ref={heroWrapperRef}
            className="fixed top-0 left-0 w-full h-screen flex flex-col items-center justify-start overflow-hidden z-10 pointer-events-none"
            style={{ willChange: "transform", backfaceVisibility: "hidden" }}
          >
            <div
              ref={heroCardRef}
              className="relative flex items-center justify-center origin-center pointer-events-auto w-[calc(100%-24px)] sm:w-[calc(100%-32px)] lg:w-[calc(100%-48px)] h-[calc(100vh-104px)] sm:h-[calc(100vh-108px)] mt-[84px] sm:mt-[88px] lg:mt-[92px]"
              style={{
                borderRadius: "24px",
                transform: "translate3d(0, 0, 0)",
                transformStyle: "preserve-3d",
                willChange: "transform, border-radius",
                backfaceVisibility: "hidden",
                WebkitFontSmoothing: "subpixel-antialiased",
              }}
            >
              {/* Inner clipped card wrapper with dark background */}
              <div className="absolute inset-0 overflow-hidden rounded-[inherit] bg-zinc-950 flex items-center justify-center">
                {/* Background mobile application design photograph */}
                <motion.img
                  src={heroBgImage}
                  alt={`${project.title} mobile application showcase`}
                  initial={{ scale: 1.15, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ scale: { duration: 2.2, ease: EASE }, opacity: { duration: 0.8 } }}
                  className="absolute inset-0 h-full w-full object-cover object-center pointer-events-none filter brightness-105 contrast-105"
                />

                {/* Dark Vertical Overlay — lightened bottom shadow */}
                <motion.div
                  initial={{ opacity: 0, y: "35%" }}
                  animate={{ opacity: 1, y: "0%" }}
                  transition={{ duration: 1.4, delay: 0.15, ease: EASE }}
                  className="absolute inset-0 bg-gradient-to-t from-black/40 via-black/15 to-transparent pointer-events-none"
                />

                {/* Left-side Soft Dark Fade Overlay for Image Visibility */}
                <div className="absolute inset-y-0 left-0 w-full sm:w-[70%] lg:w-[55%] bg-gradient-to-r from-black/45 via-black/20 via-60% to-transparent pointer-events-none z-[1]" />

                {/* Ambient Radial Glows */}
                <div className="absolute top-0 left-1/4 w-[450px] h-[450px] rounded-full bg-[#ff9d31]/15 blur-[150px] pointer-events-none z-[1]" />
                <div className="absolute bottom-10 right-[15%] w-[450px] h-[450px] rounded-full bg-cyan-500/10 blur-[150px] pointer-events-none z-[1]" />

                {/* Copy Content (Hardware-accelerated layout layer matching Work Hero) */}
                <div
                  className="relative z-10 w-full mx-auto max-w-8xl px-6 sm:px-12 lg:px-16 pointer-events-auto"
                  style={{
                    transform: "translate3d(0, 0, 0)",
                    backfaceVisibility: "hidden",
                    WebkitFontSmoothing: "antialiased",
                  }}
                >
                  <div className="max-w-4xl sm:max-w-5xl pt-8 sm:pt-12 pb-16 sm:pb-24">
                    {/* Breadcrumb Navigation */}
                    <motion.div
                      {...heroIn(0.35)}
                      className="flex items-center gap-2 text-xs text-zinc-400 font-medium mb-4 sm:mb-5 font-montserrat"
                    >
                      <button
                        onClick={() => onNavigate && onNavigate("work")}
                        className="hover:text-[#ff9d31] transition-colors inline-flex items-center gap-1 cursor-pointer"
                      >
                        <ArrowLeft className="w-3.5 h-3.5 text-zinc-400" />
                        <span className="text-zinc-300">Back to Work</span>
                      </button>
                      <ChevronRight className="w-3 h-3 text-zinc-600" />
                      <span className="text-zinc-300 font-semibold">{industry}</span>
                    </motion.div>

                    {/* Main Heading */}
                    <motion.h1
                      {...heroIn(0.58)}
                      className="font-urbanist font-bold text-[30px] sm:text-[38px] lg:text-[46px] xl:text-[50px] text-white uppercase leading-[1.15] tracking-tight max-w-4xl sm:max-w-5xl"
                    >
                      {renderTwoLineTitle(project.title)}
                    </motion.h1>

                    {/* Subtitle / Summary */}
                    <motion.p
                      {...heroIn(0.71)}
                      className="mt-4 sm:mt-5 text-sm sm:text-base text-zinc-200 max-w-2xl leading-relaxed font-normal font-montserrat"
                    >
                      {project.summary || project.description}
                    </motion.p>

                    {/* Action Buttons */}
                    <motion.div
                      {...heroIn(0.84)}
                      className="mt-7 sm:mt-9 flex flex-wrap items-center gap-3.5"
                    >
                      <button
                        type="button"
                        onClick={() => onNavigate && onNavigate("contact")}
                        className="btn-skew-fill btn-skew-fill-dark group !py-3 sm:!py-3.5 !px-6 sm:!px-7 text-xs sm:text-sm font-montserrat font-semibold cursor-pointer shadow-lg"
                      >
                        <span>Build Similar App</span>
                        <ArrowUpRight className="btn-arrow w-3.5 h-3.5 sm:w-4 sm:h-4" />
                      </button>
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-skew-fill btn-skew-fill-white group !py-3 sm:!py-3.5 !px-6 sm:!px-7 text-xs sm:text-sm font-montserrat font-semibold cursor-pointer shadow-md no-underline"
                        >
                          <span>View Live App</span>
                          <ArrowUpRight className="btn-arrow w-3.5 h-3.5 sm:w-4 sm:h-4" />
                        </a>
                      )}
                    </motion.div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ── 2. CONTENT SECTION S-CURVE TRANSITION BAR (Scrolls UP over Hero) ── */}
        <div className="relative z-20">
          <div className="w-full relative z-30 pointer-events-none -mb-px flex items-stretch justify-end h-[56px] lg:h-[72px] xl:h-[84px]">
            <div className="w-[38.5%] max-w-[525px] h-full flex items-stretch">
              <svg
                viewBox="0 0 140 100"
                preserveAspectRatio="none"
                xmlns="http://www.w3.org/2000/svg"
                className="h-full w-[84px] lg:w-[108px] xl:w-[126px] shrink-0 -mr-px text-[#f7f4ee] fill-[#f7f4ee] block border-none outline-none"
                shapeRendering="geometricPrecision"
              >
                <path
                  d="M 0 100 C 70 100, 70 0, 140 0 L 140 100 Z"
                  fill="currentColor"
                  stroke="none"
                />
              </svg>

              <div className="h-full flex-1 bg-[#f7f4ee]" />
            </div>
          </div>

          <div id="project-detail-content" className="relative z-30 bg-[#f7f4ee]">



      {/* ── PART 2: HORIZONTAL PROJECT INFO BAR & METRICS (RICH CREAM #f7f4ee) ── */}
      <section className="relative bg-[#f7f4ee] pt-10 pb-12 sm:pb-16 px-4 sm:px-8 lg:px-12 font-montserrat">
        <div className="max-w-[1440px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left Column: Industry Tags */}
            <div className="lg:col-span-4">
              <p className="text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-3 font-montserrat">Industry</p>
              <div className="flex flex-wrap gap-2">
                <span className="px-4 py-1.5 rounded-full bg-transparent border border-zinc-300/80 text-zinc-800 text-xs sm:text-sm font-medium transition-colors hover:border-zinc-800 hover:bg-black/5 font-montserrat cursor-default">
                  {industry}
                </span>
                <span className="px-4 py-1.5 rounded-full bg-transparent border border-zinc-300/80 text-zinc-800 text-xs sm:text-sm font-medium transition-colors hover:border-zinc-800 hover:bg-black/5 font-montserrat cursor-default">
                  {workType}
                </span>
                <span className="px-4 py-1.5 rounded-full bg-transparent border border-zinc-300/80 text-zinc-800 text-xs sm:text-sm font-medium transition-colors hover:border-zinc-800 hover:bg-black/5 font-montserrat cursor-default inline-flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-zinc-600 shrink-0" />
                  <span>{country}</span>
                </span>
              </div>
            </div>

            {/* Middle Column: Services & Tech Stack */}
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-3 font-montserrat">Services</p>
              <div className="flex flex-wrap gap-2">
                <span className="px-4 py-1.5 rounded-full bg-transparent border border-zinc-300/80 text-zinc-800 text-xs sm:text-sm font-medium transition-colors hover:border-zinc-800 hover:bg-black/5 font-montserrat cursor-default">
                  {serviceName}
                </span>
                {tags.slice(0, 3).map((tag, idx) => (
                  <span key={idx} className="px-4 py-1.5 rounded-full bg-transparent border border-zinc-300/80 text-zinc-800 text-xs sm:text-sm font-medium transition-colors hover:border-zinc-800 hover:bg-black/5 font-montserrat cursor-default">
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Right Column: See Website CTA Button with Vertical Divider */}
            <div className="lg:col-span-3 border-t lg:border-t-0 lg:border-l border-zinc-300/70 pt-6 lg:pt-0 lg:pl-8 flex items-center justify-start lg:justify-end">
              {project.liveUrl ? (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-skew-fill btn-skew-fill-dark group w-full sm:w-auto !py-3.5 !px-7 text-xs sm:text-sm font-montserrat font-semibold cursor-pointer shadow-sm no-underline"
                >
                  <span>See Website</span>
                  <ArrowUpRight className="btn-arrow w-3.5 h-3.5 sm:w-4 sm:h-4" />
                </a>
              ) : (
                <button
                  onClick={() => onNavigate && onNavigate("contact")}
                  className="btn-skew-fill btn-skew-fill-dark group w-full sm:w-auto !py-3.5 !px-7 text-xs sm:text-sm font-montserrat font-semibold cursor-pointer shadow-sm"
                >
                  <span>See Website</span>
                  <ArrowUpRight className="btn-arrow w-3.5 h-3.5 sm:w-4 sm:h-4" />
                </button>
              )}
            </div>

          </div>
        </div>
      </section>


      {/* ── PART 2B: MULTI-SCREEN PHONE APP SHOWCASE (CROPPED BOTTOM & NO SHADOWS) ── */}
      <section className="relative w-full bg-white pt-6 sm:pt-8 lg:pt-10 pb-0 px-4 sm:px-6 lg:px-8 text-zinc-900 font-montserrat overflow-hidden h-[460px] sm:h-[520px] lg:h-[560px]">

        {/* Top Center Application Logo Header */}
        <div className="relative z-10 max-w-4xl mx-auto text-center mb-6 sm:mb-8 font-montserrat">
          {logoImage ? (
            <div className="flex items-center justify-center">
              <img
                src={logoImage}
                alt={`${clientName} Logo`}
                className="h-8 sm:h-11 lg:h-14 max-w-[220px] w-auto object-contain"
                onError={(e) => { e.currentTarget.style.display = 'none'; }}
              />
            </div>
          ) : (
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-zinc-900/10 text-zinc-800 text-xs font-bold uppercase tracking-wider border border-zinc-900/15">
              <span>{clientName}</span>
            </div>
          )}
        </div>

        {/* 4 Realistic iPhone Mockup Screens Grid containing ONLY the actual project image */}
        <div className="relative z-10 max-w-[1440px] mx-auto h-full overflow-hidden">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-6 xl:gap-8 items-start justify-center h-full">

            {/* ── PHONE 1: PaceX Sports Screen 1 ── */}
            <div className="group relative w-full max-w-[310px] mx-auto rounded-t-[2.6rem] rounded-b-none bg-white border-t-[6px] border-x-[6px] border-b-0 border-zinc-950 overflow-hidden flex flex-col h-[680px] shadow-none shrink-0">
              {/* iOS Status Bar */}
              <div className="flex items-center justify-between px-5 pt-3 pb-2 bg-white z-10 shrink-0 border-b border-zinc-100">
                <span className="font-sans text-[11px] font-bold text-zinc-900 tracking-tight">9:41</span>
                <div className="w-16 h-3 rounded-full bg-zinc-950 flex items-center justify-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-zinc-700" />
                  <span className="w-1 h-1 rounded-full bg-[#ff9d31]" />
                </div>
                <div className="flex items-center gap-1.5 text-zinc-900">
                  <Wifi className="w-3 h-3 stroke-[2.5]" />
                  <Battery className="w-3.5 h-3.5 stroke-[2]" />
                </div>
              </div>

              {/* Screen Image Container */}
              <div className="relative flex-1 w-full overflow-hidden bg-zinc-950">
                <img
                  src="/project/pacexsports.webp"
                  alt={`${clientName} App Screen 1`}
                  className="w-full h-full object-cover object-center filter contrast-105"
                />
              </div>
            </div>

            {/* ── PHONE 2: PaceX Sports Screen 2 ── */}
            <div className="group relative w-full max-w-[310px] mx-auto rounded-t-[2.6rem] rounded-b-none bg-white border-t-[6px] border-x-[6px] border-b-0 border-zinc-950 overflow-hidden flex flex-col h-[680px] shadow-none shrink-0">
              {/* iOS Status Bar */}
              <div className="flex items-center justify-between px-5 pt-3 pb-2 bg-white z-10 shrink-0 border-b border-zinc-100">
                <span className="font-sans text-[11px] font-bold text-zinc-900 tracking-tight">9:41</span>
                <div className="w-16 h-3 rounded-full bg-zinc-950 flex items-center justify-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-zinc-700" />
                  <span className="w-1 h-1 rounded-full bg-[#ff9d31]" />
                </div>
                <div className="flex items-center gap-1.5 text-zinc-900">
                  <Wifi className="w-3 h-3 stroke-[2.5]" />
                  <Battery className="w-3.5 h-3.5 stroke-[2]" />
                </div>
              </div>

              {/* Screen Image Container */}
              <div className="relative flex-1 w-full overflow-hidden bg-zinc-950">
                <img
                  src="/project/pacexsports.webp"
                  alt={`${clientName} App Screen 2`}
                  className="w-full h-full object-cover object-center filter contrast-105"
                />
              </div>
            </div>

            {/* ── PHONE 3: PaceX Sports Screen 3 ── */}
            <div className="group relative w-full max-w-[310px] mx-auto rounded-t-[2.6rem] rounded-b-none bg-white border-t-[6px] border-x-[6px] border-b-0 border-zinc-950 overflow-hidden flex flex-col h-[680px] shadow-none shrink-0">
              {/* iOS Status Bar */}
              <div className="flex items-center justify-between px-5 pt-3 pb-2 bg-white z-10 shrink-0 border-b border-zinc-100">
                <span className="font-sans text-[11px] font-bold text-zinc-900 tracking-tight">9:41</span>
                <div className="w-16 h-3 rounded-full bg-zinc-950 flex items-center justify-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-zinc-700" />
                  <span className="w-1 h-1 rounded-full bg-[#ff9d31]" />
                </div>
                <div className="flex items-center gap-1.5 text-zinc-900">
                  <Wifi className="w-3 h-3 stroke-[2.5]" />
                  <Battery className="w-3.5 h-3.5 stroke-[2]" />
                </div>
              </div>

              {/* Screen Image Container */}
              <div className="relative flex-1 w-full overflow-hidden bg-zinc-950">
                <img
                  src="/project/pacexsports.webp"
                  alt={`${clientName} App Screen 3`}
                  className="w-full h-full object-cover object-center filter contrast-105"
                />
              </div>
            </div>

            {/* ── PHONE 4: PaceX Sports Screen 4 ── */}
            <div className="group relative w-full max-w-[310px] mx-auto rounded-t-[2.6rem] rounded-b-none bg-white border-t-[6px] border-x-[6px] border-b-0 border-zinc-950 overflow-hidden flex flex-col h-[680px] shadow-none shrink-0">
              {/* iOS Status Bar */}
              <div className="flex items-center justify-between px-5 pt-3 pb-2 bg-white z-10 shrink-0 border-b border-zinc-100">
                <span className="font-sans text-[11px] font-bold text-zinc-900 tracking-tight">9:41</span>
                <div className="w-16 h-3 rounded-full bg-zinc-950 flex items-center justify-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-zinc-700" />
                  <span className="w-1 h-1 rounded-full bg-[#ff9d31]" />
                </div>
                <div className="flex items-center gap-1.5 text-zinc-900">
                  <Wifi className="w-3 h-3 stroke-[2.5]" />
                  <Battery className="w-3.5 h-3.5 stroke-[2]" />
                </div>
              </div>

              {/* Screen Image Container */}
              <div className="relative flex-1 w-full overflow-hidden bg-zinc-950">
                <img
                  src="/project/pacexsports.webp"
                  alt={`${clientName} App Screen 4`}
                  className="w-full h-full object-cover object-center filter contrast-105"
                />
              </div>
            </div>

          </div>
        </div>
      </section>


      {/* ── PART 3A: THE CHALLENGE SECTION (CREAM BG) ── */}
      <section className="relative w-full bg-[#f7f4ee] pt-16 sm:pt-20 pb-16 sm:pb-24 px-4 sm:px-8 lg:px-12 text-zinc-900 font-montserrat overflow-hidden">

        {/* Subtle geometric grid background overlay */}
        <div className="absolute inset-0 opacity-[0.035] pointer-events-none"
          style={{ backgroundImage: "radial-gradient(#000 1px, transparent 1px)", backgroundSize: "32px 32px" }} />

        <div className="relative z-10 max-w-[1280px] mx-auto pt-2">
          {/* Section Heading */}
          <div className="mb-6 sm:mb-8">
            <h2 className="font-urbanist font-bold text-[38px] lg:text-[44px] uppercase tracking-tight text-zinc-950">
              THE <span className="brand-gradient-text">CHALLENGE</span>
            </h2>
          </div>

          {/* Challenge Description (Rich, Well-Balanced Paragraph) */}
          <div className="max-w-4xl text-zinc-600 text-sm sm:text-base leading-relaxed font-montserrat font-normal mb-8 sm:mb-12">
            <p>
              {typeof project.challenge === "string" && project.challenge.length > 120
                ? project.challenge
                : `${typeof project.challenge === "string" ? project.challenge + " " : ""}${project.title || "The platform"} required engineering a high-performance mobile application capable of seamless cross-platform parity across iOS and Android. The primary engineering challenge was delivering a fluid 60fps native UI with real-time data synchronization, minimal battery drain, and offline-first caching while ensuring ultra-responsive user interactions even under unstable network conditions.`}
            </p>
          </div>

          {/* 3-Phone Screen Showcase Grid (Containing ONLY actual project app image) */}
          <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-6 lg:gap-8 items-stretch justify-center max-w-5xl mx-auto">
              
              {/* ── PHONE 1 (LEFT SCREEN) ── */}
              <div className="group/phone relative w-full max-w-[290px] mx-auto rounded-[2.6rem] bg-white border-[6px] border-zinc-950 p-0 flex flex-col h-[510px] sm:h-[550px] lg:h-[580px] overflow-hidden !shadow-none [box-shadow:none!important]">
                {/* Top iOS Status Bar */}
                <div className="flex items-center justify-between px-5 pt-3 pb-2 bg-white z-10 shrink-0 border-b border-zinc-100">
                  <span className="font-sans text-[11px] font-bold text-zinc-900 tracking-tight">9:41</span>
                  <div className="w-16 h-3 rounded-full bg-zinc-950 flex items-center justify-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-zinc-700" />
                    <span className="w-1 h-1 rounded-full bg-[#ff9d31]" />
                  </div>
                  <div className="flex items-center gap-1.5 text-zinc-900">
                    <Wifi className="w-3 h-3 stroke-[2.5]" />
                    <Battery className="w-3.5 h-3.5 stroke-[2]" />
                  </div>
                </div>

                {/* Screen Image */}
                <div className="relative flex-1 w-full overflow-hidden bg-transparent">
                  <img
                    src="/project/pacexsports.webp"
                    alt={`${clientName} App Screen 1`}
                    className="w-full h-full object-cover object-center filter contrast-105"
                  />
                </div>
              </div>


              {/* ── PHONE 2 (MIDDLE SCREEN) ── */}
              <div className="group/phone relative w-full max-w-[290px] mx-auto rounded-[2.6rem] bg-white border-[6px] border-zinc-950 p-0 flex flex-col h-[510px] sm:h-[550px] lg:h-[580px] overflow-hidden !shadow-none [box-shadow:none!important]">
                {/* Top iOS Status Bar */}
                <div className="flex items-center justify-between px-5 pt-3 pb-2 bg-white z-10 shrink-0 border-b border-zinc-100">
                  <span className="font-sans text-[11px] font-bold text-zinc-900 tracking-tight">9:41</span>
                  <div className="w-16 h-3 rounded-full bg-zinc-950 flex items-center justify-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-zinc-700" />
                    <span className="w-1 h-1 rounded-full bg-[#ff9d31]" />
                  </div>
                  <div className="flex items-center gap-1.5 text-zinc-900">
                    <Wifi className="w-3 h-3 stroke-[2.5]" />
                    <Battery className="w-3.5 h-3.5 stroke-[2]" />
                  </div>
                </div>

                {/* Screen Image */}
                <div className="relative flex-1 w-full overflow-hidden bg-transparent">
                  <img
                    src="/project/pacexsports.webp"
                    alt={`${clientName} App Screen 2`}
                    className="w-full h-full object-cover object-center filter contrast-105"
                  />
                </div>
              </div>


              {/* ── PHONE 3 (RIGHT SCREEN) ── */}
              <div className="group/phone relative w-full max-w-[290px] mx-auto rounded-[2.6rem] bg-white border-[6px] border-zinc-950 p-0 flex flex-col h-[510px] sm:h-[550px] lg:h-[580px] overflow-hidden !shadow-none [box-shadow:none!important]">
                {/* Top iOS Status Bar */}
                <div className="flex items-center justify-between px-5 pt-3 pb-2 bg-white z-10 shrink-0 border-b border-zinc-100">
                  <span className="font-sans text-[11px] font-bold text-zinc-900 tracking-tight">9:41</span>
                  <div className="w-16 h-3 rounded-full bg-zinc-950 flex items-center justify-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-zinc-700" />
                    <span className="w-1 h-1 rounded-full bg-[#ff9d31]" />
                  </div>
                  <div className="flex items-center gap-1.5 text-zinc-900">
                    <Wifi className="w-3 h-3 stroke-[2.5]" />
                    <Battery className="w-3.5 h-3.5 stroke-[2]" />
                  </div>
                </div>

                {/* Screen Image */}
                <div className="relative flex-1 w-full overflow-hidden bg-transparent">
                  <img
                    src="/project/pacexsports.webp"
                    alt={`${clientName} App Screen 3`}
                    className="w-full h-full object-cover object-center filter contrast-105"
                  />
                </div>
              </div>

            </div>
        </div>
      </section>


      {/* ── PART 3B: OUR APPROACH SECTION (CLEAN WHITE BG) ── */}
      <section className="relative w-full bg-white pt-16 sm:pt-20 pb-16 sm:pb-24 px-4 sm:px-8 lg:px-12 text-zinc-900 font-montserrat overflow-hidden">

        <div className="max-w-[1280px] mx-auto pt-2">
          <h3 className="font-urbanist font-bold text-[38px] lg:text-[44px] text-zinc-950 uppercase tracking-tight mb-8 sm:mb-10">
            OUR <span className="brand-gradient-text">APPROACH</span>
          </h3>

          <div className="max-w-4xl space-y-5 font-montserrat text-zinc-600 text-sm sm:text-base leading-relaxed font-normal">
              <p>
                We began with a deep discovery phase — conducting stakeholder interviews, user journey mapping, and a comprehensive UX audit to identify pain points and opportunities. From there, we re-architected the entire mobile experience around performance, personalization, and seamless cross-platform delivery.
              </p>
              <p>
                Our team translated these insights into a scalable mobile-first design system with refined user flows, updated visual identity patterns, and flexible content modules — empowering {project.title || "the client"} to grow without developer dependency.
              </p>
            </div>

            {/* ── 2-PANEL IMAGE SHOWCASE (matching reference screenshot) ── */}
            <div className="mt-10 sm:mt-14 grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5 rounded-3xl overflow-hidden">

              {/* LEFT PANEL: Art / Collage Image */}
              <div className="relative rounded-3xl overflow-hidden aspect-[4/3] bg-zinc-100 group">
                <img
                  src="/project/pacexsports.webp"
                  alt={`${project.title} — design collage`}
                  className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                  style={{ filter: "saturate(1.15) contrast(1.05)" }}
                  onError={(e) => { e.currentTarget.src = "/project/pacexsports.webp"; }}
                />
                {/* Diagonal art overlay grid */}
                <div className="absolute inset-0 bg-gradient-to-br from-black/10 via-transparent to-black/20 pointer-events-none" />
              </div>

              {/* RIGHT PANEL: Phone on Orange BG */}
              <div className="relative rounded-3xl overflow-hidden aspect-[4/3] bg-[#ffab25] flex items-center justify-center group p-4 sm:p-6">
                {/* Orange gradient background */}
                <div className="absolute inset-0 bg-gradient-to-br from-[#f59e0b] via-[#ffab25] to-[#fdba74]" />

                {/* Phone Mockup */}
                <div className="relative z-10 h-[86%] aspect-[9/18.5] max-w-[210px] rounded-[1.8rem] bg-white shadow-xl overflow-hidden border-[4px] border-white/90 transition-transform duration-500 group-hover:scale-[1.03] flex flex-col">

                  {/* iOS Status Bar */}
                  <div className="flex items-center justify-between px-3 pt-2 pb-1.5 bg-white shrink-0 border-b border-zinc-100 z-10">
                    <span className="font-sans text-[10px] font-bold text-zinc-900">9:41</span>
                    <div className="flex items-center gap-1 text-zinc-900">
                      <Wifi className="w-2.5 h-2.5" />
                      <Battery className="w-3 h-3" />
                    </div>
                  </div>

                  {/* Phone Screen Image Container */}
                  <div className="relative flex-1 w-full overflow-hidden bg-zinc-950">
                    <img
                      src="/project/pacexsports.webp"
                      alt={`${clientName} App Showcase`}
                      className="w-full h-full object-cover object-center filter contrast-105"
                      onError={(e) => { e.currentTarget.src = "/project/pacexsports.webp"; }}
                    />
                  </div>

                </div>
              </div>

          </div>
        </div>
      </section>


      {/* ── THE IMPACT SECTION (CREAM BG) ── */}
      <section className="relative w-full bg-[#f7f4ee] pt-16 sm:pt-20 pb-16 sm:pb-24 px-4 sm:px-8 lg:px-12 font-montserrat overflow-hidden">

        <div className="max-w-[1280px] mx-auto pt-2">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">

            {/* LEFT: Heading + Paragraphs */}
            <div>
              <h2 className="font-urbanist font-bold text-[38px] lg:text-[44px] uppercase tracking-tight text-zinc-950 mb-8">
                THE <span className="brand-gradient-text">IMPACT</span>
              </h2>
              <div className="space-y-5 text-zinc-600 text-sm sm:text-base leading-relaxed font-normal font-montserrat">
                      {renderDynamicSection(
                        project.impactOverview || project.results || project.impactSummary || `${project.title || "The client"} now has a modern product foundation capable of supporting premium web experiences, confident discovery, and a lasting engagement ecosystem. Early internal testing revealed significant improvements in navigability, content comprehension, and overall value perception.

Operationally, the new infrastructure reduced technical debt and accelerated content operations, enabling ${project.title || "the team"} to deploy updates, publish assets, and iterate on features with far greater speed and reliability.`,
                        "font-montserrat text-zinc-600 text-sm sm:text-base leading-relaxed"
                      )}
                    </div>
            </div>

            {/* RIGHT: Numbered Impact List */}
            <div className="space-y-0 divide-y divide-zinc-300/60">
              {((Array.isArray(project.impactItems) && project.impactItems.length > 0)
                      ? project.impactItems.map((itemText, idx) => ({
                          num: String(idx + 1).padStart(2, '0'),
                          text: typeof itemText === 'string' ? itemText : (itemText.text || itemText.label || '')
                        }))
                      : [
                          { num: "01", text: `Raised user engagement 60%+ within 48 hours of launching the new ${project.title || "platform"} experience` },
                          { num: "02", text: "MVP Strategy + UX Foundation delivered in 6 weeks, enabling long-term multi-phase rollout" },
                          { num: "03", text: "Modernized legacy architecture, reducing complexity and improving system stability" },
                          { num: "04", text: "Faster content publishing workflows, dramatically reducing operational bottlenecks" },
                          { num: "05", text: "Desktop and mobile responsiveness extended the platform's reach across all customer devices" },
                          { num: "06", text: "Roadmap & Product Strategy Playbook aligned leadership, engineering, and operations around a unified vision" },
                        ]
                    ).map((item) => (
                <div key={item.num} className="flex items-start gap-5 py-5 group">
                  <span className="font-urbanist font-black text-3xl sm:text-4xl lg:text-5xl text-[#ff9d31] shrink-0 leading-none pt-0.5">
                    {item.num}.
                  </span>
                  <p className="font-montserrat text-sm sm:text-base text-zinc-600 leading-relaxed font-normal">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>

          </div>
        </div>
      </section>


      {/* ── PROJECT RESULTS SECTION (CLEAN WHITE BG) ── */}
      <section className="relative w-full bg-white pt-16 sm:pt-20 pb-16 sm:pb-24 px-4 sm:px-8 lg:px-12 font-montserrat overflow-hidden">

        <div className="max-w-[1280px] mx-auto pt-2">

          <h2 className="font-urbanist font-bold text-[38px] lg:text-[44px] uppercase tracking-tight text-zinc-950 mb-8 sm:mb-12">
            PROJECT <span className="brand-gradient-text">RESULTS</span>
          </h2>

          <div className="divide-y divide-zinc-200">
            {[
              {
                label: metrics[0]?.label || "Active Users",
                description: `The platform successfully converted casual users into committed monthly subscribers, strengthening long-term audience loyalty for ${project.title || "the app"}.`,
                value: metrics[0]?.value || "180k+",
              },
              {
                label: metrics[1]?.label || "Increase in App Engagement",
                description: "A streamlined mobile experience and clearer value exchange drove a meaningful lift in recurring user support and in-app interactions.",
                value: metrics[1]?.value || "60%",
              },
              {
                label: metrics[2]?.label || "Crash-free Performance Rate",
                description: `Immediate user response validated the new experience and reduced friction at the moment of contribution for ${project.title || "the app"}.`,
                value: metrics[2]?.value || "99.9%",
              },
            ].map((item, i) => (
              <div key={i} className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-12 items-center py-7 sm:py-8 group">
                {/* Left: Label + Description */}
                <div>
                  <h3 className="font-urbanist font-extrabold text-base sm:text-lg lg:text-xl uppercase text-zinc-950 mb-1.5 group-hover:brand-gradient-text transition-colors duration-300">
                    {item.label}
                  </h3>
                  <p className="font-montserrat text-xs sm:text-sm text-zinc-600 leading-relaxed max-w-md font-normal">
                    {item.description}
                  </p>
                </div>
                {/* Right: Scaled-down Gradient Number */}
                <div className="flex lg:justify-end">
                  <span className="font-urbanist font-black text-2xl sm:text-3xl lg:text-4xl xl:text-5xl leading-none tracking-tight brand-gradient-text group-hover:scale-105 transition-transform duration-300">
                    {item.value}
                  </span>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>


      {/* ── 4 PHONE SCREENSHOTS SHOWCASE (EXPANDED & BORDERLESS - SLIGHTLY COMPACT HEIGHT) ── */}
      <section className="relative w-full bg-white overflow-hidden pt-6 sm:pt-8 pb-0" style={{ minHeight: "460px" }}>

        {/* 4 Phone Screens Row — Scaled to a slightly more compact height */}
        <div className="relative z-10 flex items-end justify-center gap-3 sm:gap-6 lg:gap-8 xl:gap-10 px-4 sm:px-8 max-w-[1400px] mx-auto">

          {/* Phone 1 — Outer Left */}
          <div className="group relative shrink-0 w-[145px] sm:w-[185px] lg:w-[220px] xl:w-[245px] aspect-[9/18.5] rounded-[2rem] sm:rounded-[2.4rem] bg-zinc-950 border-[3px] sm:border-[4px] border-zinc-800/80 overflow-hidden translate-y-6 -rotate-3 hover:rotate-0 hover:translate-y-1 transition-all duration-500">
            <img
              src="/project/pacexsports.webp"
              alt={`${project.title} screen 1`}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              onError={(e) => { e.currentTarget.src = "/project/pacexsports.webp"; }}
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/25 via-transparent to-black/60 pointer-events-none" />
            <div className="absolute top-2 left-1/2 -translate-x-1/2 w-10 sm:w-14 h-2.5 sm:h-3 rounded-full bg-black/90 flex items-center justify-center gap-1 z-10">
              <span className="w-1.5 h-1.5 rounded-full bg-zinc-700" />
              <span className="w-1 h-1 rounded-full bg-[#ff9d31]" />
            </div>
            <div className="absolute bottom-3 inset-x-2.5 text-center bg-black/70 backdrop-blur-md py-1.5 px-2 rounded-xl border border-white/10 z-10">
              <span className="text-[9px] sm:text-xs font-urbanist font-extrabold text-white uppercase tracking-wider">01. Home & Feed</span>
            </div>
          </div>

          {/* Phone 2 — Inner Left */}
          <div className="group relative shrink-0 w-[165px] sm:w-[205px] lg:w-[245px] xl:w-[270px] aspect-[9/18.5] rounded-[2rem] sm:rounded-[2.4rem] bg-zinc-950 border-[3px] sm:border-[4px] border-zinc-800/80 overflow-hidden translate-y-2 -rotate-1 hover:rotate-0 hover:translate-y-0 transition-all duration-500">
            <img
              src="/project/pacexsports.webp"
              alt={`${project.title} screen 2`}
              className="w-full h-full object-cover filter saturate-[1.1] contrast-[1.05] group-hover:scale-105 transition-transform duration-700"
              onError={(e) => { e.currentTarget.src = "/project/pacexsports.webp"; }}
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/65 pointer-events-none" />
            <div className="absolute top-2 left-1/2 -translate-x-1/2 w-10 sm:w-14 h-2.5 sm:h-3 rounded-full bg-black/90 flex items-center justify-center gap-1 z-10">
              <span className="w-1.5 h-1.5 rounded-full bg-zinc-700" />
              <span className="w-1 h-1 rounded-full bg-[#ff9d31]" />
            </div>
            <div className="absolute top-6 inset-x-3.5 flex items-center justify-between z-10">
              <span className="text-[8px] sm:text-[10px] text-white font-bold">9:41</span>
              <div className="flex items-center gap-1">
                <Wifi className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-white" />
                <Battery className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-white" />
              </div>
            </div>
            <div className="absolute bottom-3 inset-x-2.5 text-center bg-black/70 backdrop-blur-md py-1.5 px-2 rounded-xl border border-white/10 z-10">
              <span className="text-[9px] sm:text-xs font-urbanist font-extrabold text-white uppercase tracking-wider">02. Live Episodes</span>
            </div>
          </div>

          {/* Phone 3 — Inner Right */}
          <div className="group relative shrink-0 w-[165px] sm:w-[205px] lg:w-[245px] xl:w-[270px] aspect-[9/18.5] rounded-[2rem] sm:rounded-[2.4rem] bg-zinc-950 border-[3px] sm:border-[4px] border-zinc-800/80 overflow-hidden -translate-y-2 rotate-1 hover:rotate-0 hover:translate-y-0 transition-all duration-500">
            <img
              src="/project/pacexsports.webp"
              alt={`${project.title} screen 3`}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              onError={(e) => { e.currentTarget.src = "/project/pacexsports.webp"; }}
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/65 pointer-events-none" />
            <div className="absolute top-2 left-1/2 -translate-x-1/2 w-10 sm:w-14 h-2.5 sm:h-3 rounded-full bg-black/90 flex items-center justify-center gap-1 z-10">
              <span className="w-1.5 h-1.5 rounded-full bg-zinc-700" />
              <span className="w-1 h-1 rounded-full bg-[#ff9d31]" />
            </div>
            <div className="absolute top-6 inset-x-3.5 flex items-center justify-between z-10">
              <span className="text-[8px] sm:text-[10px] text-white font-bold">9:41</span>
              <div className="flex items-center gap-1">
                <Wifi className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-white" />
                <Battery className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-white" />
              </div>
            </div>
            <div className="absolute bottom-3 inset-x-2.5 text-center bg-black/70 backdrop-blur-md py-1.5 px-2 rounded-xl border border-white/10 z-10">
              <span className="text-[9px] sm:text-xs font-urbanist font-extrabold text-white uppercase tracking-wider">03. User Profile</span>
            </div>
          </div>

          {/* Phone 4 — Outer Right */}
          <div className="group relative shrink-0 w-[145px] sm:w-[185px] lg:w-[220px] xl:w-[245px] aspect-[9/18.5] rounded-[2rem] sm:rounded-[2.4rem] bg-zinc-950 border-[3px] sm:border-[4px] border-zinc-800/80 overflow-hidden translate-y-6 rotate-3 hover:rotate-0 hover:translate-y-1 transition-all duration-500">
            <img
              src="/project/pacexsports.webp"
              alt={`${project.title} screen 4`}
              className="w-full h-full object-cover filter brightness-95 group-hover:scale-105 transition-transform duration-700"
              onError={(e) => { e.currentTarget.src = "/project/pacexsports.webp"; }}
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/25 via-transparent to-black/60 pointer-events-none" />
            <div className="absolute top-2 left-1/2 -translate-x-1/2 w-10 sm:w-14 h-2.5 sm:h-3 rounded-full bg-black/90 flex items-center justify-center gap-1 z-10">
              <span className="w-1.5 h-1.5 rounded-full bg-zinc-700" />
              <span className="w-1 h-1 rounded-full bg-[#ff9d31]" />
            </div>
            <div className="absolute bottom-3 inset-x-2.5 text-center bg-black/70 backdrop-blur-md py-1.5 px-2 rounded-xl border border-white/10 z-10">
              <span className="text-[9px] sm:text-xs font-urbanist font-extrabold text-white uppercase tracking-wider">04. App Settings</span>
            </div>
          </div>

        </div>
      </section>



      {/* ── PART 4: RELATED CASE STUDIES (RICH CREAM BG #f7f4ee) ── */}
      {relatedProjects.length > 0 && (
        <section className="relative bg-[#f7f4ee] text-zinc-900 py-16 sm:py-24 px-4 sm:px-8 lg:px-12 font-montserrat overflow-hidden">

          <div className="max-w-[1440px] mx-auto relative z-10 pt-4">
            <div className="flex items-center justify-between mb-12">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <span className="w-2 h-2 rounded-full bg-[#ff9d31] inline-block animate-pulse" />
                  <p className="font-montserrat text-[#ff9d31] text-[11px] sm:text-xs xl:text-sm font-semibold uppercase tracking-[0.18em]">
                    EXPLORE MORE WORK
                  </p>
                </div>
                <h3 className="font-urbanist font-bold text-[38px] lg:text-[44px] uppercase text-zinc-950">
                  Related <span className="brand-gradient-text">Case Studies</span>
                </h3>
              </div>

              <button onClick={() => onNavigate && onNavigate("work")} className="hidden sm:inline-flex items-center gap-2 text-sm font-semibold text-zinc-600 hover:text-[#ff9d31] transition-colors cursor-pointer">
                <span>View All Projects</span><ArrowUpRight className="w-4 h-4" />
              </button>
            </div>

            {/* Related Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
              {relatedProjects.map((relProj) => {
                const relSlug = relProj.slug || relProj.id;
                const relImg = relProj.image || relProj.heroImage || "/images/work_hero_bg.webp";
                const relClient = relProj.clientName || relProj.client || "ProbeySoft";
                return (
                  <div
                    key={relSlug}
                    onClick={() => navigate(`/work/${relSlug}`)}
                    className="group cursor-pointer flex flex-col relative"
                  >
                    {/* Image Container Div (Taller Height, Borderless, No Shadow) */}
                    <div className="relative w-full aspect-[4/3.1] rounded-3xl overflow-hidden bg-zinc-100 shadow-none transition-all duration-500">
                      
                      {/* Top Right Inverted Curve Cut Tag (Cream Color #f7f4ee) */}
                      <div className="absolute top-0 right-0 z-20 pointer-events-none">
                        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg" className="pointer-events-none absolute -left-[13.5px] top-0 z-10 text-[#f7f4ee]">
                          <path d="M 14 0 L 0 0 C 7.732 0 14 6.268 14 14 Z" fill="currentColor" />
                        </svg>
                        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg" className="pointer-events-none absolute right-0 -bottom-[13.5px] z-10 text-[#f7f4ee]">
                          <path d="M 14 0 L 14 14 C 14 6.268 7.732 0 0 0 Z" fill="currentColor" />
                        </svg>
                        <div className="bg-[#f7f4ee] text-zinc-950 font-urbanist font-extrabold text-[11px] uppercase tracking-wider h-[36px] w-[170px] sm:w-[180px] flex items-center justify-center rounded-bl-2xl px-2 truncate">
                          <span className="truncate">{relClient}</span>
                        </div>
                      </div>

                      {/* Main Image */}
                      <img
                        src={relImg}
                        alt={relProj.title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-40 group-hover:opacity-20 transition-opacity" />

                      {/* Bottom Left Inverted Curve Cut Tag (Cream Color #f7f4ee) */}
                      <div className="absolute bottom-0 left-0 z-20 pointer-events-none">
                        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg" className="pointer-events-none absolute left-0 -top-[13.5px] z-10 text-[#f7f4ee]">
                          <path d="M 0 14 L 0 0 C 0 7.732 6.268 14 14 14 Z" fill="currentColor" />
                        </svg>
                        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg" className="pointer-events-none absolute -right-[13.5px] bottom-0 z-10 text-[#f7f4ee]">
                          <path d="M 0 14 L 14 14 C 6.268 14 0 7.732 0 0 Z" fill="currentColor" />
                        </svg>
                        <div className="bg-[#f7f4ee] text-zinc-800 font-montserrat font-bold text-xs uppercase tracking-wider h-[34px] px-4 flex items-center justify-center rounded-tr-2xl">
                          <span>{relProj.industry || relProj.category || "Media & Entertainment"}</span>
                        </div>
                      </div>

                    </div>

                    {/* Heading directly below Image Div */}
                    <div className="pt-3.5 pb-1 px-1">
                      <h4 className="font-urbanist text-base sm:text-lg lg:text-[19px] font-bold uppercase text-zinc-950 leading-snug line-clamp-2 group-hover:brand-gradient-text transition-colors flex items-start justify-between gap-3">
                        <span className="flex-1">{relProj.title}</span>
                        <ArrowUpRight className="w-5 h-5 text-zinc-400 shrink-0 mt-0.5 group-hover:text-[#ff9d31] transition-colors" />
                      </h4>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* ── PART 5: REVIEWS & CONTACT ── */}
      <CustomerReviewSection />
      <ContactSection onNavigate={onNavigate} />
          </div>
        </div>
      </div>
    </MotionConfig>
  );
}
