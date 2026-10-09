import React, { useState, useEffect, useRef } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { motion, MotionConfig } from "framer-motion";
import { ArrowUpRight, ArrowLeft, ChevronRight, MapPin } from "lucide-react";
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
  if (typeof data === 'string') return <p className={textClass}>{data}</p>;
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

/* ── Project Image Showcase ── */
function LaptopMockup({ image, alt }) {
  return (
    <div className="relative w-full font-montserrat">
      <div className="relative w-full overflow-hidden bg-white">
        <img
          src={image || "/images/work_hero_bg.webp"}
          alt={alt || "Project Display"}
          className="w-full h-auto object-cover block"
        />
      </div>
    </div>
  );
}


/* ── Challenge Image Card ── */
function BrowserWindowCard({ image, alt }) {
  return (
    <div className="group relative w-full rounded-2xl flex flex-col items-center justify-center min-h-[340px] sm:min-h-[400px] lg:min-h-[460px] transition-all duration-300 bg-transparent">
      {/* Screen Image */}
      <div className="relative w-full h-full flex items-center justify-center bg-transparent">
        <img
          src={image || "/images/work_hero_bg.webp"}
          alt={alt || "Challenge Preview"}
          className="w-full h-auto max-h-[480px] sm:max-h-[520px] lg:max-h-[560px] object-contain object-center group-hover:scale-[1.02] transition-transform duration-700 block"
        />
      </div>
    </div>
  );
}

