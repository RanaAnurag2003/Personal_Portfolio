import React, { useState, useRef, useMemo, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence, MotionConfig } from "framer-motion";
import { ArrowUpRight, ArrowRight, ArrowDown, Search, X, Plus, Minus } from "lucide-react";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { BLOG_POSTS } from "../data/blogData";
import { api } from "../api/client";
import CustomerReviewSection from "../components/home/CustomerReviewSection";
import ContactSection from "../components/home/ContactSection";
import FaqSection from "../components/home/FaqSection";

gsap.registerPlugin(ScrollTrigger);

const EASE = [0.16, 1, 0.3, 1];

const heroIn = (delay) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, delay, ease: EASE },
});

// ── Reusable Apple-Grade Top Center Depth Cutout Header ──
function SectionDepthHeader({ bgClass = "bg-white", colorClass = "text-white fill-white" }) {
  return (
    <div className="flex relative w-full h-[56px] items-stretch pointer-events-none -mb-[1px] z-30">
      {/* Left Shoulder */}
      <div className={`flex-1 ${bgClass} h-[56px]`} />

      {/* Center Cutout Notch Container */}
      <div className="w-[735px] xl:w-[935px] max-w-[calc(100vw-225px)] h-[56px] flex items-stretch shrink-0">
        {/* Left Curve SVG: Continuous Horizontal Tangent at Y=0 */}
        <svg
          width="48"
          height="56"
          viewBox="0 0 48 56"
          fill="none"
          shapeRendering="geometricPrecision"
          xmlns="http://www.w3.org/2000/svg"
          className={`shrink-0 ${colorClass} border-none outline-none block`}
          aria-hidden="true"
        >
          <path
            d="M 0 0 L 0 56 L 48 56 L 44 56 C 32.954 56 24 47.046 24 36 L 24 26 C 24 12.745 13.255 0 0 0 Z"
            fill="currentColor"
          />
        </svg>

        {/* Center Transparent Dip */}
        <div className="flex-1 bg-transparent h-[56px]" />

        {/* Right Curve SVG: Continuous Horizontal Tangent at Y=0 */}
        <svg
          width="48"
          height="56"
          viewBox="0 0 48 56"
          fill="none"
          shapeRendering="geometricPrecision"
          xmlns="http://www.w3.org/2000/svg"
          className={`shrink-0 ${colorClass} border-none outline-none block`}
          aria-hidden="true"
        >
          <path
            d="M 48 0 L 48 56 L 0 56 L 4 56 C 15.046 56 24 47.046 24 36 L 24 26 C 24 12.745 34.745 0 48 0 Z"
            fill="currentColor"
          />
        </svg>
      </div>

      {/* Right Shoulder */}
      <div className={`flex-1 ${bgClass} h-[56px]`} />
    </div>
  );
}

