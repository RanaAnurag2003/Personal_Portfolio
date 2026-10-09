import React, { useState, useEffect, useMemo } from "react";
import { ArrowUpRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { api } from "../../api/client";

// Mapping of Industry Slugs to Category-Specific Projects and Clean Professional URLs
const CATEGORY_PROJECTS_MAP = {
  healthcare: {
    eyebrow: "MORE PROJECTS",
    title: "Explore more ",
    titleAccent: "projects",
    titleSuffix: ".",
    viewAllLabel: "View All Projects",
    workFilter: "Health & Wellness",
    workUrl: "/work?industry=healthcare",
    projects: [
      {
        id: "portea-healthcare",
        slug: "portea-healthcare",
        title: "Transforming Healthcare with Portea's Digital Platform",
        desc: "Comprehensive home healthcare platform connecting patients with doctors & diagnostics.",
        image: "/images/blog_mobile_ux.webp",
        detailUrl: "/work/portea-healthcare",
      },
      {
        id: "kove-minds",
        slug: "kove-minds",
        title: "Modernising Mental Healthcare with Kove Minds",
        desc: "Patient-focused digital therapy & mental health assessment portal for families.",
        image: "/project/celestiqbeauty.webp",
        detailUrl: "/work/kove-minds",
      },
      {
        id: "clinical-partners",
        slug: "clinical-partners",
        title: "Clinical Partners – Digital Mental Healthcare",
        desc: "Specialist psychiatry, therapy & neurodevelopmental care platform.",
        image: "/images/contact_meeting_bg.webp",
        detailUrl: "/work/clinical-partners",
      },
    ],
  },
  fintech: {
    eyebrow: "MORE PROJECTS",
    title: "Explore more ",
    titleAccent: "projects",
    titleSuffix: ".",
    viewAllLabel: "View All Projects",
    workFilter: "SaaS & Analytics",
    workUrl: "/work?industry=fintech",
    projects: [
      {
        id: "kuro-wealth",
        slug: "kuro-wealth",
        title: "Kuro Institutional Wealth Management",
        desc: "Institutional wealth portal with real-time portfolio tracking & automated compliance.",
        image: "/project/onedash.webp",
        detailUrl: "/work/kuro-wealth",
      },
      {
        id: "onedash-saas",
        slug: "onedash-saas",
        title: "OneDash Analytics Command Center",
        desc: "Enterprise analytics command center with AI automated reporting pipelines.",
        image: "/project/onedash.webp",
        detailUrl: "/work/onedash-saas",
      },
      {
        id: "lumina-cloud",
        slug: "lumina-cloud",
        title: "Lumina Zero-Trust Cloud Platform",
        desc: "Enterprise threat monitoring dashboard with automated incident response playbooks.",
        image: "/project/induspromptlegal.webp",
        detailUrl: "/work/lumina-cloud",
      },
    ],
  },
  banking: {
    eyebrow: "MORE PROJECTS",
    title: "Explore more ",
    titleAccent: "projects",
    titleSuffix: ".",
    viewAllLabel: "View All Projects",
    workFilter: "SaaS & Analytics",
    workUrl: "/work?industry=fintech",
    projects: [
      {
        id: "kuro-wealth",
        slug: "kuro-wealth",
        title: "Kuro Institutional Wealth Management",
        desc: "Institutional wealth portal with real-time portfolio tracking & automated compliance.",
        image: "/project/onedash.webp",
        detailUrl: "/work/kuro-wealth",
      },
      {
        id: "onedash-saas",
        slug: "onedash-saas",
        title: "OneDash Analytics Command Center",
        desc: "Enterprise analytics command center with AI automated reporting pipelines.",
        image: "/project/onedash.webp",
        detailUrl: "/work/onedash-saas",
      },
    ],
  },
  ecommerce: {
    eyebrow: "MORE PROJECTS",
    title: "Explore more ",
    titleAccent: "projects",
    titleSuffix: ".",
    viewAllLabel: "View All Projects",
    workFilter: "Beauty & Luxury",
    workUrl: "/work?industry=beauty-luxury",
    projects: [
      {
        id: "celestiq-beauty",
        slug: "celestiq-beauty",
        title: "Celestiq Luxury Headless Storefront",
        desc: "Ultra-luxury headless e-commerce store with custom 3D product previews.",
        image: "/project/celestiqbeauty.webp",
        detailUrl: "/work/celestiq-beauty",
      },
      {
        id: "goodbelly-ecosystem",
        slug: "goodbelly-ecosystem",
        title: "GoodBelly Multi-Terminal POS & Store",
        desc: "Integrated table ordering, kitchen display system (KDS) & inventory tracker.",
        image: "/images/goodbelly_dashboard_mockup.webp",
        detailUrl: "/work/goodbelly-ecosystem",
      },
    ],
  },
  retail: {
    eyebrow: "MORE PROJECTS",
    title: "Explore more ",
    titleAccent: "projects",
    titleSuffix: ".",
    viewAllLabel: "View All Projects",
    workFilter: "Beauty & Luxury",
    workUrl: "/work?industry=beauty-luxury",
    projects: [
      {
        id: "celestiq-beauty",
        slug: "celestiq-beauty",
        title: "Celestiq Luxury Headless Storefront",
        desc: "Ultra-luxury headless e-commerce store with custom 3D product previews.",
        image: "/project/celestiqbeauty.webp",
        detailUrl: "/work/celestiq-beauty",
      },
      {
        id: "goodbelly-ecosystem",
        slug: "goodbelly-ecosystem",
        title: "GoodBelly Multi-Terminal POS & Store",
        desc: "Integrated table ordering, kitchen display system (KDS) & inventory tracker.",
        image: "/images/goodbelly_dashboard_mockup.webp",
        detailUrl: "/work/goodbelly-ecosystem",
      },
    ],
  },
  automotive: {
    eyebrow: "MORE PROJECTS",
    title: "Explore more ",
    titleAccent: "projects",
    titleSuffix: ".",
    viewAllLabel: "View All Projects",
    workFilter: "Automotive & EV",
    workUrl: "/work?industry=automotive",
    projects: [
      {
        id: "vanguard-mobility",
        slug: "vanguard-mobility",
        title: "Vanguard EV Digital Showroom",
        desc: "Complete brand strategy & interactive 3D showroom for electric vehicles.",
        image: "/images/food_delivery_card.webp",
        detailUrl: "/work/vanguard-mobility",
      },
      {
        id: "velocita-ev",
        slug: "velocita-ev",
        title: "Velocita EV Telemetry Dashboard",
        desc: "Connected vehicle cockpit app delivering real-time battery analytics.",
        image: "/project/celestiqbeauty.webp",
        detailUrl: "/work/velocita-ev",
      },
    ],
  },
  sports: {
    eyebrow: "MORE PROJECTS",
    title: "Explore more ",
    titleAccent: "projects",
    titleSuffix: ".",
    viewAllLabel: "View All Projects",
    workFilter: "Sports & Fitness",
    workUrl: "/work?industry=sports",
    projects: [
      {
        id: "pacex-sports",
        slug: "pacex-sports",
        title: "PaceX Performance Tracking App",
        desc: "Cross-platform mobile application & web dashboard for endurance athletes.",
        image: "/project/pacexsports.webp",
        detailUrl: "/work/pacex-sports",
      },
    ],
  },
  legal: {
    eyebrow: "MORE PROJECTS",
    title: "Explore more ",
    titleAccent: "projects",
    titleSuffix: ".",
    viewAllLabel: "View All Projects",
    workFilter: "Legal Tech",
    workUrl: "/work?industry=legal",
    projects: [
      {
        id: "indusprompt-legal",
        slug: "indusprompt-legal",
        title: "IndusPrompt Legal AI Suite",
        desc: "Secure enterprise AI contract analyzer & automated summary suite.",
        image: "/project/induspromptlegal.webp",
        detailUrl: "/work/indusprompt-legal",
      },
    ],
  },
  media: {
    eyebrow: "MORE PROJECTS",
    title: "Explore more ",
    titleAccent: "projects",
    titleSuffix: ".",
    viewAllLabel: "View All Projects",
    workFilter: "Media & Entertainment",
    workUrl: "/work?industry=media",
    projects: [
      {
        id: "gary-neville",
        slug: "gary-neville",
        title: "Gary Neville Digital Media Platform",
        desc: "High-impact digital architecture & media platform built for high traffic.",
        image: "/images/work_hero_bg.webp",
        detailUrl: "/work/gary-neville",
      },
    ],
  },
};

export default function ExploreMoreProjectsSection({
  id = "explore-more-projects",
  currentSlug = "healthcare",
  eyebrow: customEyebrow,
  title: customTitle,
  titleAccent: customTitleAccent,
  titleSuffix: customTitleSuffix,
  viewAllLabel: customViewAllLabel,
  items: customItems,
  onNavigate,
}) {
  const navigate = useNavigate();
  const [backendProjects, setBackendProjects] = useState([]);

  // Fetch real projects dynamically from Backend REST API
  useEffect(() => {
    let isMounted = true;
    async function fetchBackendProjects() {
      try {
        const res = await api.getProjects({ limit: 50 });
        const list = res?.projects || (Array.isArray(res) ? res : res?.data || null);
        if (isMounted && Array.isArray(list) && list.length > 0) {
          setBackendProjects(list);
        }
      } catch (err) {
        console.warn("[ExploreMoreProjects] Backend projects fetch notice:", err.message);
      }
    }
    fetchBackendProjects();
    return () => { isMounted = false; };
  }, []);

  // Resolve category configuration based on currentSlug
  const categoryConfig = useMemo(() => {
    const slugLower = (currentSlug || "healthcare").toLowerCase().trim();
    if (CATEGORY_PROJECTS_MAP[slugLower]) return CATEGORY_PROJECTS_MAP[slugLower];

    for (const [key, val] of Object.entries(CATEGORY_PROJECTS_MAP)) {
      if (slugLower.includes(key) || key.includes(slugLower)) return val;
    }

    return CATEGORY_PROJECTS_MAP.healthcare;
  }, [currentSlug]);

  const eyebrow = customEyebrow || categoryConfig.eyebrow;
  const title = customTitle || categoryConfig.title;
  const titleAccent = customTitleAccent || categoryConfig.titleAccent;
  const titleSuffix = customTitleSuffix || categoryConfig.titleSuffix;
  const viewAllLabel = customViewAllLabel || categoryConfig.viewAllLabel;

  // Build 3 display cards: from Backend DB projects if matched, else static category fallbacks
  const displayItems = useMemo(() => {
    if (customItems && customItems.length > 0) return customItems;

    const slugLower = (currentSlug || "healthcare").toLowerCase().trim();

    if (backendProjects && backendProjects.length > 0) {
      const filtered = backendProjects.filter((p) => {
        const ind = (p.industry || p.category || "").toLowerCase();
        if (slugLower.includes("health")) {
          return ind.includes("health") || ind.includes("med") || ind.includes("well");
        }
        if (slugLower.includes("fintech") || slugLower.includes("bank")) {
          return ind.includes("fintech") || ind.includes("bank") || ind.includes("saas");
        }
        if (slugLower.includes("food") || slugLower.includes("hosp")) {
          return ind.includes("food") || ind.includes("hosp");
        }
        if (slugLower.includes("auto") || slugLower.includes("ev")) {
          return ind.includes("auto") || ind.includes("ev") || ind.includes("car");
        }
        if (slugLower.includes("sport") || slugLower.includes("fit")) {
          return ind.includes("sport") || ind.includes("fit");
        }
        if (slugLower.includes("legal")) {
          return ind.includes("legal");
        }
        if (slugLower.includes("media") || slugLower.includes("ent")) {
          return ind.includes("media") || ind.includes("ent");
        }
        return ind.includes(slugLower);
      });

      if (filtered.length > 0) {
        return filtered.slice(0, 3).map((p) => {
          const projectSlug = p.slug || p.id || p._id;
          return {
            id: projectSlug,
            slug: projectSlug,
            title: p.title || p.name || "Featured Project",
            desc: p.summary || p.description || p.desc || "",
            image: p.cardImage || p.image || p.heroImage || p.bgImage || p.thumbnailUrl || p.thumbnail || "/images/blog_mobile_ux.webp",
            year: p.year || "2024",
            clientName: p.clientName || p.client || "",
            detailUrl: `/work/${projectSlug}`,
          };
        });
      }
    }

    return categoryConfig.projects;
  }, [customItems, backendProjects, currentSlug, categoryConfig]);

  // Handle clicking ANY project card -> takes user directly to project detail page
  const handleCardClick = (item) => {
    const target = item.detailUrl || (item.slug ? `/work/${item.slug}` : categoryConfig.workUrl);
    if (onNavigate) {
      onNavigate(target);
    } else {
      navigate(target);
    }
  };

  // Handle clicking View All Projects button -> takes user to professional URL /work?industry=healthcare
  const handleViewAllClick = () => {
    const target = categoryConfig.workUrl;
    if (onNavigate) {
      onNavigate(target);
    } else {
      navigate(target);
    }
  };

  return (
    <section
      id={id}
      className="relative overflow-hidden w-full bg-[#f7f4ee] pt-16 sm:pt-20 lg:pt-24 pb-20 sm:pb-28"
    >
      {/* ── Top Inverted Curve Cut (Matching Navbar Center Tab Dimensions & Curvature) ── */}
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

        {/* Central Cutout Body */}
        <div
          className="w-full h-[54px] bg-white"
          style={{
            borderBottomLeftRadius: "16px",
            borderBottomRightRadius: "16px",
          }}
        />
      </div>

      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12 relative z-10">
        {/* Header row: eyebrow + heading left, link right */}
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between mb-10 sm:mb-12 gap-4 pb-6 border-b border-black/10">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="w-2 h-2 rounded-full bg-[#ff9d31] inline-block animate-pulse" />
              <p className="font-montserrat text-[#ff9d31] text-xs sm:text-sm font-semibold uppercase tracking-[0.15em]">
                {eyebrow}
              </p>
            </div>
            <h2 className="uppercase font-urbanist font-bold text-zinc-950 text-2xl sm:text-3xl lg:text-[38px] leading-[44px]">
              {title}<span className="brand-gradient-text">{titleAccent}</span>{titleSuffix}
            </h2>
          </div>

          <button
            type="button"
            onClick={handleViewAllClick}
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-zinc-900 transition-colors hover:text-[#ff9d31] cursor-pointer"
          >
            <span>{viewAllLabel}</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>

        {/* 3-Column Category Projects Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 sm:gap-9 md:gap-10 lg:gap-12 xl:gap-14">
          {displayItems.map((item, idx) => (
            <div
              key={item.id || idx}
              onClick={() => handleCardClick(item)}
              className="group flex flex-col cursor-pointer text-left"
            >
              {/* Media Box Wrapper */}
              <div className="relative w-full transition-all duration-700 ease-out group-hover:-translate-y-2.5">
                <div
                  className="relative h-[340px] sm:h-[380px] md:h-[400px] w-full overflow-hidden rounded-[28px] sm:rounded-[32px] border-0 outline-none shadow-none isolate"
                  style={{ transform: "translate3d(0,0,0)", WebkitMaskImage: "-webkit-radial-gradient(white, black)" }}
                >
                  <img
                    src={item.image || "/images/blog_mobile_ux.webp"}
                    alt={item.title}
                    className="h-full w-full object-cover object-center border-0 outline-none transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent pointer-events-none" />

                  {/* Arrow Button (Right - visible when not hovering bottom notch) */}
                  <div className="absolute bottom-3.5 right-3.5 sm:bottom-4 sm:right-4 z-10 flex items-center justify-end pointer-events-none transition-opacity duration-300 group-hover:opacity-0">
                    <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#ff9d31] text-zinc-900 flex items-center justify-center transition-all duration-400 ease-out group-hover:rotate-45 group-hover:scale-105 shadow-none border-0 outline-none pointer-events-auto">
                      <ArrowUpRight className="w-4 h-4 sm:w-5 sm:h-5 text-zinc-900 stroke-[2.3]" />
                    </div>
                  </div>
                </div>

                {/* Bottom-Right Cutout Notch Tag */}
                <div className="absolute -bottom-[2px] -right-[2px] z-20 bg-[#f7f4ee] rounded-br-[28px] sm:rounded-br-[32px] rounded-tl-[24px] pt-3.5 pr-5 pb-4 pl-5 sm:pt-4 sm:pr-5.5 sm:pb-4.5 sm:pl-5.5 text-left translate-y-full opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] pointer-events-none group-hover:pointer-events-auto border-0 shadow-none outline-none">
                  <svg
                    width="28"
                    height="28"
                    viewBox="0 0 28 28"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="pointer-events-none absolute right-[calc(100%-1px)] bottom-0 text-[#f7f4ee] block border-none outline-none"
                    shapeRendering="geometricPrecision"
                  >
                    <path
                      d="M 28 28 L 0 28 C 15.464 28 28 15.464 28 0 Z"
                      fill="currentColor"
                    />
                  </svg>
                  <div className="inline-flex items-center gap-2.5 pl-4 sm:pl-5 pr-1.5 py-1.5 sm:py-2 rounded-full bg-black text-white font-urbanist font-semibold text-xs sm:text-sm tracking-wide border-0 outline-none shadow-none">
                    <span>Explore Project</span>
                    <span className="w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-[#F4784B] text-white flex items-center justify-center shrink-0">
                      <ArrowUpRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 stroke-[2.5]" />
                    </span>
                  </div>
                </div>
              </div>

              <h3 className="font-urbanist font-bold text-lg sm:text-xl text-zinc-950 mt-3.5 group-hover:text-[#ff9d31] transition-colors duration-300">
                {item.title}
              </h3>
              {item.desc && (
                <p className="text-xs sm:text-sm text-zinc-600 font-normal mt-1 line-clamp-2 overflow-hidden text-ellipsis">
                  {item.desc}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
