import React from "react";
import { motion } from "motion/react";

import {
  Code2,
  Smartphone,
  Globe,
  Sparkles,
  Cloud,
  Palette,
  CheckCircle2,
  Compass,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

const GRADIENT = "bg-[linear-gradient(135deg,#ff9d31_22%,#e869f2_100%)]";

const SERVICES = [
  {
    id: "custom-software",
    title: "Custom Softwares",
    desc: "Built for how your team actually works.",
    icon: Code2,
    defaultImage:
      "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=1200&q=80",
    hoverImage: "/what we do/custom_3.4.png",
  },
  {
    id: "mobile-app",
    title: "Mobile Apps",
    desc: "iOS, Android, React Native, Flutter.",
    icon: Smartphone,
    defaultImage:
      "https://images.unsplash.com/photo-1551650975-87deedd944c3?auto=format&fit=crop&w=1200&q=80",
    hoverImage: "/what we do/mobile_3.4.png",
  },
  {
    id: "web-dev",
    title: "Web Development",
    desc: "SaaS, portals, enterprise platforms.",
    icon: Globe,
    defaultImage:
      "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=1200&q=80",
    hoverImage: "/what we do/web_3.4.png",
  },
  {
    id: "ai-ml",
    title: "AI & ML",
    desc: "Production AI, not proofs of concept.",
    icon: Sparkles,
    defaultImage:
      "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=800&q=80",
    hoverImage: "/what we do/AIML_3.4.png",
  },
  {
    id: "cloud-devops",
    title: "Cloud & DevOps",
    desc: "AWS, Azure, GCP — architecture to CI/CD.",
    icon: Cloud,
    defaultImage:
      "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=800&q=80",
    hoverImage: "/what we do/cloud_3.4.png",
  },
  {
    id: "ui-ux",
    title: "UI / UX Design",
    desc: "Research-led, not decoration.",
    icon: Palette,
    defaultImage:
      "https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?auto=format&fit=crop&w=800&q=80",
    hoverImage: "/what we do/UIUX_3.4.png",
  },
  {
    id: "qa-testing",
    title: "QA & Testing",
    desc: "Automated coverage, security, performance.",
    icon: CheckCircle2,
    defaultImage:
      "https://images.unsplash.com/photo-1555949963-aa79dcee981c?auto=format&fit=crop&w=800&q=80",
    hoverImage: "/what we do/QA_3.4.png",
  },
  {
    id: "it-consulting",
    title: "IT Consulting",
    desc: "Vendor-neutral, engineer-led advice.",
    icon: Compass,
    defaultImage:
      "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=800&q=80",
    hoverImage: "/what we do/IT_3.4.png",
  },
];


// ── Service Card with Clean White Default State & Zoom-Out-To-Reveal-Image Hover ──
function ServiceCard({ service, index, isActive, animateIn = true, onHover, onLeave, onNavigate }) {
  const Icon = service.icon;

  // Clones in the infinite track skip the entrance animation so cards never
  // pop into view while the marquee is running.
  const entrance = animateIn
    ? {
        initial: { opacity: 0, y: 24 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 0.2 },
        transition: { duration: 0.5, delay: index * 0.04, ease: [0.16, 1, 0.3, 1] },
      }
    : {};

  return (
    <motion.div
      {...entrance}
      onMouseEnter={onHover}
      onMouseLeave={onLeave}
      onClick={() => onNavigate && onNavigate("contact")}
      className="group relative w-[250px] sm:w-[270px] md:w-[290px] lg:w-[calc((100%-3*1.25rem)/4)] xl:w-[calc((100%-3*1.5rem)/4)] aspect-[3/4] shrink-0 snap-start cursor-pointer overflow-hidden rounded-[26px] sm:rounded-3xl bg-white shadow-none select-none"
    >
      {/* 1. Full Hover Image — 3:4 aspect ratio matching the card container */}
      <div
        className={`absolute inset-0 z-0 overflow-hidden bg-[#f7f4ee] transition-opacity duration-700 ease-out ${
          isActive ? "opacity-100" : "opacity-0 group-hover:opacity-100"
        }`}
      >
        <img
          src={service.hoverImage}
          alt={`${service.title} hover`}
          className={`h-full w-full object-cover object-center transition-transform duration-1000 ease-out ${
            isActive ? "scale-105" : "scale-100 group-hover:scale-105"
          }`}
          loading="lazy"
        />
      </div>

      {/* 2. Card Content (Smoothly Zooms Out & Disappears on Hover so only the image is visible) */}
      <div
        className={`relative z-10 flex h-full flex-col justify-between p-4 sm:p-5 transition-all duration-500 ease-out transform ${
          isActive
            ? "opacity-0 scale-75 pointer-events-none"
            : "opacity-100 scale-100 group-hover:opacity-0 group-hover:scale-75 group-hover:pointer-events-none"
        }`}
      >
        {/* Top Bar: Arrow Badge on Right */}
        <div className="flex items-center justify-end">
          <div className="flex h-7 w-7 sm:h-8 sm:w-8 items-center justify-center rounded-full bg-zinc-100/90 text-zinc-700 shadow-none">
            <ArrowUpRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
          </div>
        </div>

        {/* Center Content: Icon, Prominent Heading & Description */}
        <div className="my-auto flex flex-col items-center justify-center text-center px-1 py-2">
          {/* Icon Badge */}
          <div className="flex h-11 w-11 sm:h-13 sm:w-13 items-center justify-center rounded-2xl mb-3 bg-zinc-100 text-zinc-900 shadow-none">
            <Icon className="h-5.5 w-5.5 sm:h-6 sm:w-6" strokeWidth={1.8} />
          </div>

          {/* Heading */}
          <h3 className="font-urbanist font-extrabold uppercase tracking-[0.05em] sm:tracking-[0.07em] text-[15px] sm:text-[16px] md:text-[17px] leading-snug text-zinc-900">
            {service.title}
          </h3>

          {/* Description */}
          <p className="mt-2 text-[11px] sm:text-[12px] leading-relaxed font-normal tracking-wide max-w-[200px] text-zinc-500 line-clamp-2">
            {service.desc}
          </p>
        </div>

        {/* Bottom Bar: CTA indicator */}
        <div className="flex items-center justify-center pt-1">
          <span className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
            Learn More &rarr;
          </span>
        </div>
      </div>

      {/* 3. Hover Top-Right Corner Inverted Curve Cut Tab with Service Heading (Cream Theme) */}
      <div
        className={`absolute right-0 top-0 z-20 pointer-events-none transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          isActive
            ? "translate-y-0 opacity-100"
            : "-translate-y-full opacity-0 group-hover:translate-y-0 group-hover:opacity-100"
        }`}
      >
        {/* Left Inverted Curve Cut Fillet SVG (At top-left of the tab) */}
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

        {/* Bottom Inverted Curve Cut Fillet SVG (At bottom-right of the tab) */}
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

        {/* Top-Right Corner Cream Cut Tab with Heading */}
        <div
          className="bg-[#f7f4ee] pl-3 pr-2 py-1.5 sm:pl-3.5 sm:pr-2.5 sm:py-2 flex items-center justify-between gap-1.5 shadow-sm w-[140px] sm:w-[160px] lg:w-[170px]"
          style={{
            borderBottomLeftRadius: "14px",
          }}
        >
          <div className="min-w-0 text-left">
            <h4
              className={`font-urbanist font-extrabold uppercase whitespace-nowrap overflow-hidden text-ellipsis text-zinc-900 ${
                service.title.length > 14
                  ? "text-[10.5px] sm:text-[11.8px] tracking-tight"
                  : "text-[11px] sm:text-[12.5px] tracking-wide"
              }`}
            >
              {service.title}
            </h4>
          </div>

          <div className="w-5 h-5 sm:w-5.5 sm:h-5.5 rounded-full bg-zinc-900 text-white flex items-center justify-center shrink-0 group-hover:bg-[#ff9d31] transition-colors shadow-xs">
            <ArrowUpRight className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
          </div>
        </div>
      </div>
    </motion.div>
  );
}



// ── Main What We Do Section ───────────────────────────────────────────────────
export function WhatWeDoSection({ onNavigate }) {
  const sliderRef = React.useRef(null);
  const offsetRef = React.useRef(0);   // our own sub-pixel scroll position
  const nudgeRef = React.useRef(0);    // pixels still owed to an arrow click
  const pausedRef = React.useRef(false);
  const [hoveredKey, setHoveredKey] = React.useState(null);

  // The track renders the services twice: scrolling to the start of the second
  // copy looks identical to being at 0, so we wrap there and the loop is seamless.
  const TRACK = React.useMemo(() => [...SERVICES, ...SERVICES], []);
  const SPEED = 45; // px per second

  const setPaused = (value) => {
    pausedRef.current = value;
  };

  // Continuous rAF-driven scroll — constant velocity, no stepping.
  React.useEffect(() => {
    const slider = sliderRef.current;
    if (!slider) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let last = performance.now();
    let applied = -1;
    let visible = true;

    // Don't touch scrollLeft at all while the section is off-screen.
    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        last = performance.now();
      },
      { threshold: 0 }
    );
    io.observe(slider);

    // Exact loop distance = the gap between a card and its clone.
    const loopWidth = () => {
      const first = slider.children[0];
      const clone = slider.children[SERVICES.length];
      return first && clone ? clone.offsetLeft - first.offsetLeft : 0;
    };

    const tick = (now) => {
      raf = requestAnimationFrame(tick);
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;

      const width = loopWidth();
      if (!visible || width <= 0) return;

      // If the user swiped or dragged the track themselves, adopt their position.
      if (applied >= 0 && Math.abs(slider.scrollLeft - applied) > 1) {
        offsetRef.current = slider.scrollLeft;
      }

      let offset = offsetRef.current;

      if (!pausedRef.current && !reduceMotion) offset += SPEED * dt;

      // Arrow clicks ease in on top of the base drift.
      if (Math.abs(nudgeRef.current) > 0.5) {
        const step = nudgeRef.current * Math.min(1, dt * 6);
        offset += step;
        nudgeRef.current -= step;
      } else {
        nudgeRef.current = 0;
      }

      if (offset >= width) offset -= width;
      else if (offset < 0) offset += width;

      offsetRef.current = offset;
      slider.scrollLeft = offset;
      applied = slider.scrollLeft;
    };

    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
    };
  }, []);

  // One card plus its gap — the distance an arrow click travels.
  const cardStep = () => {
    const slider = sliderRef.current;
    if (!slider || slider.children.length < 2) return 360;
    return slider.children[1].offsetLeft - slider.children[0].offsetLeft;
  };

  return (
    <section
      id="what-we-do"
      className="relative overflow-hidden bg-[#f7f4ee] pt-16 sm:pt-20 lg:pt-24 pb-16 sm:pb-20 lg:pb-24 text-zinc-900"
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

        {/* Central White Cutout Body - seamless without lines */}
        <div
          className="w-full h-[54px] bg-white"
          style={{
            borderBottomLeftRadius: "16px",
            borderBottomRightRadius: "16px",
          }}
        />
      </div>
      <div className="relative z-10 max-w-8xl mx-auto px-4 sm:px-8 lg:px-14">
        {/* ── Section Header Row ── */}
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-5 sm:gap-6 lg:gap-10 pb-2 sm:pb-3">
          {/* Left Title */}
          <div>
            <p className="text-[#ff9d31] text-[10px] sm:text-xs xl:text-sm font-semibold uppercase tracking-[0.15em]">
              WHAT WE DO
            </p>

            <h2 className="mt-2 uppercase font-urbanist font-bold max-w-2xl text-2xl sm:text-3xl lg:text-[38px] leading-[1.15] tracking-normal text-[var(--theme-black,#1c1d20)]">
              End-to-end software, app and{" "}
              <span className="brand-gradient-text">
                AI development
              </span>{" "}
              services.
            </h2>
          </div>

          {/* Right Subtitle & Navigation Buttons (Aligned with Eyebrow) */}
          <div className="flex flex-col lg:items-end pt-0.5 gap-3 shrink-0">
            <p className="ty-body max-w-sm lg:text-right text-xs sm:text-sm text-zinc-600 font-normal leading-relaxed">
              Eight service pillars, 153 individual services, one accountable
              delivery team. No agency-of-record charade. No subcontracting to a
              firm you never met.
            </p>

            {/* Slider Navigation Arrow Controls */}
            <div className="flex items-center gap-2.5 self-start lg:self-end pt-2">
              <button
                type="button"
                onClick={() => {
                  nudgeRef.current -= cardStep();
                }}
                aria-label="Previous service"
                className="flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full border border-zinc-300 bg-white text-zinc-700 shadow-xs transition-all duration-200 hover:border-zinc-900 hover:bg-zinc-900 hover:text-white cursor-pointer active:scale-95"
              >
                <ChevronLeft className="h-4 w-4 sm:h-4.5 sm:w-4.5" />
              </button>
              <button
                type="button"
                onClick={() => {
                  nudgeRef.current += cardStep();
                }}
                aria-label="Next service"
                className="flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full border border-zinc-300 bg-white text-zinc-700 shadow-xs transition-all duration-200 hover:border-zinc-900 hover:bg-zinc-900 hover:text-white cursor-pointer active:scale-95"
              >
                <ChevronRight className="h-4 w-4 sm:h-4.5 sm:w-4.5" />
              </button>
            </div>
          </div>
        </div>



        {/* ── All 8 Cards in a Single Horizontal Line Row (Edge-to-Edge swipe on mobile) ── */}
        <div className="-mx-4 px-4 sm:-mx-8 sm:px-8 lg:mx-0 lg:px-0">
          <div
            ref={sliderRef}
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => {
              setPaused(false);
              setHoveredKey(null);
            }}
            onTouchStart={() => setPaused(true)}
            onTouchEnd={() => setPaused(false)}
            onTouchCancel={() => setPaused(false)}
            className="mt-2 sm:mt-3 md:mt-4 flex items-stretch gap-3.5 sm:gap-4 lg:gap-5 xl:gap-6 overflow-x-auto overflow-y-hidden pt-3 pb-8 sm:pt-4 sm:pb-10 scrollbar-none [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden touch-pan-x"
          >
            {TRACK.map((service, index) => (
              <ServiceCard
                key={service.id + "-" + index}
                service={service}
                index={index}
                animateIn={index < SERVICES.length}
                isActive={hoveredKey === index}
                onHover={() => setHoveredKey(index)}
                onLeave={() => setHoveredKey(null)}
                onNavigate={onNavigate}
              />
            ))}
          </div>
        </div>
      </div>

      {/* ── Bottom Inverted Curve Cut (Matching Navbar Center Tab Dimensions & Inverted Curvature) ── */}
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
          className="w-full h-[54px] bg-white"
          style={{
            borderTopLeftRadius: "16px",
            borderTopRightRadius: "16px",
          }}
        />
      </div>
    </section>
  );
}

export default WhatWeDoSection;
