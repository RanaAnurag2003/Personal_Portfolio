import React, { useState, useRef } from "react";
import { ArrowUpRight, X } from "lucide-react";
import { motion, AnimatePresence, useScroll, useTransform, useSpring } from "motion/react";

const SERVICES_DATA = [
  {
    id: "uiux",
    title: "UIUX DESIGN",
    description: "Designing clear and scalable interfaces for dashboards, mobile apps, and websites.",
    image: "/services/uiux.jpg",
  },
  {
    id: "webdev",
    title: "WEB DESIGN & DEV",
    description: "Building ultra-fast modern web experiences with kinetic interactions and clean code.",
    image: "/services/webdev.jpg",
  },
  {
    id: "branding",
    title: "BRANDING",
    description: "Crafting memorable visual identities, typography guidelines, and brand systems.",
    image: "/services/branding.jpg",
  },
  {
    id: "motion",
    title: "MOTION & 3D",
    description: "Elevating interfaces with immersive 3D canvas visuals and fluid micro-interactions.",
    image: "/services/motion.jpg",
  },
];

export default function ServicesSection({ onNavigate: _onNavigate }) {
  const [activeId, setActiveId] = useState(null);
  const sectionRef = useRef(null);

  // Modern scroll parallax on background watermark text
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 90, damping: 25 });
  const watermarkX = useTransform(smoothProgress, [0, 1], ["4%", "-4%"]);

  return (
    <section
      ref={sectionRef}
      id="services"
      className="relative w-full bg-white text-zinc-950 pt-20 sm:pt-28 pb-44 sm:pb-60 md:pb-72 px-6 sm:px-10 lg:px-14 overflow-visible rounded-t-[44px] sm:rounded-t-[60px] shadow-[0_-35px_90px_rgba(0,0,0,0.20)] border-t border-zinc-200/80 z-20"
    >
      <div className="max-w-[1450px] mx-auto relative overflow-visible">
        
        {/* ── 1. Giant Background Watermark Text: SERVICE ── */}
        <div className="w-full relative flex justify-start items-center pointer-events-none select-none overflow-hidden -ml-2 sm:-ml-4">
          <motion.span
            style={{ x: watermarkX }}
            className="uppercase font-black tracking-tight leading-none text-[17vw] lg:text-[15vw] text-zinc-100/90 font-montserrat select-none whitespace-nowrap will-change-transform"
          >
            SERVICE
          </motion.span>
        </div>

        {/* ── 2. Foreground Section Title: /SERVICE ── */}
        <div className="relative -mt-10 sm:-mt-14 md:-mt-20 lg:-mt-24 z-10 text-left mb-12 sm:mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-[#111111] uppercase tracking-tight font-montserrat"
          >
            /SERVICE
          </motion.h2>
        </div>

        {/* ── 3. Interactive Services Rows with Floating Tilted Preview ── */}
        <div
          onMouseLeave={() => setActiveId(null)}
          className="relative z-10 flex flex-col overflow-visible"
        >
          {SERVICES_DATA.map((srv, idx) => {
            const isHovered = activeId === srv.id;

            return (
              <motion.div
                key={srv.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  layout: { duration: 0.35, ease: [0.16, 1, 0.3, 1] },
                  opacity: { duration: 0.5, delay: idx * 0.08 },
                }}
                onMouseEnter={() => setActiveId(srv.id)}
                onClick={() => setActiveId((prev) => (prev === srv.id ? null : srv.id))}
                className="relative w-full cursor-pointer select-none py-7 sm:py-8 px-6 sm:px-10 my-1 sm:my-1.5 rounded-[20px] sm:rounded-[24px]"
              >
                {/* ── Smooth Charcoal Background Card ── */}
                <AnimatePresence>
                  {isHovered && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.98 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.98 }}
                      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                      className="absolute inset-0 bg-[#333333] rounded-[20px] sm:rounded-[24px] shadow-[0_20px_50px_rgba(0,0,0,0.22)] -z-0 pointer-events-none will-change-transform"
                    />
                  )}
                </AnimatePresence>

                {/* ── Inactive Divider Line ── */}
                <div
                  className={`absolute -bottom-1 sm:-bottom-1.5 left-6 sm:left-10 right-6 sm:right-10 h-px bg-zinc-200/80 transition-opacity duration-200 pointer-events-none ${
                    isHovered || activeId === SERVICES_DATA[idx + 1]?.id || idx === SERVICES_DATA.length - 1
                      ? "opacity-0"
                      : "opacity-100"
                  }`}
                />

                {/* ── Row Content ── */}
                <div className="relative z-10 flex items-center justify-between w-full">
                  {/* Title & Description Container */}
                  <div className="flex flex-col pr-6 sm:pr-8">
                    <motion.h3
                      animate={{
                        color: isHovered ? "#ffffff" : "#111111",
                      }}
                      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                      className="uppercase font-bold tracking-tight text-2xl sm:text-4xl md:text-5xl font-montserrat select-none"
                    >
                      {srv.title}
                    </motion.h3>

                    {/* Smooth Accordion Description */}
                    <AnimatePresence initial={false}>
                      {isHovered && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{
                            height: { duration: 0.35, ease: [0.16, 1, 0.3, 1] },
                            opacity: { duration: 0.25, ease: "linear" },
                          }}
                          className="overflow-hidden"
                        >
                          <p className="text-zinc-300 text-xs sm:text-sm md:text-[15px] font-normal pt-2.5 leading-relaxed max-w-md sm:max-w-lg select-none">
                            {srv.description}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* Right Icon: Morphing Arrow ↗ / Close ✕ */}
                  <div className="relative w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center shrink-0">
                    <motion.div
                      initial={false}
                      animate={{
                        opacity: isHovered ? 0 : 1,
                        rotate: isHovered ? 45 : 0,
                        scale: isHovered ? 0.7 : 1,
                      }}
                      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                      className="absolute text-[#111111] flex items-center justify-center pointer-events-none"
                    >
                      <ArrowUpRight className="w-6 h-6 sm:w-8 sm:h-8 stroke-[2]" />
                    </motion.div>

                    <motion.div
                      initial={false}
                      animate={{
                        opacity: isHovered ? 1 : 0,
                        rotate: isHovered ? 0 : -45,
                        scale: isHovered ? 1 : 0.7,
                      }}
                      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                      className="absolute text-white flex items-center justify-center pointer-events-none"
                    >
                      <X className="w-6 h-6 sm:w-7 sm:h-7 stroke-[2]" />
                    </motion.div>
                  </div>
                </div>

                {/* ── Floating Tilted Mockup Preview Card ── */}
                <AnimatePresence>
                  {isHovered && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.88, y: 18, rotate: 2 }}
                      animate={{ opacity: 1, scale: 1, y: 0, rotate: 7 }}
                      exit={{ opacity: 0, scale: 0.88, y: 12, rotate: 2 }}
                      transition={{
                        type: "spring",
                        stiffness: 280,
                        damping: 24,
                        mass: 0.65,
                      }}
                      className="absolute right-14 sm:right-20 md:right-28 lg:right-32 -top-12 sm:-top-16 md:-top-20 z-40 pointer-events-none hidden sm:block will-change-transform"
                    >
                      <div className="w-56 sm:w-68 md:w-76 lg:w-84 aspect-[16/10] rounded-[18px] sm:rounded-[22px] overflow-hidden shadow-[0_30px_70px_rgba(0,0,0,0.45)] border-4 sm:border-[6px] border-white bg-white">
                        <img
                          src={srv.image}
                          alt={`${srv.title} Preview`}
                          className="w-full h-full object-cover object-center select-none"
                        />
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