export default function BlogPage({ onNavigate }) {
  const INITIAL_CARD_COUNT = 5;
  const [selectedCategory, setSelectedCategory] = useState("ALL");
  const [selectedServices, setSelectedServices] = useState([]);
  const [selectedIndustries, setSelectedIndustries] = useState([]);
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false);
  const [industryDropdownOpen, setIndustryDropdownOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeAccordion, setActiveAccordion] = useState(0);
  const [visibleCount, setVisibleCount] = useState(INITIAL_CARD_COUNT);

  // Reset pagination when any filter or search query changes
  useEffect(() => {
    setVisibleCount(INITIAL_CARD_COUNT);
  }, [selectedCategory, selectedServices, selectedIndustries, searchQuery]);

  const heroContainerRef = useRef(null);
  const heroWrapperRef = useRef(null);
  const heroCardRef = useRef(null);
  const heroCutoutRef = useRef(null);
  const videoRef = useRef(null);

  // Video playback speed (1.35x) and continuous loop
  useEffect(() => {
    const applySpeed = () => {
      if (videoRef.current) {
        videoRef.current.playbackRate = 1.35;
        if (videoRef.current.paused) {
          videoRef.current.play().catch(() => {});
        }
      }
    };
    applySpeed();
    const interval = setInterval(applySpeed, 800);
    return () => clearInterval(interval);
  }, []);

  // ── Lenis Momentum Smooth Scroll + GSAP ScrollTrigger Card Expansion ──
  useEffect(() => {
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

      // Expand hero card smoothly on scroll with 100% GPU acceleration (zero text shaking/fluctuation)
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
  }, []);

  // Exact Mellow Designs Top Category Pills
  const topCategories = [
    { label: "Business Design", catKey: "Business Design" },
    { label: "Website Design / Development", catKey: "Software & Web" },
    { label: "Ad Films", catKey: "Growth & Strategy" },
    { label: "Marketing Campaign", catKey: "Growth & Strategy" },
    { label: "Retail Design", catKey: "UI/UX & Design" },
    { label: "App Design", catKey: "Mobile Apps" },
    { label: "Brand Strategy", catKey: "Business Design" },
    { label: "AI & Engineering", catKey: "AI & Machine Learning" },
    { label: "Cloud & Systems", catKey: "Cloud & DevOps" },
  ];

  // Services Dropdown Options
  const servicesOptions = [
    "Software Engineering",
    "AI & Machine Learning",
    "Mobile App Development",
    "Cloud & DevOps",
    "UI/UX & Product Design",
    "Product Strategy",
  ];

  // Industry Dropdown Options
  const industryOptions = [
    "Enterprise SaaS",
    "E-Commerce & Retail",
    "Fintech & Banking",
    "Healthcare",
    "On-Demand & Logistics",
    "Mobile & Web Apps",
  ];

  const toggleService = (service) => {
    setSelectedServices((prev) =>
      prev.includes(service) ? prev.filter((s) => s !== service) : [...prev, service]
    );
  };

  const toggleIndustry = (ind) => {
    setSelectedIndustries((prev) =>
      prev.includes(ind) ? prev.filter((i) => i !== ind) : [...prev, ind]
    );
  };

  const [blogsState, setBlogsState] = useState([]);
  const [blogsLoading, setBlogsLoading] = useState(true);

  // Fetch blogs from backend API when filters change
  useEffect(() => {
    let isMounted = true;
    setBlogsLoading(true);

    const params = { limit: 100 };
    if (selectedCategory !== "ALL") {
      params.category = selectedCategory;
    }
    if (selectedIndustries.length > 0) {
      params.industry = selectedIndustries[0];
    }
    if (searchQuery.trim() !== "") {
      params.search = searchQuery.trim();
    }

    api.getBlogs(params)
      .then((res) => {
        if (isMounted) {
          const fetchedList = res?.data?.blogs || res?.blogs || (Array.isArray(res) ? res : null);
          if (fetchedList && fetchedList.length >= 0) {
            setBlogsState(fetchedList);
          }
        }
      })
      .catch((err) => {
        console.warn("API Error fetching blogs in BlogPage:", err.message);
      })
      .finally(() => {
        if (isMounted) setBlogsLoading(false);
      });

    return () => { isMounted = false; };
  }, [selectedCategory, selectedServices, selectedIndustries, searchQuery]);

  // Helper to clean WordPress HTML entities in text
  const decodeHtml = (str) => {
    if (!str) return "";
    return String(str)
      .replace(/&#8217;/g, "'")
      .replace(/&#8216;/g, "'")
      .replace(/&#8220;/g, '"')
      .replace(/&#8221;/g, '"')
      .replace(/&#8211;/g, "–")
      .replace(/&#8212;/g, "—")
      .replace(/&amp;/g, "&")
      .replace(/&#038;/g, "&")
      .replace(/&quot;/g, '"')
      .replace(/&#39;/g, "'")
      .replace(/&lt;/g, "<")
      .replace(/&gt;/g, ">")
      .replace(/&nbsp;/g, " ");
  };

  // Showcase Projects mapped directly from blogsState
  const showcaseProjects = useMemo(() => {
    const layoutConfigs = [
      // Block 1 - Row 1 (2 cards: 7 + 5 = 12)
      {
        colSpan: "lg:col-span-7",
        aspectRatio: "aspect-[16/9]",
        logoMark: (
          <div className="w-14 h-14 rounded-full border-2 border-white flex items-center justify-center text-white text-xl font-extrabold tracking-tighter shadow-2xl">
            <span className="translate-x-0.5">P</span>
          </div>
        ),
      },
      {
        colSpan: "lg:col-span-5",
        aspectRatio: "aspect-[16/10]",
        logoMark: (
          <div className="flex items-center gap-2 text-white text-2xl font-bold tracking-tight">
            <svg className="w-7 h-7 text-cyan-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polygon points="12 2 2 7 12 12 22 7 12 2" />
              <polyline points="2 17 12 22 22 17" />
              <polyline points="2 12 12 17 22 12" />
            </svg>
            <span>Titan</span>
          </div>
        ),
      },
      // Block 1 - Row 2 (3 cards: 4 + 4 + 4 = 12)
      {
        colSpan: "lg:col-span-4",
        aspectRatio: "aspect-[16/10]",
        logoMark: (
          <div className="text-black text-2xl font-black tracking-tighter">
            PROBEY AI
          </div>
        ),
      },
      {
        colSpan: "lg:col-span-4",
        aspectRatio: "aspect-[16/9]",
        logoMark: (
          <div className="text-white text-2xl font-extrabold tracking-tight flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-white inline-block animate-ping" />
            <span>Dispatch</span>
          </div>
        ),
      },
      {
        colSpan: "lg:col-span-4",
        aspectRatio: "aspect-[16/10]",
        logoMark: (
          <div className="text-indigo-950 text-xl font-extrabold tracking-wider uppercase font-mono">
            Probey Core
          </div>
        ),
      },
      // Block 2 - Row 3 (2 cards: 5 + 7 = 12)
      {
        colSpan: "lg:col-span-5",
        aspectRatio: "aspect-[16/10]",
        logoMark: (
          <div className="text-white text-2xl font-bold tracking-tight">
            Probey Cloud
          </div>
        ),
      },
      {
        colSpan: "lg:col-span-7",
        aspectRatio: "aspect-[16/9]",
      },
      // Block 2 - Row 4 (3 cards: 4 + 4 + 4 = 12)
      {
        colSpan: "lg:col-span-4",
        aspectRatio: "aspect-[16/10]",
      },
      {
        colSpan: "lg:col-span-4",
        aspectRatio: "aspect-[16/9]",
      },
      {
        colSpan: "lg:col-span-4",
        aspectRatio: "aspect-[16/10]",
      },
    ];

    return blogsState.filter((post) => {
      const matchesCategory =
        selectedCategory === "ALL" ||
        ((selectedCategory === "Business Design" || selectedCategory === "Brand Strategy") && (post.category.includes("Strategy") || post.category.includes("Design") || (post.tags && post.tags.some(t => /strategy|brand/i.test(t))))) ||
        ((selectedCategory === "Website Design / Development" || selectedCategory === "Software & Web") && (post.category.includes("Engineering") || post.category.includes("Web") || (post.tags && post.tags.some(t => /web|dev/i.test(t))))) ||
        ((selectedCategory === "AI & Engineering" || selectedCategory === "AI & Machine Learning") && (post.category.includes("AI") || (post.tags && post.tags.some(t => /ai|tool/i.test(t))))) ||
        ((selectedCategory === "App Design" || selectedCategory === "Mobile Apps") && (post.category.includes("Mobile") || (post.tags && post.tags.some(t => /app|mobile/i.test(t))))) ||
        ((selectedCategory === "Cloud & Systems" || selectedCategory === "Cloud & DevOps") && (post.category.includes("Cloud") || post.category.includes("DevOps"))) ||
        ((selectedCategory === "Retail Design" || selectedCategory === "UI/UX & Design") && (post.category.includes("UI/UX") || post.category.includes("Design"))) ||
        ((selectedCategory === "Ad Films" || selectedCategory === "Marketing Campaign" || selectedCategory === "Growth & Strategy") && (post.category.includes("Growth") || post.category.includes("Strategy") || post.category.includes("Marketing") || post.category.includes("PPC")));

      const matchesServices =
        selectedServices.length === 0 ||
        selectedServices.some((service) => {
          const sLower = service.toLowerCase();
          return (
            (post.category && post.category.toLowerCase().includes(sLower)) ||
            (post.tags && post.tags.some((t) => t.toLowerCase().includes(sLower))) ||
            (post.title && post.title.toLowerCase().includes(sLower))
          );
        });

      const matchesIndustry =
        selectedIndustries.length === 0 ||
        selectedIndustries.includes(post.industry);

      const matchesSearch =
        searchQuery.trim() === "" ||
        post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.subtitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (post.tags && post.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase())));

      return matchesCategory && matchesServices && matchesIndustry && matchesSearch;
    }).map((post, idx) => {
      // Map category to exact category bar labels from topCategories
      const getCategoryBarLabel = () => {
        const cat = (post.category || "").toLowerCase();
        const title = (post.title || "").toLowerCase();
        if (cat.includes("growth") || (cat.includes("strategy") && !title.includes("brand")) || title.includes("growth")) return "Growth & Strategy";
        if (cat.includes("ai") || title.includes("ai") || title.includes("machine learning")) return "AI & Engineering";
        if (title.includes("campaign") || title.includes("ugadi")) return "Marketing Campaign";
        if (cat.includes("mobile") || title.includes("mobile") || title.includes("app")) return "App Design";
        if (cat.includes("cloud") || cat.includes("devops") || title.includes("cloud") || title.includes("core")) return "Cloud & Systems";
        if (title.includes("brand") || cat.includes("brand")) return "Brand Strategy";
        if (title.includes("business") || cat.includes("business")) return "Business Design";
        if (title.includes("film") || title.includes("video") || title.includes("ad")) return "Ad Films";
        if (cat.includes("retail")) return "Retail Design";
        if (cat.includes("design") || cat.includes("ui") || cat.includes("ux")) return "Retail Design";
        if (cat.includes("web") || cat.includes("software") || cat.includes("engineering")) return "Website Design / Development";
        return post.category || "Growth & Strategy";
      };

      const displayCategory = getCategoryBarLabel();

      return {
        ...post,
        ...layoutConfigs[idx % layoutConfigs.length],
        displayCategory,
        tag: displayCategory.toUpperCase(),
      };
    });
  }, [blogsState, selectedCategory, selectedServices, selectedIndustries, searchQuery]);

  // Capabilities
  const capabilities = [
    {
      num: "01",
      title: "Software & Web Engineering",
      subtitle: "High-performance web applications, scalable APIs, and microservices engineered in React, Next.js, and Node.",
      tags: ["High-Performance Web", "React & Next.js", "Scalable APIs", "Full-Stack Architecture"],
    },
    {
      num: "02",
      title: "AI & Machine Learning Integration",
      subtitle: "Custom LLM integrations, vector database retrieval (RAG), streaming AI agents, and predictive analytics models.",
      tags: ["LLM Integration", "Vector Databases", "AI Agents", "Automated Workflows"],
    },
    {
      num: "03",
      title: "Mobile App Development",
      subtitle: "Cross-platform iOS and Android native applications built for zero downtime, real-time sync, and offline resilience.",
      tags: ["React Native", "Flutter Engine", "Real-Time Tracking", "Mobile UX"],
    },
    {
      num: "04",
      title: "Cloud Infrastructure & DevOps",
      subtitle: "Cloud native deployments on AWS & Azure with Kubernetes orchestration, CI/CD pipelines, and FinOps cost optimization.",
      tags: ["AWS & Azure", "Kubernetes", "CI/CD Automation", "Cloud Security"],
    },
    {
      num: "05",
      title: "UI/UX & Digital Product Design",
      subtitle: "Design systems, user experience research, interactive prototypes, and high-conversion enterprise interfaces.",
      tags: ["Design Systems", "UX Research", "SaaS Interface", "Interactive Prototypes"],
    },
  ];

  return (
    <div className="min-h-screen bg-[#f7f4ee] text-[#000000] font-sans selection:bg-[#F4784B] selection:text-white relative overflow-x-hidden">

      {/* ── 1. STICKY HERO SECTION (Scroll expansion container) ── */}
      <MotionConfig reducedMotion="user">
        <div ref={heroContainerRef} className="relative w-full h-[calc(100vh+100px)] bg-white">
          <div
            ref={heroWrapperRef}
            className="fixed top-0 left-0 w-full h-screen flex flex-col items-center justify-start overflow-hidden z-10 pointer-events-none"
            style={{ willChange: "transform", backfaceVisibility: "hidden" }}
          >
            <div
              ref={heroCardRef}
              className="relative flex items-center justify-center origin-center pointer-events-auto w-[calc(100%-24px)] h-[calc(100vh-84px)] mt-[68px]"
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
              <div className="absolute inset-0 overflow-hidden rounded-[inherit] bg-zinc-900 flex items-center justify-center">
                {/* Background Video */}
                <video
                  ref={videoRef}
                  src="/Hero Video/Hero_Video.mp4"
                  autoPlay
                  loop
                  muted
                  playsInline
                  onCanPlay={(e) => {
                    e.currentTarget.playbackRate = 1.35;
                  }}
                  onPlay={(e) => {
                    e.currentTarget.playbackRate = 1.35;
                  }}
                  className="absolute inset-0 h-full w-full object-cover object-center pointer-events-none"
                />

                {/* Left-side Black Fade Overlay for Text Readability */}
                <div className="absolute inset-y-0 left-0 w-full sm:w-[65%] lg:w-[55%] bg-gradient-to-r from-black/85 via-black/45 via-55% to-transparent pointer-events-none z-[1]" />

                {/* Copy Content (Hardware-accelerated layout layer to prevent subpixel text shaking) */}
                <div
                  className="relative z-10 w-full mx-auto max-w-8xl px-6 sm:px-12 lg:px-16 pointer-events-auto"
                  style={{
                    transform: "translate3d(0, 0, 0)",
                    backfaceVisibility: "hidden",
                    WebkitFontSmoothing: "antialiased",
                  }}
                >
                  <div className="max-w-xl py-12 sm:py-20 lg:py-28 font-montserrat">
                    <motion.div
                      {...heroIn(0.45)}
                      className="flex items-center gap-2 mb-2"
                    >
                      <span className="w-2 h-2 rounded-full bg-[#ff9d31] inline-block animate-pulse" aria-hidden="true" />
                      <p className="font-montserrat text-[#ff9d31] text-[14px] leading-[20px] font-semibold uppercase tracking-[0.15em]">
                        RESOURCES HUB
                      </p>
                    </motion.div>

                    <motion.h1
                      {...heroIn(0.58)}
                      className="mt-4 font-urbanist font-bold uppercase text-white text-2xl sm:text-3xl lg:text-[48px] leading-[50px] tracking-tight drop-shadow-[0_2px_12px_rgba(0,0,0,0.7)]"
                    >
                      Resources &amp; <span className="brand-gradient-text">Insights</span>.
                    </motion.h1>

                    <motion.p
                      {...heroIn(0.71)}
                      className="mt-4 sm:mt-5 max-w-md text-sm sm:text-[15px] leading-relaxed text-zinc-100 font-montserrat font-normal drop-shadow-[0_2px_8px_rgba(0,0,0,0.7)]"
                    >
                      Explore deep-dive engineering blueprints, AI architecture insights, and digital strategies built to scale.
                    </motion.p>

                    <motion.div
                      {...heroIn(0.84)}
                      className="mt-7 sm:mt-9 flex flex-wrap items-center gap-3"
                    >
                      <button
                        type="button"
                        onClick={() => {
                          document.getElementById("work-section")?.scrollIntoView({ behavior: "smooth" });
                        }}
                        className="btn-skew-fill btn-skew-fill-dark group !py-2.5 sm:!py-3 !px-5 sm:!px-6 text-xs sm:text-sm font-montserrat font-semibold cursor-pointer shadow-sm"
                      >
                        <span>Explore Articles</span>
                        <ArrowUpRight className="btn-arrow w-3.5 h-3.5 sm:w-4 sm:h-4" />
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          onNavigate && onNavigate("contact");
                        }}
                        className="btn-skew-fill btn-skew-fill-white group !py-2.5 sm:!py-3 !px-5 sm:!px-6 text-xs sm:text-sm font-montserrat font-semibold cursor-pointer shadow-sm"
                      >
                        <span>Contact Us</span>
                        <ArrowUpRight className="btn-arrow w-3.5 h-3.5 sm:w-4 sm:h-4" />
                      </button>
                    </motion.div>
                  </div>
                </div>
              </div>

              {/* Bottom-right white cut-out ramp (placed OUTSIDE clipped inner container so SVG overhangs cleanly with zero dark border seam) */}
              <div
                ref={heroCutoutRef}
                className="pointer-events-none absolute bottom-[-2px] right-[-2px] z-20 hidden sm:flex w-[38%] max-w-[520px] h-[56px] lg:h-[72px] xl:h-[84px]"
                aria-hidden="true"
              >
                <svg
                  viewBox="0 0 140 100"
                  preserveAspectRatio="none"
                  xmlns="http://www.w3.org/2000/svg"
                  shapeRendering="geometricPrecision"
                  className="h-full w-[78px] lg:w-[100px] xl:w-[118px] shrink-0 -mr-px text-white fill-white block border-none outline-none"
                >
                  <path d="M 0 100 C 70 100, 70 0, 140 0 L 140 100 Z" fill="currentColor" stroke="none" />
                </svg>

                <div className="h-full flex-1 bg-white" />
              </div>
            </div>
          </div>
        </div>
      </MotionConfig>

      {/* ── 2. CONTENT SECTION (Scrolls UP over Sticky Pinned Hero Card) ── */}
      <div className="relative z-20">
        {/* Top Asymmetric S-Curve Cutout Bar (S-curve transition into cream #f7f4ee, covering white curve 100%) */}
        <div className="w-full relative z-30 pointer-events-none -mb-px flex items-stretch justify-end h-[56px] lg:h-[72px] xl:h-[84px]">
          <div className="w-[38.5%] max-w-[525px] h-full flex items-stretch">
            {/* Smooth S-Curve SVG Transition in Cream (#f7f4ee) */}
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

            {/* Right Cream Shoulder */}
            <div className="h-full flex-1 bg-[#f7f4ee]" />
          </div>
        </div>

        <div
          id="work-section"
          className="w-full bg-[#f7f4ee] text-[#141414] pt-16 sm:pt-20 lg:pt-24 pb-0 relative z-30 scroll-mt-24 sm:scroll-mt-28"
        >
        <div className="max-w-[1840px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-16 pb-28 sm:pb-36 lg:pb-44">
          
          {/* Section Header: 2-Column Layout (1:1 Match to Image 1 About Page Style) */}
          <div className="w-full mb-8 sm:mb-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 xl:gap-20 items-start">
              {/* Left Column: Eyebrow pill + headline */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="lg:col-span-6"
              >
                <div className="flex items-center gap-2 mb-2">
                  <span className="w-2 h-2 rounded-full bg-[#ff9d31] inline-block animate-pulse" aria-hidden="true" />
                  <p className="font-montserrat text-[#ff9d31] text-[14px] leading-[20px] font-semibold uppercase tracking-[0.15em]">
                    OUR WORK &amp; RESULTS
                  </p>
                </div>

                <h2 className="mt-4 font-urbanist font-bold uppercase text-[#09090b] text-2xl sm:text-3xl lg:text-[38px] leading-[44px] tracking-normal">
                  Growing the numbers,{" "}
                  <span className="brand-gradient-text">while we grow</span>.
                </h2>
              </motion.div>

              {/* Right Column: Two body paragraphs (Aligned with left heading top line) */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.15 }}
                className="lg:col-span-6 flex flex-col gap-4 sm:gap-5 lg:pt-[34px]"
              >
                <p className="font-montserrat text-sm sm:text-[15px] leading-relaxed text-zinc-600 font-normal">
                  Explore our latest engineering blueprints, digital transformations, and industry case studies crafted by our core technical team.
                </p>
                <p className="font-montserrat text-sm sm:text-[15px] leading-relaxed text-zinc-600 font-normal">
                  From scalable cloud architectures to AI-driven products, discover real results and strategic insights shipped across global enterprises.
                </p>
              </motion.div>
            </div>
          </div>

          {/* Top Category Filter Pills Slider */}
          <div className="w-full overflow-x-auto no-scrollbar pb-1 mb-3">
            <div className="flex items-center justify-start xl:justify-center gap-2.5 sm:gap-3 w-max min-w-full px-1">
              {topCategories.map((item) => {
                const isActive = selectedCategory === item.label;
                return (
                  <button
                    key={item.label}
                    onClick={() => setSelectedCategory(isActive ? "ALL" : item.label)}
                    className={`px-4 sm:px-5 py-2 sm:py-2.5 rounded-full text-xs sm:text-sm font-medium transition-all duration-200 cursor-pointer whitespace-nowrap border ${
                      isActive
                        ? "bg-zinc-950 text-white border-zinc-950 scale-[1.02] shadow-sm"
                        : "bg-transparent text-zinc-700 border-zinc-300/80 hover:text-zinc-950 hover:border-zinc-900 hover:bg-black/5"
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Filter Controls Bar: All | Sort by Services ⁘ | Sort by Industry ⁘ | Search Input */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-zinc-200 mb-6 relative z-40">
            <div className="flex items-center gap-3 flex-wrap">
              {/* All Reset Pill */}
              <button
                onClick={() => {
                  setSelectedCategory("ALL");
                  setSelectedServices([]);
                  setSelectedIndustries([]);
                  setSearchQuery("");
                }}
                className={`px-4 py-1.5 rounded-full border text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                  selectedCategory === "ALL" && selectedServices.length === 0 && selectedIndustries.length === 0
                    ? "bg-zinc-950 text-white border-zinc-950"
                    : "bg-transparent text-zinc-700 border-zinc-300/80 hover:border-zinc-900 hover:text-zinc-950 hover:bg-black/5"
                }`}
              >
                All
              </button>

              {/* Sort by Services Pill Dropdown */}
              <div className="relative">
                <button
                  onClick={() => {
                    setServicesDropdownOpen(!servicesDropdownOpen);
                    setIndustryDropdownOpen(false);
                  }}
                  className={`px-4 py-1.5 rounded-full border text-xs sm:text-sm font-medium text-zinc-800 bg-transparent border-zinc-300/80 hover:border-zinc-900 hover:bg-black/5 transition-all flex items-center gap-2 cursor-pointer ${
                    selectedServices.length > 0 ? "ring-2 ring-zinc-950 border-zinc-950 bg-zinc-950 text-white" : ""
                  }`}
                >
                  <span>Sort by Services</span>
                  
                  {/* Up-Down Caret SVG Selector Icon */}
                  <svg className="w-3 h-3 text-current shrink-0" viewBox="0 0 16 16" fill="currentColor">
                    <path d="M8 2.5l3.5 4h-7L8 2.5zm0 11l-3.5-4h7l-3.5 4z" />
                  </svg>

                  {selectedServices.length > 0 && (
                    <span className="w-3.5 h-3.5 rounded-full bg-white text-zinc-950 text-[9px] flex items-center justify-center font-bold">
                      {selectedServices.length}
                    </span>
                  )}
                </button>

                {servicesDropdownOpen && (
                  <div className="absolute top-10 left-0 w-72 bg-white rounded-[16px] p-4 shadow-2xl border border-zinc-200 z-50 animate-in fade-in duration-200">
                    <div className="text-[11px] font-mono font-bold text-zinc-400 uppercase tracking-wider mb-3">
                      Select Services
                    </div>
                    <div className="space-y-1.5 max-h-72 overflow-y-auto no-scrollbar pr-1">
                      {servicesOptions.map((service) => {
                        const checked = selectedServices.includes(service);
                        return (
                          <div
                            key={service}
                            onClick={() => toggleService(service)}
                            className="flex items-center gap-3 p-2 rounded-lg hover:bg-zinc-100 cursor-pointer select-none transition-colors"
                          >
                            <input
                              type="checkbox"
                              checked={checked}
                              onChange={() => {}}
                              className="w-4 h-4 rounded border-zinc-400 text-zinc-900 focus:ring-zinc-900 cursor-pointer"
                            />
                            <span className="text-xs font-medium text-[#141414]">{service}</span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>

              {/* Sort by Industry Pill Dropdown */}
              <div className="relative">
                <button
                  onClick={() => {
                    setIndustryDropdownOpen(!industryDropdownOpen);
                    setServicesDropdownOpen(false);
                  }}
                  className={`px-4 py-1.5 rounded-full border text-xs sm:text-sm font-medium text-zinc-800 bg-transparent border-zinc-300/80 hover:border-zinc-900 hover:bg-black/5 transition-all flex items-center gap-2 cursor-pointer ${
                    selectedIndustries.length > 0 ? "ring-2 ring-zinc-950 border-zinc-950 bg-zinc-950 text-white" : ""
                  }`}
                >
                  <span>Sort by Industry</span>
                  
                  {/* Up-Down Caret SVG Selector Icon */}
                  <svg className="w-3 h-3 text-current shrink-0" viewBox="0 0 16 16" fill="currentColor">
                    <path d="M8 2.5l3.5 4h-7L8 2.5zm0 11l-3.5-4h7l-3.5 4z" />
                  </svg>

                  {selectedIndustries.length > 0 && (
                    <span className="w-3.5 h-3.5 rounded-full bg-white text-zinc-950 text-[9px] flex items-center justify-center font-bold">
                      {selectedIndustries.length}
                    </span>
                  )}
                </button>

                {industryDropdownOpen && (
                  <div className="absolute top-12 left-0 w-72 bg-white rounded-[16px] p-4 shadow-2xl border-none z-50 animate-in fade-in duration-200">
                    <div className="text-[11px] font-mono font-bold text-zinc-400 uppercase tracking-wider mb-3">
                      Select Industry
                    </div>
                    <div className="space-y-1.5 max-h-72 overflow-y-auto no-scrollbar pr-1">
                      {industryOptions.map((ind) => {
                        const checked = selectedIndustries.includes(ind);
                        return (
                          <div
                            key={ind}
                            onClick={() => toggleIndustry(ind)}
                            className="flex items-center gap-3 p-2 rounded-lg hover:bg-zinc-100 cursor-pointer select-none transition-colors"
                          >
                            <input
                              type="checkbox"
                              checked={checked}
                              onChange={() => {}}
                              className="w-4 h-4 rounded border-zinc-400 text-[#766FFF] focus:ring-[#766FFF] cursor-pointer"
                            />
                            <span className="text-xs font-medium text-[#141414]">{ind}</span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Search Input */}
            <div className="relative w-full sm:w-72">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search blogs..."
                className="w-full bg-white border-none shadow-sm rounded-full pl-10 pr-8 py-2.5 text-xs font-mono text-[#141414] placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-[#766FFF]/20 transition-all"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-black"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>

          {/* ══════════════════════════════════════════════════
              4. STAGGERED 2-COLUMN BLOG CARDS GRID (Matching Work Section Design)
          ══════════════════════════════════════════════════ */}
          <div id="work-showcase">
            <AnimatePresence mode="wait">
              {showcaseProjects.length > 0 ? (
                <>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-12 xl:gap-14 items-start">
                    {showcaseProjects.slice(0, visibleCount).map((project, idx) => (
                      <div
                        key={project.id || project.slug || idx}
                        className={`${project.colSpan || "lg:col-span-6"} md:col-span-1 col-span-1`}
                      >
                        <BlogCardItem project={project} index={idx} decodeHtml={decodeHtml} />
                      </div>
                    ))}
                  </div>

                  {/* ── Pagination Load More Button ── */}
                  {visibleCount < showcaseProjects.length && (
                    <div className="flex justify-center mt-12 sm:mt-16 mb-10 sm:mb-14">
                      <button
                        onClick={() => setVisibleCount((prev) => prev + 5)}
                        className="group inline-flex items-center gap-2.5 bg-[#141414] hover:bg-[#F4784B] text-white px-7 py-3.5 sm:px-8 sm:py-4 rounded-full text-xs sm:text-sm font-urbanist font-extrabold uppercase tracking-wider transition-all duration-300 shadow-md hover:shadow-xl cursor-pointer"
                      >
                        <span>LOAD MORE ARTICLES</span>
                        <ArrowDown className="w-4 h-4 transition-transform group-hover:translate-y-1 stroke-[2.5]" />
                      </button>
                    </div>
                  )}
                </>
              ) : (
                <div className="text-center py-20 bg-white shadow-sm rounded-[24px] border-none">
                  <h3 className="text-xl font-medium text-[#141414] mb-2">No matching blog posts found</h3>
                  <p className="text-sm text-zinc-500 mb-4">Try clearing some of your filters or search terms.</p>
                  <button
                    onClick={() => {
                      setSelectedCategory("ALL");
                      setSelectedServices([]);
                      setSelectedIndustries([]);
                      setSearchQuery("");
                    }}
                    className="group inline-flex items-center gap-2 bg-black hover:bg-zinc-800 text-white px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-200 cursor-pointer"
                  >
                    <span>Reset All Filters</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </button>
                </div>
              )}
            </AnimatePresence>
          </div>
        </div>

      </div>

      {/* ── Signature S-Curve Transition from Cream #f7f4ee into White #ffffff (Customer Stories Section) ── */}
      <div className="w-full relative z-30 pointer-events-none -mt-16 lg:-mt-24 flex items-stretch justify-start h-[56px] lg:h-[72px] xl:h-[84px]">
        <div className="w-[38.5%] max-w-[525px] h-full flex items-stretch">
          {/* Left White Shoulder */}
          <div className="h-full flex-1 bg-white" />

          {/* Smooth White S-Curve SVG Transition into Customer Stories Section */}
          <svg
            viewBox="0 0 140 100"
            preserveAspectRatio="none"
            xmlns="http://www.w3.org/2000/svg"
            className="h-full w-[84px] lg:w-[108px] xl:w-[126px] shrink-0 -ml-px text-white fill-white block border-none outline-none transform scale-x-[-1]"
            shapeRendering="geometricPrecision"
          >
            <path
              d="M 0 100 C 70 100, 70 0, 140 0 L 140 100 Z"
              fill="currentColor"
              stroke="none"
            />
          </svg>
        </div>
      </div>

      {/* ══════════════════════════════════════════════════
          7. CUSTOMER STORIES / REVIEWS SECTION
      ══════════════════════════════════════════════════ */}
      <div className="w-full relative z-30 bg-white">
        <CustomerReviewSection />
      </div>

      {/* ══════════════════════════════════════════════════
          8. CONSULTATION & CONTACT FORM SECTION (Matches Screenshot 2)
      ══════════════════════════════════════════════════ */}
      <div className="w-full relative z-30 bg-[#f7f4ee]">
        <ContactSection onNavigate={onNavigate} />
      </div>

      {/* ══════════════════════════════════════════════════
          9. FREQUENTLY ASKED QUESTIONS SECTION
      ══════════════════════════════════════════════════ */}
      <div className="w-full relative z-30 bg-[#f7f4ee]">
        <FaqSection category="General" onNavigate={onNavigate} />
      </div>

      {/* ══════════════════════════════════════════════════
          10. BIG 'LET'S EXPLORE WHAT'S NEXT' CTA BANNER
      ══════════════════════════════════════════════════ */}
      <div className="w-full bg-white pt-16 sm:pt-20 lg:pt-24 pb-20 sm:pb-28 relative z-30">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 relative z-50">
          <div className="bg-[#000000] text-white rounded-[28px] p-10 sm:p-16 text-center relative overflow-hidden shadow-2xl">
            <div className="max-w-3xl mx-auto relative z-10">
              <div className="flex items-center justify-center gap-2 mb-3">
                <span className="w-2 h-2 rounded-full bg-[#ff9d31] inline-block animate-pulse" aria-hidden="true" />
                <p className="font-montserrat text-[#ff9d31] text-[14px] leading-[20px] font-semibold uppercase tracking-[0.15em]">
                  COLLABORATE WITH PROBEY
                </p>
              </div>
              <h2 className="text-2xl sm:text-3xl lg:text-[38px] leading-[44px] font-urbanist font-bold uppercase tracking-normal text-white mb-6">
                Let&apos;s explore <span className="brand-gradient-text">what&apos;s next</span>.
              </h2>
              <p className="text-base sm:text-lg text-zinc-400 max-w-xl mx-auto mb-8 font-montserrat font-normal">
                Partner with our team of strategists, designers, and engineers to build systems that work today and scale tomorrow.
              </p>
              <a
                href="/contact"
                className="btn-skew-fill btn-skew-fill-white group inline-flex !py-2.5 sm:!py-3 !px-6 text-xs sm:text-sm font-montserrat font-semibold cursor-pointer shadow-sm no-underline"
              >
                <span>Let&apos;s collaborate</span>
                <ArrowRight className="btn-arrow h-3.5 w-3.5" />
              </a>
            </div>

            {/* ── Realistic Mountain Ranges Line Sketch (Full Uncropped Coverage, Peaks in Lower Portion) ── */}
            <img
              src="/images/mountain_range_sketch.webp"
              alt=""
              className="absolute inset-0 w-full h-full object-cover object-bottom pointer-events-none z-0 opacity-30 mix-blend-screen"
              aria-hidden="true"
            />
          </div>
        </div>
      </div>
      </div>
    </div>
  );
}

// ── INDIVIDUAL BLOG CARD ITEM COMPONENT ──
function BlogCardItem({ project, index, decodeHtml }) {
  const publishYear = project.publishDate
    ? (project.publishDate.match(/\d{4}/)?.[0] || "2026")
    : "2026";
  const authorName = typeof project.author === "object"
    ? project.author?.name || "Probey Team"
    : (project.author || "Probey Team");
  const coverImg = project.coverImage || project.image || "/images/blog_mobile_ux.webp";
  const categoryName = project.displayCategory || project.category || authorName;
  const industryName = project.industry || "";

  const notchTags = useMemo(() => {
    const list = [];
    if (categoryName) list.push(categoryName);
    if (industryName && industryName !== categoryName) list.push(industryName);
    if (list.length < 2 && Array.isArray(project.tags)) {
      project.tags.forEach((t) => {
        if (list.length < 2 && !list.includes(t)) {
          list.push(t);
        }
      });
    }
    return list;
  }, [categoryName, industryName, project.tags]);

  const aspectRatioClass = project.aspectRatio || "aspect-[16/10]";

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.6, delay: (index % 3) * 0.08, ease: [0.16, 1, 0.3, 1] }}
      className="w-full h-full"
    >
      <Link
        to={`/blogs/${project.slug}`}
        className="group relative flex flex-col no-underline cursor-pointer h-full"
      >
        {/* 1. Sleeker Compact Image Wrapper */}
        <div className={`relative w-full ${aspectRatioClass} rounded-2xl sm:rounded-3xl overflow-hidden bg-zinc-100`}>
          {/* Cover Image — smooth zoom on hover */}
          <img
            src={coverImg}
            alt={project.title}
            className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]"
            loading="lazy"
          />

          {/* Centered Logo Artwork if present */}
          {project.logoMark && (
            <div className="absolute inset-0 flex items-center justify-center z-10 pointer-events-none transition-transform duration-700 group-hover:scale-[1.06]">
              {project.logoMark}
            </div>
          )}

          {/* Notch 1: Top-Left Curved Cut Notch with Category & Industry Pills */}
          {notchTags.length > 0 && (
            <div className="absolute top-0 left-0 z-20 flex items-center gap-1.5 sm:gap-2 pr-3.5 sm:pr-4 pb-2.5 pt-2 pl-3.5 sm:pl-4 rounded-br-[20px] bg-[#f7f4ee] opacity-0 -translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 ease-out pointer-events-none group-hover:pointer-events-auto">
              <svg className="absolute top-0 -right-4 w-4 h-4 text-[#f7f4ee] fill-current stroke-none pointer-events-none" viewBox="0 0 16 16" shapeRendering="geometricPrecision">
                <path d="M16 0 C7.16344 0 0 7.16344 0 16 V0 H16 Z" />
              </svg>

              <svg className="absolute -bottom-4 left-0 w-4 h-4 text-[#f7f4ee] fill-current stroke-none pointer-events-none" viewBox="0 0 16 16" shapeRendering="geometricPrecision">
                <path d="M0 16 C0 7.16344 7.16344 0 16 0 H0 V16 Z" />
              </svg>

              {/* Category / Industry Pills inside Top-Left Notch */}
              {notchTags.map((tag, idx) => (
                <span
                  key={idx}
                  className="px-2.5 sm:px-3 py-0.5 sm:py-1 rounded-full bg-[#f7f4ee] text-zinc-800 text-[10px] sm:text-[11px] font-semibold tracking-tight whitespace-nowrap font-montserrat"
                >
                  {decodeHtml(tag)}
                </span>
              ))}
            </div>
          )}

          {/* Notch 2: Bottom-Right Curved Cut Notch with READ Button */}
          <div className="absolute bottom-0 right-0 z-20 flex items-center justify-center p-2 sm:p-2.5 rounded-tl-[24px] bg-[#f7f4ee] opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 ease-out pointer-events-none group-hover:pointer-events-auto">
            <svg className="absolute -top-4 right-0 w-4 h-4 text-[#f7f4ee] fill-current stroke-none pointer-events-none" viewBox="0 0 16 16">
              <path d="M16 0 C16 8.83656 8.83656 16 0 16 H16 V0 Z" />
            </svg>

            <svg className="absolute bottom-0 -left-4 w-4 h-4 text-[#f7f4ee] fill-current stroke-none pointer-events-none" viewBox="0 0 16 16">
              <path d="M0 16 C8.83656 16 16 8.83656 16 0 V16 H0 Z" />
            </svg>

            <div className="h-9 sm:h-10 px-4 sm:px-5 rounded-full bg-black text-white flex items-center gap-2.5 shadow-md transition-all duration-300 hover:bg-gradient-to-r hover:from-[#F4784B] hover:to-[#ff9d31] hover:scale-105 group/btn">
              <span className="text-xs sm:text-[13px] font-urbanist font-bold uppercase tracking-wider text-white">READ</span>
              <ArrowUpRight className="w-3.5 sm:w-4 h-3.5 sm:h-4 stroke-[2.25] text-white transition-transform duration-300 group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5" />
            </div>
          </div>

          {/* Soft dark gradient on hover */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
        </div>

        {/* 2. Meta Line */}
        <div className="mt-3 sm:mt-4 flex items-center gap-2 text-xs font-semibold tracking-wider text-zinc-500 uppercase font-montserrat">
          <span className="text-zinc-400 font-medium">{publishYear}</span>
          <span className="text-[#ff9d31] font-semibold">•</span>
          <span className="text-zinc-800 font-montserrat font-semibold tracking-wider">
            {decodeHtml(categoryName)}
          </span>
        </div>

        {/* 3. Title */}
        <h3 className="mt-1.5 font-urbanist font-bold uppercase text-lg sm:text-xl lg:text-[22px] text-zinc-900 leading-[1.3] tracking-tight group-hover:brand-gradient-text transition-all duration-300">
          {decodeHtml(project.title)}
        </h3>

        {/* 4. Subtitle / Excerpt */}
        {(project.subtitle || project.summary) && (
          <p className="mt-1.5 text-xs sm:text-sm text-zinc-600 leading-relaxed line-clamp-2 font-montserrat font-normal">
            {decodeHtml(project.subtitle || project.summary)}
          </p>
        )}
      </Link>
    </motion.div>
  );
}