export default function ProjectDetailPage() {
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
        console.warn(`[ProjectDetail] Backend lookup failed:`, err.message);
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

    if (slug) {
      loadProjectDetail();
    }
  }, [slug]);

  // Set tabbar document.title immediately on slug change and project load
  useEffect(() => {
    if (slug) {
      const formatted = slug.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
      document.title = `${formatted} | ProbeySoft`;
    }
  }, [slug]);

    useEffect(() => {
    if (!project) return;
    let pageTitle = project.seoTitle || project.seo?.metaTitle || '';
    if (!pageTitle || (pageTitle.includes('Gary Neville') && !project.title?.includes('Gary Neville') && !project.slug?.includes('gary-neville'))) {
      pageTitle = `${project.title || project.clientName || 'Case Study'} | ProbeySoft`;
    }
    document.title = pageTitle;
  }, [project, slug]);

  // ── Lenis Momentum Smooth Scroll + GSAP ScrollTrigger Card Expansion ──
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

  if (notFound || !project) {
    return <NotFoundPage />;
  }

  const clientName = project.clientName || project.client || "ProbeySoft";
  const year = project.year || "2024";
  const industry = project.industry || project.category || "Software & Tech";
  const serviceName = project.service || project.serviceCategory || "Web & Cloud Development";
  const workType = project.workType || "Public Case Study";
  const country = project.country || "United States";
  const HERO_DEFAULT_BG = "/images/work_hero_bg.webp";
  const heroBgImage = project.heroBgImage || project.heroImage || project.image || project.bgImage || HERO_DEFAULT_BG;
  const logoImage = project.logo || project.clientLogo;
  const mainLaptopImage = project.mainImage || project.deviceImage || "/images/blog_mobile_ux.webp";
  const mockImages = Array.isArray(project.mockImages) && project.mockImages.length > 0
    ? project.mockImages
    : ["/images/blog_mobile_ux.webp", "/images/blog_mobile_ux.webp", "/images/blog_mobile_ux.webp"];
  const approachImages = Array.isArray(project.approachImages) && project.approachImages.length > 0
    ? project.approachImages
    : ["/images/blog_mobile_ux.webp", "/images/blog_mobile_ux.webp"];
  
  const speedyTitle = (typeof project.speedySolutions === 'object' ? project.speedySolutions?.title : null) || project.speedyTitle || "Speedy Solutions";
  const speedyDescription = (typeof project.speedySolutions === 'object' ? project.speedySolutions?.description : null) || project.speedyDescription || "Our aim is a concise and efficient approach to resolving challenges or achieving business targets within a short time period. It emphasizes rapid execution, design precision, and high performance.";
  const speedyStat1Value = (typeof project.speedySolutions === 'object' ? project.speedySolutions?.stat1Value : null) || project.speedyStat1Value || "3 Weeks";
  const speedyStat1Label = (typeof project.speedySolutions === 'object' ? project.speedySolutions?.stat1Label : null) || project.speedyStat1Label || "Design & Architecture";
  const speedyStat2Value = (typeof project.speedySolutions === 'object' ? project.speedySolutions?.stat2Value : null) || project.speedyStat2Value || "3 Months";
  const speedyStat2Label = (typeof project.speedySolutions === 'object' ? project.speedySolutions?.stat2Label : null) || project.speedyStat2Label || "Full Web App Development";
  const tags = project.tags?.length ? project.tags : project.technologies?.length ? project.technologies : project.techStack || [];
  const metrics = project.metrics || [];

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
                {/* Background project image showcase */}
                <motion.img
                  src={heroBgImage}
                  alt={`${project.title} software showcase`}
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
                <div className="absolute bottom-10 right-[15%] w-[450px] h-[450px] rounded-full bg-[#ff9d31]/10 blur-[150px] pointer-events-none z-[1]" />

                {/* Background Year Overlay */}
                <div className="absolute right-4 sm:right-12 bottom-12 font-urbanist font-black text-[22vw] leading-none text-white/5 pointer-events-none select-none z-[1]" aria-hidden="true">
                  {year}
                </div>

                {/* Copy Content */}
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

                    {/* CTA Buttons */}
                    <motion.div
                      {...heroIn(0.82)}
                      className="mt-6 sm:mt-8 flex flex-wrap items-center gap-3.5 sm:gap-4 font-montserrat"
                    >
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-skew-fill btn-skew-fill-white group !py-3 sm:!py-3.5 !px-6 sm:!px-7 text-xs sm:text-sm font-montserrat font-semibold cursor-pointer shadow-md no-underline"
                        >
                          <span>Visit Live Website</span>
                          <ArrowUpRight className="btn-arrow w-3.5 h-3.5 sm:w-4 sm:h-4" />
                        </a>
                      )}
                      <button
                        onClick={() => onNavigate && onNavigate("contact")}
                        className="btn-skew-fill btn-skew-fill-dark group !py-3 sm:!py-3.5 !px-6 sm:!px-7 text-xs sm:text-sm font-montserrat font-semibold cursor-pointer shadow-md"
                      >
                        <span>Build Your Project</span>
                        <ArrowUpRight className="btn-arrow w-3.5 h-3.5 sm:w-4 sm:h-4" />
                      </button>
                    </motion.div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ── 2. POST-HERO CONTENT WRAPPER WITH S-CURVE TRANSITION ── */}
        <div className="relative z-20">
          {/* Top S-Curve Transition Bar into cream (#f7f4ee) */}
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

            {/* ── PART 2: HORIZONTAL PROJECT INFO BAR ── */}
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

                  {/* Right Column: CTA Button */}
                  <div className="lg:col-span-3 border-t lg:border-t-0 lg:border-l border-zinc-300/70 pt-6 lg:pt-0 lg:pl-8 flex items-center justify-start lg:justify-end">
                    <button
                      onClick={() => onNavigate && onNavigate("contact")}
                      className="btn-skew-fill btn-skew-fill-dark group w-full sm:w-auto !py-3.5 !px-7 text-xs sm:text-sm font-montserrat font-semibold cursor-pointer shadow-sm"
                    >
                      <span>Build Your Project</span>
                      <ArrowUpRight className="btn-arrow w-3.5 h-3.5 sm:w-4 sm:h-4" />
                    </button>
                  </div>

                </div>
              </div>
            </section>

            {/* ── PART 2B: FULL-WIDTH IMAGE SHOWCASE SECTION ── */}
            <section className="relative w-full bg-white p-0 text-zinc-900 font-montserrat overflow-hidden">
              <div className="relative z-10 w-full">
                <LaptopMockup image={mainLaptopImage} alt={`${project.title} Desktop View`} clientName={clientName} />
              </div>
            </section>

            {/* ── PART 3A: THE CHALLENGE SECTION (WHITE BG) ── */}
            <section className="relative w-full bg-white pt-16 sm:pt-20 pb-16 sm:pb-24 px-4 sm:px-8 lg:px-12 text-zinc-900 font-montserrat overflow-hidden">
              <div className="relative z-10 max-w-[1280px] mx-auto pt-2">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-14 items-center">
                  {/* LEFT: Text Copy */}
                  <div>
                    <h2 className="font-urbanist font-bold text-[38px] lg:text-[44px] uppercase tracking-tight text-zinc-950 mb-6">
                      THE <span className="brand-gradient-text">CHALLENGE</span>
                    </h2>
                    <div className="text-zinc-600 text-sm sm:text-base leading-relaxed font-montserrat font-normal">
                      {renderDynamicSection(
                        project.challenge || `${project.title} required engineering a scalable, high-performance web platform designed to streamline operations, optimize user workflows, and handle heavy user traffic with zero downtime.`,
                        "font-montserrat text-zinc-600 text-sm sm:text-base leading-relaxed"
                      )}
                    </div>
                  </div>

                  {/* RIGHT: Image 1 */}
                  <div className="w-full flex justify-center">
                    <BrowserWindowCard image={mockImages[0] || heroBgImage} alt={`${clientName} Challenge Preview`} />
                  </div>
                </div>
              </div>
            </section>

            {/* ── SPEEDY SOLUTIONS STAT BANNER (WHITE BG) ── */}
            <section className="relative w-full bg-white pb-16 sm:pb-20 px-4 sm:px-8 lg:px-12">
              <div className="max-w-[1280px] mx-auto">
                <div className="relative rounded-2xl bg-gradient-to-r from-[#fde6da] via-[#fcdad0] to-[#facfc3] p-6 sm:p-8 text-zinc-900 overflow-hidden">
                  <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                    <div className="max-w-xl space-y-2">
                      <h3 className="font-urbanist font-extrabold text-xl sm:text-2xl text-zinc-950">
                        {speedyTitle}
                      </h3>
                      <p className="font-montserrat text-zinc-700 text-xs sm:text-sm leading-relaxed">
                        {speedyDescription}
                      </p>
                    </div>
                    <div className="flex items-center gap-8 sm:gap-12 shrink-0 border-t lg:border-t-0 lg:border-l border-[#f2b9a5]/70 pt-4 lg:pt-0 lg:pl-8">
                      <div>
                        <p className="font-urbanist font-black text-2xl sm:text-3xl lg:text-4xl text-zinc-950 tracking-tight">{speedyStat1Value}</p>
                        <p className="font-montserrat text-zinc-700 text-xs font-medium mt-0.5">{speedyStat1Label}</p>
                      </div>
                      <div>
                        <p className="font-urbanist font-black text-2xl sm:text-3xl lg:text-4xl text-zinc-950 tracking-tight">{speedyStat2Value}</p>
                        <p className="font-montserrat text-zinc-700 text-xs font-medium mt-0.5">{speedyStat2Label}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* ── PART 3B: OUR APPROACH SECTION (CREAM BG) ── */}
            <section className="relative w-full bg-[#f7f4ee] pt-16 sm:pt-20 pb-16 sm:pb-24 px-4 sm:px-8 lg:px-12 text-zinc-900 font-montserrat overflow-hidden">
              <div className="max-w-[1280px] mx-auto pt-2">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-14 items-center">
                  {/* LEFT: Image 2 */}
                  <div className="w-full flex justify-center order-2 lg:order-1">
                    <BrowserWindowCard image={mockImages[1] || heroBgImage} alt={`${clientName} Approach Preview`} />
                  </div>

                  {/* RIGHT: Text Copy */}
                  <div className="order-1 lg:order-2">
                    <h3 className="font-urbanist font-bold text-[38px] lg:text-[44px] text-zinc-950 uppercase tracking-tight mb-6">
                      OUR <span className="brand-gradient-text">APPROACH</span>
                    </h3>
                    <div className="space-y-5 font-montserrat text-zinc-600 text-sm sm:text-base leading-relaxed font-normal">
                      {renderDynamicSection(
                        project.fullStory || project.story || project.approach || `We began with an in-depth discovery phase — mapping out system architecture, key user journeys, and technical bottlenecks. From there, we re-engineered the product experience around speed, intuitive navigation, and clean responsive layouts.

Our cross-functional team translated these requirements into a modular design system and robust frontend architecture — enabling ${project.title || "the platform"} to scale effortlessly.`,
                        "font-montserrat text-zinc-600 text-sm sm:text-base leading-relaxed"
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* ── PART 3C: OUR SOLUTIONS SECTION (WHITE BG) ── */}
            <section className="relative w-full bg-white pt-16 sm:pt-20 pb-16 sm:pb-24 px-4 sm:px-8 lg:px-12 text-zinc-900 font-montserrat overflow-hidden">
              <div className="max-w-[1280px] mx-auto pt-2">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-14 items-center">
                  {/* LEFT: Text Copy */}
                  <div>
                    <h2 className="font-urbanist font-bold text-[38px] lg:text-[44px] uppercase tracking-tight text-zinc-950 mb-6">
                      OUR <span className="brand-gradient-text">SOLUTIONS</span>
                    </h2>
                    <div className="space-y-5 font-montserrat text-zinc-600 text-sm sm:text-base leading-relaxed font-normal">
                      {renderDynamicSection(
                        project.solution || project.impactOverview || `A patient-focused digital healthcare platform was structured around clear service discovery, straightforward booking journeys and accessible information for home-based medical care. The experience brings together doctors, nurses, physiotherapists, trained attendants, diagnostics, elder care, critical care and other healthcare services within one digital ecosystem.`,
                        "font-montserrat text-zinc-600 text-sm sm:text-base leading-relaxed"
                      )}
                    </div>
                  </div>

                  {/* RIGHT: Image 3 */}
                  <div className="w-full flex justify-center">
                    <BrowserWindowCard image={mockImages[2] || heroBgImage} alt={`${clientName} Solutions Preview`} />
                  </div>
                </div>
              </div>
            </section>

            {/* ── THE IMPACT SECTION (CREAM BG) ── */}
            <section className="relative w-full bg-[#f7f4ee] pt-16 sm:pt-20 pb-16 sm:pb-24 px-4 sm:px-8 lg:px-12 font-montserrat overflow-hidden">
              <div className="max-w-[1280px] mx-auto pt-2">
                <h2 className="font-urbanist font-bold text-[38px] lg:text-[44px] uppercase tracking-tight text-zinc-950 mb-10">
                  THE <span className="brand-gradient-text">IMPACT</span>
                </h2>

                {/* Numbered Impact List Rowwise with Dividers */}
                <div className="divide-y divide-zinc-300/80 border-t border-b border-zinc-300/80">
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
                    <div key={item.num} className="py-6 sm:py-7 flex items-center gap-4 sm:gap-6 lg:gap-8 group">
                      <span className="font-urbanist font-black text-4xl sm:text-5xl lg:text-6xl text-[#ff9d31] shrink-0 leading-none min-w-[70px] sm:min-w-[95px] lg:min-w-[115px] text-left">
                        {item.num}.
                      </span>
                      <p className="flex-1 font-montserrat text-sm sm:text-base text-zinc-700 leading-relaxed font-normal group-hover:text-zinc-950 transition-colors">
                        {item.text}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* ── PROJECT RESULTS SECTION (WHITE BG) ── */}
            <section className="relative w-full bg-white pt-16 sm:pt-20 pb-16 sm:pb-24 px-4 sm:px-8 lg:px-12 font-montserrat overflow-hidden">
              <div className="max-w-[1280px] mx-auto pt-2">
                <h2 className="font-urbanist font-bold text-[38px] lg:text-[44px] uppercase tracking-tight text-zinc-950 mb-8 sm:mb-12">
                  PROJECT <span className="brand-gradient-text">RESULTS</span>
                </h2>

                <div className="divide-y divide-zinc-200">
                  {[
                    {
                      label: metrics[0]?.label || "Active Platform Users",
                      description: `The platform successfully converted casual visitors into active long-term users, strengthening overall audience engagement for ${project.title || "the app"}.`,
                      value: metrics[0]?.value || "180k+",
                    },
                    {
                      label: metrics[1]?.label || "Increase in User Engagement",
                      description: "A streamlined digital experience and clearer navigation drove a meaningful lift in user interaction and conversion rates.",
                      value: metrics[1]?.value || "60%",
                    },
                    {
                      label: metrics[2]?.label || "System Uptime & Reliability",
                      description: `Immediate positive user response validated the new architecture and eliminated performance bottlenecks for ${project.title || "the platform"}.`,
                      value: metrics[2]?.value || "99.9%",
                    },
                  ].map((item, i) => (
                    <div key={i} className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-12 items-center py-7 sm:py-8 group">
                      <div>
                        <h3 className="font-urbanist font-extrabold text-base sm:text-lg lg:text-xl uppercase text-zinc-950 mb-1.5 group-hover:brand-gradient-text transition-colors duration-300">
                          {item.label}
                        </h3>
                        <p className="font-montserrat text-xs sm:text-sm text-zinc-600 leading-relaxed max-w-md font-normal">
                          {item.description}
                        </p>
                      </div>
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

            {/* ── PART 5: RELATED PROJECTS (CREAM BG) ── */}
            {relatedProjects.length > 0 && (
              <section className="relative w-full bg-[#f7f4ee] py-16 sm:py-24 px-4 sm:px-8 lg:px-12">
                <div className="max-w-[1440px] mx-auto">
                  <div className="flex items-center justify-between mb-12">
                    <div>
                      <p className="text-xs sm:text-sm font-semibold text-[#ff9d31] uppercase tracking-wider mb-2 font-montserrat">More Work</p>
                      <h3 className="font-urbanist font-bold text-3xl sm:text-4xl text-zinc-950 uppercase tracking-tight">
                        Related <span className="brand-gradient-text">Case Studies</span>
                      </h3>
                    </div>
                    <button onClick={() => onNavigate && onNavigate("work")} className="hidden sm:inline-flex items-center gap-2 text-sm font-bold text-zinc-600 hover:text-[#ff9d31] transition-colors cursor-pointer uppercase tracking-wider">
                      <span>View All</span><ArrowUpRight className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {relatedProjects.map((relProj) => {
                      const relSlug = relProj.slug || relProj.id;
                      const relImg = relProj.image || relProj.heroImage || "/images/work_hero_bg.webp";
                      const categoryText = relProj.industry || relProj.category || "Case Study";
                      return (
                        <div key={relSlug} onClick={() => navigate(`/work/${relSlug}`)} className="group cursor-pointer flex flex-col">
                          <div className="relative aspect-[1.18/1] w-full rounded-3xl overflow-hidden bg-zinc-100">
                            <img src={relImg} alt={relProj.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                            <div className="absolute top-3 right-3 z-10 px-3 py-1 rounded-full bg-black/60 backdrop-blur-md text-white text-[10px] font-bold uppercase tracking-wider">
                              {categoryText}
                            </div>
                          </div>
                          <div className="pt-3.5 pb-1 px-1">
                            <h4 className="font-urbanist text-base sm:text-lg font-bold uppercase text-zinc-950 leading-snug line-clamp-2 group-hover:brand-gradient-text transition-colors flex items-start justify-between gap-3">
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

            {/* ── PART 6: REVIEWS & CONTACT ── */}
            <CustomerReviewSection />
            <ContactSection onNavigate={onNavigate} />

          </div>
        </div>
      </div>
    </MotionConfig>
  );
}

