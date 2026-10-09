import React from "react";
import { motion, MotionConfig } from "motion/react";

const EASE = [0.16, 1, 0.3, 1];

// Placeholder imagery. These are abstract images on purpose, not stock
// portraits: a stranger's face shown under a real person's name would read as
// that person. Replace each `image` with the real headshot before launch.
const UNSPLASH = (id) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=800&h=800&q=70`;

const LEADERS = [
  {
    initials: "SG",
    name: "Shreshtha Gupta",
    role: "Founder & CEO",
    bio: "Ex-LTIMindtree, ex-Bain. Amity MBA. Founded Probey in 2019.",
    image: UNSPLASH("photo-1579546929518-9e396f3cc809"),
  },
  {
    initials: "MG",
    name: "Mamta Gupta",
    role: "Co-Founder & CMD",
    bio: "Operations and delivery. 25 years in enterprise software.",
    image: UNSPLASH("photo-1557682250-33bd709cbe85"),
  },
  {
    initials: "SV",
    name: "Sapan Verma",
    role: "Co-Founder & Director",
    bio: "Engineering and infrastructure. Ex-Adobe, ex-Snapdeal.",
    image: UNSPLASH("photo-1558591710-4b4a1ae0f04d"),
  },
  {
    initials: "PS",
    name: "Priya Sharma",
    role: "Head of AI Engineering",
    bio: "12 RAG systems in production. 8 years LLM engineering.",
    image: UNSPLASH("photo-1618005182384-a83a8bd57fbe"),
  },
];

const gridVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
};

export default function LeadershipSection({ data }) {
  const leadership = data || {};
  const eyebrow = leadership.eyebrow || "Leadership";
  const titlePrefix = leadership.titlePrefix !== undefined ? leadership.titlePrefix : "The people";
  const titleHighlight = leadership.titleHighlight || "leading the work";
  const titleSuffix = leadership.titleSuffix !== undefined ? leadership.titleSuffix : ".";
  const leaders = leadership.leaders && leadership.leaders.length > 0 ? leadership.leaders : LEADERS;

  return (
    <MotionConfig reducedMotion="user">
      <section id="leadership" className="relative w-full bg-[#f7f4ee] py-16 sm:py-20 lg:py-24 font-montserrat">
        <div className="mx-auto max-w-8xl px-4 sm:px-8 lg:px-14">
          {/* ── Header ── */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.7, ease: EASE }}
            className="max-w-3xl"
          >
            <div className="flex items-center gap-2 mb-2">
              <span className="w-2 h-2 rounded-full bg-[#ff9d31] inline-block animate-pulse" aria-hidden="true" />
              <p className="font-montserrat text-[#ff9d31] text-[14px] leading-[20px] font-semibold uppercase tracking-[0.15em]">
                {eyebrow}
              </p>
            </div>

            <h2 className="mt-3 uppercase pb-1 font-urbanist font-bold text-[var(--theme-black,#09090b)] text-2xl sm:text-3xl lg:text-[38px] leading-[44px] tracking-normal">
              {titlePrefix}{" "}
              <span className="brand-gradient-text">{titleHighlight}</span>
              {titleSuffix}
            </h2>
          </motion.div>

          {/* ── People: four across on desktop, two on tablets, one on phones ── */}
          <motion.ul
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            variants={gridVariants}
            className="mt-10 sm:mt-14 lg:mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10 xl:gap-x-8 font-montserrat"
          >
            {leaders.map((person) => (
              <motion.li key={person.name} variants={cardVariants} className="group relative">
                <div className="relative aspect-square overflow-hidden rounded-2xl sm:rounded-3xl bg-zinc-200">
                  <img
                    src={person.image}
                    alt={person.name}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  {/* Initials on a dark frosted pill */}
                  <span className="absolute inset-0 flex items-center justify-center pointer-events-none" aria-hidden="true">
                    <span className="rounded-full bg-black/45 px-3 py-1 font-mono text-xs tracking-[0.2em] text-white backdrop-blur-sm group-hover:opacity-0 transition-opacity duration-300">
                      {person.initials}
                    </span>
                  </span>

                  {/* Top-Right Curved Cut Notch with Role Pill on Hover (Fixed Equal Width & Height on all cards) */}
                  <div className="absolute top-0 right-0 z-20 flex items-center justify-center w-[185px] sm:w-[195px] xl:w-[205px] h-[38px] sm:h-[42px] px-3 rounded-bl-[20px] bg-[#f7f4ee] opacity-0 -translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 ease-out pointer-events-none group-hover:pointer-events-auto shadow-none">
                    {/* Left Inverted Corner Curve */}
                    <svg
                      className="absolute top-0 -left-5 w-5 h-5 text-[#f7f4ee] fill-current stroke-none pointer-events-none"
                      viewBox="0 0 16 16"
                      shapeRendering="geometricPrecision"
                    >
                      <path d="M0 0 C8.83656 0 16 7.16344 16 16 V0 H0 Z" />
                    </svg>

                    {/* Bottom Inverted Corner Curve */}
                    <svg
                      className="absolute -bottom-5 right-0 w-5 h-5 text-[#f7f4ee] fill-current stroke-none pointer-events-none"
                      viewBox="0 0 16 16"
                      shapeRendering="geometricPrecision"
                    >
                      <path d="M16 16 C16 7.16344 8.83656 0 0 0 H16 V16 Z" />
                    </svg>

                    {/* Role Label */}
                    <span className="font-montserrat text-xs sm:text-[13px] font-semibold text-zinc-900 tracking-tight whitespace-nowrap text-center">
                      {person.role}
                    </span>
                  </div>

                  {/* Soft dark gradient on hover */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
                </div>

                <h3 className="mt-4 font-urbanist font-bold text-xl sm:text-2xl leading-tight text-[var(--theme-black,#09090b)]">
                  {person.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-600 font-montserrat font-normal">{person.bio}</p>
              </motion.li>
            ))}
          </motion.ul>
        </div>
      </section>
    </MotionConfig>
  );
}
