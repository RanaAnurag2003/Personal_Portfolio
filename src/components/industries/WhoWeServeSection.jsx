import React from "react";
import { motion } from "motion/react";
import * as LucideIcons from "lucide-react";
const { ArrowUpRight, ChevronLeft, ChevronRight, Sparkles } = LucideIcons;

function getIcon(iconProp) {
  if (!iconProp) return Sparkles;
  if (typeof iconProp === "function" || (typeof iconProp === "object" && iconProp !== null)) return iconProp;
  if (typeof iconProp === "string") {
    if (LucideIcons[iconProp]) return LucideIcons[iconProp];
    const match = Object.keys(LucideIcons).find((k) => k.toLowerCase() === iconProp.toLowerCase());
    if (match && LucideIcons[match]) return LucideIcons[match];
  }
  return Sparkles;
}

// "Who we serve" section for industry pages. Same design and behaviour as the
// homepage What We Do section (cream background, curved cut-outs, endless
// auto-scrolling row of cards that reveal a photo on hover, prev/next arrows),
// with the heading and cards passed in as props.

// With fewer cards than What We Do, two copies of the row can be shorter than a
// very wide screen plus one loop, which would show a gap as the loop wraps.
// Three copies always cover it.
const COPIES = 3;

// ── Card with Clean White Default State & Zoom-Out-To-Reveal-Image Hover ──
function ServiceCard({ service, index, isActive, animateIn = true, onHover, onLeave, onSelect }) {
  const Icon = getIcon(service.icon);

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
      data-serve-card={service.id}
      onMouseEnter={onHover}
      onMouseLeave={onLeave}
      onClick={onSelect}
      className="group relative h-[390px] sm:h-[420px] md:h-[450px] w-[80vw] xs:w-[285px] sm:w-[310px] md:w-[330px] lg:w-[340px] shrink-0 snap-start cursor-pointer overflow-hidden rounded-3xl border border-white/70 bg-white/35 backdrop-blur-xl shadow-[0_10px_40px_-12px_rgba(120,72,40,0.18),inset_0_1px_0_rgba(255,255,255,0.8)] select-none"
    >
      {/* 1. Full Hover Image (Fades in smoothly & fills the card on hover) */}
      <div
        data-serve-image
        className={`absolute inset-0 z-0 overflow-hidden transition-opacity duration-700 ease-out ${
          isActive ? "opacity-100" : "opacity-0 group-hover:opacity-100"
        }`}
      >
        <img
          src={service.hoverImage}
          alt=""
          className={`h-full w-full object-cover object-center transition-transform duration-1000 ease-out ${
            isActive ? "scale-105" : "scale-100 group-hover:scale-105"
          }`}
          loading="lazy"
        />
      </div>

      {/* 2. Card Content (Smoothly Zooms Out & Disappears on Hover so only the image is visible) */}
      <div
        className={`relative z-10 flex h-full flex-col justify-between p-5 sm:p-6 transition-all duration-500 ease-out transform ${
          isActive
            ? "opacity-0 scale-75 pointer-events-none"
            : "opacity-100 scale-100 group-hover:opacity-0 group-hover:scale-75 group-hover:pointer-events-none"
        }`}
      >
        {/* Top Bar: Arrow Badge on Right */}
        <div className="flex items-center justify-end">
          <div className="flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-full bg-white/70 text-zinc-700 ring-1 ring-black/5 shadow-none">
            <ArrowUpRight className="h-4 w-4 sm:h-4.5 sm:w-4.5" />
          </div>
        </div>

        {/* Center Content: Icon, Prominent Heading & Description */}
        <div className="my-auto flex flex-col items-center justify-center text-center px-2 py-4">
          {/* Icon Badge */}
          <div className="flex h-14 w-14 sm:h-16 sm:w-16 items-center justify-center rounded-2xl mb-4 bg-white/70 text-zinc-900 ring-1 ring-black/5 shadow-none">
            <Icon className="h-6.5 w-6.5 sm:h-7 sm:w-7" strokeWidth={1.8} />
          </div>

          {/* Heading */}
          <h3 className="font-urbanist font-extrabold uppercase tracking-[0.06em] sm:tracking-[0.08em] text-[17px] xs:text-[18px] sm:text-[19px] md:text-[20px] leading-snug text-zinc-900">
            {service.title}
          </h3>

          {/* Description */}
          <p className="mt-2.5 text-[12px] sm:text-[13px] leading-relaxed font-normal tracking-wide max-w-[240px] text-zinc-500">
            {service.desc}
          </p>
        </div>

        {/* Bottom Bar: CTA indicator */}
        <div className="flex items-center justify-center pt-2">
          <span className="text-[11px] sm:text-[12px] font-semibold uppercase tracking-wider text-zinc-400">
            Learn More &rarr;
          </span>
        </div>
      </div>

      {/* 3. Hover Top-Right Corner Inverted Curve Cut Tab with Card Heading (Cream Theme) */}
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
          className="bg-[#f7f4ee] pl-4 pr-3.5 py-2.5 sm:pl-5 sm:pr-4 sm:py-3 flex items-center gap-2.5 shadow-sm"
          style={{
            borderBottomLeftRadius: "18px",
          }}
        >
          <div className="min-w-0 text-left">
            <h4 className="font-urbanist font-extrabold uppercase text-xs sm:text-[13px] tracking-wide text-zinc-900 whitespace-nowrap">
              {service.title}
            </h4>
          </div>

          <div className="w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-zinc-900 text-white flex items-center justify-center shrink-0 group-hover:bg-[#ff9d31] transition-colors shadow-xs">
            <ArrowUpRight className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
          </div>
        </div>
      </div>

      {/* 4. Hover Bottom Overlay with Heading & Description (Transparent Gradient Background) */}
      <div
        className={`absolute bottom-0 inset-x-0 z-20 pointer-events-none transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          isActive
            ? "translate-y-0 opacity-100"
            : "translate-y-full opacity-0 group-hover:translate-y-0 group-hover:opacity-100"
        }`}
      >
        <div className="bg-gradient-to-t from-black/90 via-black/60 to-transparent pt-12 pb-5 px-5 sm:px-6 flex flex-col items-center text-center">
          {/* Heading */}
          <h4 className="font-urbanist font-extrabold uppercase text-[15px] sm:text-[16px] tracking-wider text-white drop-shadow-sm mb-1">
            {service.title}
          </h4>

          {/* Description */}
          <p className="text-[12px] sm:text-[13px] leading-relaxed font-normal tracking-wide text-zinc-200/90 max-w-[280px]">
            {service.desc}
          </p>
        </div>
      </div>
    </motion.div>
  );
}

