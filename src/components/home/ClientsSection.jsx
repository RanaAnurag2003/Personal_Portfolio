import React, { useState, useRef, useEffect } from "react";
import { motion } from "motion/react";
import { CreditCard } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { BuzzworthyLineAnim } from "../common/BuzzworthyElements";
import { FRONTEND_STACK, BACKEND_STACK } from "../../data/techStack";

gsap.registerPlugin(ScrollTrigger);

const CLIENTS_ROW_1 = FRONTEND_STACK;
const CLIENTS_ROW_2 = BACKEND_STACK;

/** Brand logo; very dark brand colours fall back to white so they stay visible on black. */
function TechLogo({ icon, fallback, className = "", colored = false }) {
  if (!icon) {
    const Fallback = fallback || CreditCard;
    return <Fallback className={className} strokeWidth={1.8} />;
  }
  const hex = icon.hex;
  const r = parseInt(hex.slice(0, 2), 16), g = parseInt(hex.slice(2, 4), 16), b2 = parseInt(hex.slice(4, 6), 16);
  const dark = 0.2126 * r + 0.7152 * g + 0.0722 * b2 < 70;
  const fill = colored && !dark ? `#${hex}` : "currentColor";
  return (
    <svg viewBox="0 0 24 24" className={className} fill={fill} aria-hidden="true">
      <path d={icon.path} />
    </svg>
  );
}

/**
 * Buzzworthy Studio Exact Re-creation: #clients (My Tech Stack)
 * Pinned full-screen experience with edge-to-edge counter-scrolling rows:
 * - Edge-to-edge layout with zero side gaps, dissolving seamlessly into TV viewport edges
 * - Row 1 scrolls left; Row 2 scrolls right in opposite directions
 * - All cards scroll fully into view before the section completes
 * - Center interactive pulsing heart badge showing dynamic verified client metrics
 */
/**
 * Phones: a row that slides on its own in an endless loop.
 * Tap a tile: the row stops and the tile shows its fact. Tap the same tile again: it closes and the row moves again.
 */
