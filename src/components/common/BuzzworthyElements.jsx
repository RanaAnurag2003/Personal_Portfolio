import React, { useEffect, useState } from "react";
import { motion, useSpring, useMotionValue } from "motion/react";

/**
 * Buzzworthy Studio Masked Line / Text Reveal Component
 * Matches the exact .split.lines / .split.chars animation from Buzzworthy Studio:
 * Text lines slide up from below an invisible mask (overflow: hidden).
 */
export function BuzzworthyTextReveal({
  children,
  className = "",
  delay = 0,
  duration = 0.5,
  as: Component = "div",
}) {
  return (
    <Component className={`relative block ${className}`}>
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true, amount: 0.05 }}
        transition={{
          duration,
          delay,
          ease: [0.16, 1, 0.3, 1],
        }}
        className="text-white will-change-transform"
      >
        {children}
      </motion.div>
    </Component>
  );
}

/**
 * Buzzworthy Studio Signature Follower Cursor
 * Features:
 * - Fluid spring follower physics
 * - Expands and displays "VIEW" or "DRAG" labels when hovering interactive items
 * - Magnetic attraction to circle buttons
 */
export function BuzzworthyCursor() {
  const [cursorState, setCursorState] = useState({
    active: false,
    text: "",
    type: "default", // 'default' | 'view' | 'drag' | 'link'
  });

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const springConfig = { stiffness: 450, damping: 28, mass: 0.5 };
  const cursorX = useSpring(mouseX, springConfig);
  const cursorY = useSpring(mouseY, springConfig);

  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Only show custom cursor on non-touch desktop devices
    if (typeof window === "undefined" || window.matchMedia("(pointer: coarse)").matches) {
      return;
    }

    const handleMouseMove = (e) => {
      lastX = e.clientX;
      lastY = e.clientY;
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      if (!isVisible) setIsVisible(true);
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
    };

    let lastX = -1;
    let lastY = -1;

    const updateFromTarget = (target) => {
      if (!target || !target.closest) return;

      const scrollEl = target.closest("[data-cursor='scroll']");
      const dragEl = target.closest("[data-cursor='drag']");
      const viewEl = target.closest("[data-cursor='view'], [data-card-reveal]");
      const linkEl = target.closest("a, button, [data-cursor='link'], .circle-link");

      if (scrollEl) {
        setCursorState({ active: true, text: "SCROLL", type: "scroll" });
      } else if (dragEl) {
        setCursorState({ active: true, text: "DRAG", type: "drag" });
      } else if (viewEl) {
        setCursorState({ active: true, text: "VIEW", type: "view" });
      } else if (linkEl) {
        setCursorState({ active: true, text: "", type: "link" });
      } else {
        setCursorState({ active: false, text: "", type: "default" });
      }
    };

    const handleMouseOver = (e) => updateFromTarget(e.target);

    // Scrolling moves content under a still mouse: re-check what is under the pointer
    let scrollRaf = 0;
    const handleScroll = () => {
      if (lastX < 0 || scrollRaf) return;
      scrollRaf = requestAnimationFrame(() => {
        scrollRaf = 0;
        updateFromTarget(document.elementFromPoint(lastX, lastY));
      });
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("scroll", handleScroll, { passive: true });
    document.addEventListener("mouseleave", handleMouseLeave);
    document.addEventListener("mouseover", handleMouseOver);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("scroll", handleScroll);
      cancelAnimationFrame(scrollRaf);
      document.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("mouseover", handleMouseOver);
    };
  }, [mouseX, mouseY, isVisible]);

  if (!isVisible) return null;

  const isExpanded = cursorState.type === "view" || cursorState.type === "drag" || cursorState.type === "scroll";

  return (
    <motion.div
      style={{
        x: cursorX,
        y: cursorY,
        translateX: "-50%",
        translateY: "-50%",
      }}
      className={`fixed top-0 left-0 pointer-events-none z-[9999] hidden lg:flex items-center justify-center transition-[width,height,background-color,border-color,box-shadow] duration-200 select-none ${
        isExpanded
          ? "w-20 h-20 rounded-full bg-white text-black shadow-2xl"
          : cursorState.type === "link"
          ? "w-[50px] h-[50px] rounded-full bg-white/20 backdrop-blur-sm border border-white/50"
          : "w-3 h-3 rounded-full bg-white shadow-[0_0_12px_rgba(255,255,255,0.7)]"
      }`}
    >
      {cursorState.type === "drag" && (
        <div className="flex items-center gap-1.5 text-[10px] font-bold tracking-widest text-black font-mono">
          <svg width="10" height="8" viewBox="0 0 10 8" fill="none" className="rotate-180">
            <path d="M4 1L1 4L4 7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span>DRAG</span>
          <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
            <path d="M1 1L4 4L1 7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      )}

      {cursorState.type === "scroll" && (
        <div className="flex flex-col items-center gap-1 text-black">
          {/* Mouse outline with a rolling wheel */}
          <span className="relative w-[14px] h-[22px] rounded-full border-[1.5px] border-black flex justify-center">
            <motion.span
              className="absolute top-[4px] w-[2px] h-[5px] rounded-full bg-[#ef4444]"
              animate={{ y: [0, 6, 0], opacity: [1, 0.2, 1] }}
              transition={{ duration: 1.3, repeat: Infinity, ease: "easeInOut" }}
            />
          </span>
          <span className="text-[9px] font-bold tracking-[0.2em] font-mono leading-none">SCROLL</span>
          <motion.svg
            width="10" height="6" viewBox="0 0 10 6" fill="none"
            animate={{ y: [0, 2.5, 0] }}
            transition={{ duration: 1.3, repeat: Infinity, ease: "easeInOut" }}
          >
            <path d="M1 1L5 5L9 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </motion.svg>
        </div>
      )}

      {cursorState.type === "view" && (
        <span className="text-[11px] font-bold tracking-widest text-black font-mono">
          VIEW ↗
        </span>
      )}
    </motion.div>
  );
}

/**
 * Buzzworthy Studio Signature Line Animation Divider
 * Flanked by double diamond/hexagon SVGs with an animated line connecting them.
 */
export function BuzzworthyLineAnim({ className = "" }) {
  return (
    <div className={`relative w-full flex items-center justify-between my-8 sm:my-12 overflow-hidden ${className}`}>
      {/* Left Diamond/Hexagon SVG */}
      <svg width="11" height="9" viewBox="0 0 11 9" fill="none" className="shrink-0 text-white/40">
        <path
          d="m10.407 4.5-2.555 4H3.148l-2.555-4 2.555-4h4.704l2.555 4Z"
          fill="#09090b"
          stroke="currentColor"
          strokeWidth="1"
          fillRule="evenodd"
        />
      </svg>

      {/* Expanding Horizontal Line */}
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 1.1, ease: [0.19, 1, 0.22, 1] }}
        className="flex-1 h-[1px] bg-gradient-to-r from-white/10 via-white/25 to-white/10 mx-2 origin-center will-change-transform"
      />

      {/* Right Diamond/Hexagon SVG */}
      <svg width="11" height="9" viewBox="0 0 11 9" fill="none" className="shrink-0 text-white/40">
        <path
          d="m10.407 4.5-2.555 4H3.148l-2.555-4 2.555-4h4.704l2.555 4Z"
          fill="#09090b"
          stroke="currentColor"
          strokeWidth="1"
          fillRule="evenodd"
        />
      </svg>
    </div>
  );
}