/**
 * @param {object}   props
 * @param {string}   props.id           section id
 * @param {string}   props.eyebrow      small label above the heading
 * @param {string}   props.title        heading, plain part
 * @param {string}   props.titleAccent  heading, gradient part
 * @param {string}   [props.subtitle]   optional paragraph beside the heading
 * @param {Array<{id: string, title: string, desc: string, icon: Function, hoverImage: string}>} props.items
 * @param {string}   [props.cardPage]   page a card opens (default: contact)
 * @param {(page: string) => void} props.onNavigate
 */
export default function WhoWeServeSection({
  id = "who-we-serve",
  eyebrow,
  title,
  titleAccent,
  subtitle,
  items = [],
  cardPage = "contact",
  onNavigate,
}) {
  const sliderRef = React.useRef(null);
  const offsetRef = React.useRef(0); // our own sub-pixel scroll position
  const nudgeRef = React.useRef(0); // pixels still owed to an arrow click
  const pausedRef = React.useRef(false);
  const [hoveredKey, setHoveredKey] = React.useState(null);

  // The track repeats the cards: scrolling to the start of the second copy
  // looks identical to being at 0, so we wrap there and the loop is seamless.
  const TRACK = React.useMemo(() => Array.from({ length: COPIES }, () => items).flat(), [items]);
  const SPEED = 45; // px per second

  const setPaused = (value) => {
    pausedRef.current = value;
  };

  // Continuous rAF-driven scroll — constant velocity, no stepping.
  React.useEffect(() => {
    const slider = sliderRef.current;
    if (!slider || items.length === 0) return;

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
      const clone = slider.children[items.length];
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
  }, [items.length]);

  // One card plus its gap — the distance an arrow click travels.
  const cardStep = () => {
    const slider = sliderRef.current;
    if (!slider || slider.children.length < 2) return 360;
    return slider.children[1].offsetLeft - slider.children[0].offsetLeft;
  };

  return (
    <section
      id={id}
      className="relative overflow-hidden bg-[#f7f4ee] py-16 sm:py-20 lg:py-24 text-zinc-900"
    >
      {/* ── Soft brand-coloured glows behind the row, for the glass cards to blur ── */}
      <div className="pointer-events-none absolute inset-0 z-0" aria-hidden="true">
        <div className="absolute left-[6%] top-[42%] h-[420px] w-[420px] rounded-full bg-[#ff9d31]/25 blur-[110px]" />
        <div className="absolute right-[8%] top-[34%] h-[380px] w-[380px] rounded-full bg-[#f4784b]/20 blur-[120px]" />
        <div className="absolute left-[42%] bottom-[4%] h-[320px] w-[320px] rounded-full bg-[#e869f2]/15 blur-[120px]" />
      </div>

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
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-5 sm:gap-6 lg:gap-10 pb-4 sm:pb-6">
          {/* Left Title */}
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="w-2 h-2 rounded-full bg-[#ff9d31] inline-block animate-pulse" aria-hidden="true" />
              <p className="font-montserrat text-[#ff9d31] text-[10px] sm:text-xs xl:text-sm font-semibold uppercase tracking-[0.15em]">
                {eyebrow}
              </p>
            </div>

            <h2 className="mt-2 uppercase pb-1 font-urbanist font-bold max-w-2xl text-2xl sm:text-3xl lg:text-[38px] leading-[44px] tracking-normal text-[var(--theme-black,#1c1d20)]">
              {title} <span className="brand-gradient-text">{titleAccent}</span>.
            </h2>
          </div>

          {/* Right Subtitle & Navigation Buttons */}
          <div className="flex flex-col justify-between gap-4 lg:items-end">
            {subtitle && (
              <p className="ty-body max-w-sm lg:text-right lg:pb-1 text-xs sm:text-sm text-zinc-600 font-normal">
                {subtitle}
              </p>
            )}

            {/* Slider Navigation Arrow Controls */}
            <div className="flex items-center gap-2.5 self-start lg:self-end">
              <button
                type="button"
                onClick={() => {
                  nudgeRef.current -= cardStep();
                }}
                aria-label="Previous"
                className="flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full border border-zinc-300 bg-white text-zinc-700 shadow-xs transition-all duration-200 hover:border-zinc-900 hover:bg-zinc-900 hover:text-white cursor-pointer active:scale-95"
              >
                <ChevronLeft className="h-4 w-4 sm:h-4.5 sm:w-4.5" />
              </button>
              <button
                type="button"
                onClick={() => {
                  nudgeRef.current += cardStep();
                }}
                aria-label="Next"
                className="flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full border border-zinc-300 bg-white text-zinc-700 shadow-xs transition-all duration-200 hover:border-zinc-900 hover:bg-zinc-900 hover:text-white cursor-pointer active:scale-95"
              >
                <ChevronRight className="h-4 w-4 sm:h-4.5 sm:w-4.5" />
              </button>
            </div>
          </div>
        </div>

        {/* ── Cards in a Single Horizontal Line Row (Edge-to-Edge swipe on mobile) ── */}
        <div className="-mx-4 px-4 sm:-mx-8 sm:px-8 lg:mx-0 lg:px-0">
          <div
            ref={sliderRef}
            data-serve-track
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => {
              setPaused(false);
              setHoveredKey(null);
            }}
            onTouchStart={() => setPaused(true)}
            onTouchEnd={() => setPaused(false)}
            onTouchCancel={() => setPaused(false)}
            className="mt-4 sm:mt-6 md:mt-8 flex items-stretch gap-4 sm:gap-5 md:gap-6 overflow-x-auto overflow-y-hidden pt-6 pb-8 sm:pt-8 sm:pb-10 scrollbar-none [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden touch-pan-x"
          >
            {TRACK.map((service, index) => (
              <ServiceCard
                key={service.id + "-" + index}
                service={service}
                index={index}
                animateIn={index < items.length}
                isActive={hoveredKey === index}
                onHover={() => setHoveredKey(index)}
                onLeave={() => setHoveredKey(null)}
                onSelect={() => onNavigate && onNavigate(cardPage)}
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