function MobileMarqueeRow({ items, direction, selectedId, onToggle }) {
  const loop = [...items, ...items];
  const paused = items.some((c) => c.id === selectedId);
  const trackRef = useRef(null);
  const state = useRef({ x: 0, dragging: false, startX: 0, startOffset: 0, moved: false, pointerId: null });
  const pausedRef = useRef(paused);
  pausedRef.current = paused;

  // Auto-scroll (rAF) + finger dragging share one offset, wrapped so the loop is seamless.
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dir = direction === "left" ? -1 : 1;
    const st = state.current;
    let raf = 0;
    let last = performance.now();
    const half = () => track.scrollWidth / 2 || 1;
    const wrap = (x) => { const h = half(); return (((x % h) - h) % h); };
    st.x = direction === "left" ? 0 : -half() / 2;

    const tick = (now) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (!reduce && !st.dragging && !pausedRef.current) {
        const speed = half() / (items.length * 3.2); // px per second
        st.x += dir * speed * dt;
      }
      st.x = wrap(st.x);
      track.style.transform = `translate3d(${st.x}px, 0, 0)`;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [direction, items.length]);

  const onPointerDown = (e) => {
    const st = state.current;
    st.dragging = true;
    st.moved = false;
    st.startX = e.clientX;
    st.startOffset = st.x;
    st.pointerId = e.pointerId;
  };
  const onPointerMove = (e) => {
    const st = state.current;
    if (!st.dragging || e.pointerId !== st.pointerId) return;
    const dx = e.clientX - st.startX;
    if (!st.moved && Math.abs(dx) > 6) {
      st.moved = true;
      trackRef.current?.setPointerCapture?.(e.pointerId);
    }
    if (st.moved) st.x = st.startOffset + dx;
  };
  const endDrag = () => { state.current.dragging = false; };
  // A swipe should not count as a tap on the tile underneath it.
  const onClickCapture = (e) => {
    if (state.current.moved) {
      e.stopPropagation();
      e.preventDefault();
      state.current.moved = false;
    }
  };

  return (
    <div className="w-full overflow-hidden" style={{ touchAction: "pan-y" }}>
      <div
        ref={trackRef}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onClickCapture={onClickCapture}
        className="flex w-max items-center gap-4 will-change-transform select-none"
      >
        {loop.map((client, i) => {
          const isOpen = selectedId === client.id;
          return (
            <button
              type="button"
              key={`${client.id}-${i}`}
              onClick={() => onToggle(client.id)}
              aria-pressed={isOpen}
              className={`w-[200px] h-32 shrink-0 rounded-[14px] border flex flex-col items-center justify-center p-4 transition-all duration-300 cursor-pointer ${
                isOpen
                  ? "bg-white/10 border-white text-white scale-[1.03] shadow-[0_15px_40px_rgba(255,255,255,0.08)]"
                  : "bg-[#141418] border-white/10 text-zinc-400"
              }`}
            >
              <TechLogo icon={client.icon} fallback={client.fallback} colored={isOpen} className={`${isOpen ? "w-6 h-6 mb-1.5" : "w-7 h-7 mb-2"} transition-all duration-300`} />
              <span className="font-buzzworthy text-lg uppercase tracking-wider text-center leading-none">{client.name}</span>
              {isOpen ? (
                <>
                  <span className="mt-1.5 font-buzzworthy text-xl leading-none text-[#ef4444] uppercase">{client.stat}</span>
                  <span className="mt-1 text-[9px] font-mono uppercase tracking-[0.12em] text-zinc-300 text-center leading-tight">{client.statLabel}</span>
                </>
              ) : (
                <span className="mt-1 text-[9px] font-mono uppercase tracking-[0.16em] text-zinc-500">{client.industry}</span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default function ClientsSection() {
  const [activeClient, setActiveClient] = useState(CLIENTS_ROW_1[0]); // React Native
  const [mobileSelected, setMobileSelected] = useState(null); // phones: tapped tile (null = all rows moving)
  const toggleMobile = (id) => setMobileSelected((cur) => (cur === id ? null : id));

  return (
    <section
      id="clients"
      className="relative w-full h-screen min-h-[580px] max-h-[960px] bg-transparent text-white select-none flex flex-col justify-center overflow-hidden py-6 sm:py-8"
    >
      <div className="w-full flex flex-col justify-center my-auto translate-y-3 sm:translate-y-4">
        {/* ── Top Header: Title + Subhead ── */}
        <div className="w-full max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-start mb-6 sm:mb-8">
            {/* Left Column (bs-xl-5) */}
            <div className="lg:col-span-5 flex flex-col justify-between">
              <p className="text-xs sm:text-sm font-mono tracking-[0.14em] uppercase text-zinc-300 leading-relaxed max-w-md">
                The frontend and backend tools I use every day to build and ship production apps for Android, iOS and the web.
              </p>
            </div>

            {/* Right Column (bs-xl-7): Giant Headline with red Family. */}
            <div className="lg:col-span-7">
              <h3 className="font-buzzworthy text-[44px] min-[400px]:text-5xl sm:text-7xl md:text-8xl lg:text-[6.2vw] uppercase tracking-tight leading-none whitespace-nowrap">
                <span className="text-white">My Tech </span>
                <span className="text-[#ef4444]">
                  Stack
                  <span className="w-3.5 h-3.5 rounded-full bg-[#ef4444] inline-block ml-3 mb-1" />
                </span>
              </h3>
            </div>
          </div>
        </div>

        {/* ── Edge-to-Edge Opposite Counter-Scrolling Rows (Zero Gap, Edge Dissolve) ── */}
        <div
          data-clients-track-container
          className="relative w-full overflow-hidden py-3 sm:py-5"
          style={{
            maskImage: "linear-gradient(to right, transparent 0%, black 48px, black calc(100% - 48px), transparent 100%)",
            WebkitMaskImage: "linear-gradient(to right, transparent 0%, black 48px, black calc(100% - 48px), transparent 100%)",
          }}
        >
          
          {/* Center Floating Stat Badge (Buzzworthy .client-stat) */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-30 pointer-events-none hidden md:block">
            <motion.div
            key={activeClient.id}
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="w-36 sm:w-44 md:w-48 h-36 sm:h-44 md:h-48 rounded-full bg-white text-black flex flex-col items-center justify-center p-4 sm:p-5 shadow-[0_20px_60px_rgba(255,255,255,0.25)] border-2 border-white"
          >
            {/* Heart Glyph with Pulsing Animation */}
            <motion.div
              animate={{ scale: [1, 1.25, 1] }}
              transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
              className="w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-black text-white flex items-center justify-center mb-1.5"
            >
              <TechLogo icon={activeClient.icon} fallback={activeClient.fallback} className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-white" />
            </motion.div>

            {/* Dynamic Big Metric Stat */}
            <span className="font-buzzworthy text-2xl sm:text-3xl leading-none tracking-tight uppercase">
              {activeClient.stat}
            </span>

            {/* Metric Label */}
            <span className="mt-1 text-[9px] sm:text-[10px] font-mono font-bold uppercase tracking-wider text-center text-zinc-700 leading-tight">
              {activeClient.statLabel}
            </span>

            {/* Active Client Name */}
            <span className="mt-1.5 text-[8px] sm:text-[9px] font-mono tracking-widest uppercase text-zinc-500">
              {activeClient.name}
            </span>
          </motion.div>
        </div>

        {/* Counter-Scrolling Track with Proportional Card & Row Gaps */}
        {/* Phones: auto-scrolling loop rows */}
        <div className="md:hidden flex flex-col gap-5">
          <MobileMarqueeRow items={CLIENTS_ROW_1} direction="left" selectedId={mobileSelected} onToggle={toggleMobile} />
          <MobileMarqueeRow items={CLIENTS_ROW_2} direction="right" selectedId={mobileSelected} onToggle={toggleMobile} />
        </div>

        <div className="hidden md:flex flex-col gap-6 sm:gap-7 lg:gap-8">
          
          {/* ── ROW 1: Glides LEFT with balanced gap between cards ── */}
          <div
            data-clients-row-top
            className="flex items-center gap-6 sm:gap-8 lg:gap-10 will-change-transform select-none"
          >
            {CLIENTS_ROW_1.map((client) => {
              const isHovered = activeClient.id === client.id;
              return (
                <div
                  key={`r1-${client.id}`}
                  onMouseEnter={() => setActiveClient(client)}
                  onClick={() => setActiveClient(client)}
                  className={`w-[240px] sm:w-[280px] md:w-[320px] h-28 sm:h-32 md:h-36 shrink-0 rounded-[14px] sm:rounded-[18px] border flex flex-col items-center justify-center p-4 sm:p-5 transition-all duration-300 cursor-pointer ${
                    isHovered
                      ? "bg-white/10 border-white text-white scale-[1.03] shadow-[0_15px_40px_rgba(255,255,255,0.08)]"
                      : "bg-[#141418] border-white/10 text-zinc-400 hover:border-white/30 hover:text-white"
                  }`}
                >
                  <TechLogo icon={client.icon} fallback={client.fallback} colored={isHovered} className="w-7 h-7 sm:w-8 sm:h-8 mb-2 transition-colors duration-300" />
                  <span className="font-buzzworthy text-lg sm:text-xl md:text-2xl uppercase tracking-wider text-center">
                    {client.name}
                  </span>
                  <span className="mt-1 sm:mt-1.5 text-[9px] sm:text-[10px] font-mono uppercase tracking-[0.16em] text-zinc-500">
                    {client.industry}
                  </span>
                </div>
              );
            })}
          </div>

          {/* ── ROW 2: Glides in OPPOSITE direction (RIGHT) ── */}
          <div
            data-clients-row-bottom
            className="flex items-center gap-6 sm:gap-8 lg:gap-10 will-change-transform select-none"
          >
            {CLIENTS_ROW_2.map((client) => {
              const isHovered = activeClient.id === client.id;
              return (
                <div
                  key={`r2-${client.id}`}
                  onMouseEnter={() => setActiveClient(client)}
                  onClick={() => setActiveClient(client)}
                  className={`w-[240px] sm:w-[280px] md:w-[320px] h-28 sm:h-32 md:h-36 shrink-0 rounded-[14px] sm:rounded-[18px] border flex flex-col items-center justify-center p-4 sm:p-5 transition-all duration-300 cursor-pointer ${
                    isHovered
                      ? "bg-white/10 border-white text-white scale-[1.03] shadow-[0_15px_40px_rgba(255,255,255,0.08)]"
                      : "bg-[#141418] border-white/10 text-zinc-400 hover:border-white/30 hover:text-white"
                  }`}
                >
                  <TechLogo icon={client.icon} fallback={client.fallback} colored={isHovered} className="w-7 h-7 sm:w-8 sm:h-8 mb-2 transition-colors duration-300" />
                  <span className="font-buzzworthy text-lg sm:text-xl md:text-2xl uppercase tracking-wider text-center">
                    {client.name}
                  </span>
                  <span className="mt-1 sm:mt-1.5 text-[9px] sm:text-[10px] font-mono uppercase tracking-[0.16em] text-zinc-500">
                    {client.industry}
                  </span>
                </div>
              );
            })}
          </div>

        </div>
      </div>
    </div>
  </section>
);
}