/**
 * Buzzworthy Studio Double-Dot Section Tag
 * e.g., 🔘🔘 ABOUT / PROJECTS / SERVICES / ATTITUDE / CHALLENGE
 */
export function BuzzworthySectionTag({ label, className = "" }) {
  return (
    <div className={`inline-flex items-center gap-2 text-xs font-mono tracking-[0.2em] uppercase text-zinc-400 select-none ${className}`}>
      <span className="flex items-center gap-1">
        <span className="w-2.5 h-2.5 rounded-full border border-white/30 flex items-center justify-center">
          <span className="w-1 h-1 rounded-full bg-[#ef4444]" />
        </span>
        <span className="w-2.5 h-2.5 rounded-full border border-white/30 flex items-center justify-center">
          <span className="w-1 h-1 rounded-full bg-white" />
        </span>
      </span>
      <span>{label}</span>
    </div>
  );
}

/**
 * Buzzworthy Studio Circle Link Button with Double Slide Arrow
 */
export function BuzzworthyCircleLink({ text, onClick, href = "#", className = "" }) {
  const [isHovered, setIsHovered] = useState(false);

  const content = (
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`group inline-flex items-center gap-4 cursor-pointer select-none ${className}`}
    >
      <span className="text-sm sm:text-base font-bold uppercase tracking-wider text-white group-hover:text-zinc-300 transition-colors">
        {text}
      </span>

      {/* Animated Circle Icon with double arrow slide */}
      <div
        className={`relative w-11 h-11 rounded-full flex items-center justify-center overflow-hidden transition-all duration-300 ${
          isHovered
            ? "bg-white text-black scale-110 shadow-lg"
            : "bg-white/10 text-white border border-white/20"
        }`}
      >
        {/* Sliding Arrow 1 */}
        <motion.svg
          animate={{
            x: isHovered ? 26 : 0,
            y: isHovered ? -26 : 0,
            opacity: isHovered ? 0 : 1,
          }}
          transition={{ duration: 0.35, ease: [0.19, 1, 0.22, 1] }}
          className="w-4 h-4 absolute"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <line x1="7" y1="17" x2="17" y2="7" />
          <polyline points="7 7 17 7 17 17" />
        </motion.svg>

        {/* Sliding Arrow 2 (Comes from bottom-left) */}
        <motion.svg
          animate={{
            x: isHovered ? 0 : -26,
            y: isHovered ? 0 : 26,
            opacity: isHovered ? 1 : 0,
          }}
          transition={{ duration: 0.35, ease: [0.19, 1, 0.22, 1] }}
          className="w-4 h-4 absolute"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <line x1="7" y1="17" x2="17" y2="7" />
          <polyline points="7 7 17 7 17 17" />
        </motion.svg>
      </div>
    </div>
  );

  if (onClick) {
    return (
      <button onClick={onClick} className="bg-transparent border-none p-0 cursor-pointer">
        {content}
      </button>
    );
  }

  return (
    <a href={href} className="no-underline inline-block">
      {content}
    </a>
  );
}

/**
 * Buzzworthy Infinite Horizontal Marquee Ticker
 */
export function BuzzworthyMarquee({ items, speed = 25, reverse = false, className = "" }) {
  return (
    <div className={`relative w-full overflow-hidden whitespace-nowrap select-none py-3 ${className}`}>
      <motion.div
        animate={{
          x: reverse ? ["0%", "-50%"] : ["-50%", "0%"],
        }}
        transition={{
          duration: speed,
          repeat: Infinity,
          ease: "linear",
        }}
        className="inline-flex items-center gap-12 will-change-transform"
      >
        {[...items, ...items, ...items, ...items].map((item, idx) => (
          <div key={idx} className="inline-flex items-center gap-6 shrink-0">
            {typeof item === "string" ? (
              <span className="text-sm sm:text-base font-mono uppercase tracking-widest text-zinc-300 font-bold">
                {item}
              </span>
            ) : (
              item
            )}
            <span className="w-1.5 h-1.5 rounded-full bg-zinc-600" />
          </div>
        ))}
      </motion.div>
    </div>
  );
}
