import React, { useMemo, useRef, useState, useEffect } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Plus, ArrowRight, ArrowUpRight } from "lucide-react";
import { api } from "../../api/client";

const ease = [0.16, 1, 0.3, 1];
const GRADIENT = "bg-[linear-gradient(135deg,#ff9d31_22%,#e869f2_100%)]";

const FAQ_ITEMS = [
  {
    topic: "General",
    q: "What makes a digital marketing agency the best?",
    a: "The best digital marketing agency combines data-driven strategies, transparent communication, multi-channel expertise, and a track record of measurable ROI tailored to your business goals.",
  },
  {
    topic: "General",
    q: "How can a digital marketing company benefit your business?",
    a: "A digital marketing company expands your brand reach, drives targeted traffic, enhances customer engagement, optimizes conversion rates, and maximizes your overall return on investment.",
  },
  {
    topic: "General",
    q: "Why choose a digital marketing agency for your business?",
    a: "Partnering with an agency gives you access to a multidisciplinary team of experts, advanced marketing tools, and scalable campaigns without the overhead of hiring an in-house team.",
  },
  {
    topic: "Services",
    q: "What services do digital marketing agencies offer?",
    a: "Agencies offer search engine optimization (SEO), pay-per-click (PPC) advertising, social media marketing, content marketing, email automation, web development, and conversion rate optimization.",
  },
  {
    topic: "Services",
    q: "Who can benefit from digital marketing agency services?",
    a: "Businesses of all sizes—from early-stage startups and local businesses to established enterprises and B2B/B2C brands seeking scalable digital growth.",
  },
  {
    topic: "Strategy",
    q: "How is success measured in digital marketing?",
    a: "Success is tracked through key performance indicators (KPIs) such as organic traffic growth, conversion rate, cost per acquisition (CPA), return on ad spend (ROAS), and overall revenue increase.",
  },
  {
    topic: "Strategy",
    q: "How can a digital marketing company generate leads?",
    a: "Through high-intent search campaigns, targeted social advertising, optimized landing pages, compelling content magnets, and automated email nurturing sequences.",
  },
  {
    topic: "About Probey",
    q: "What sets Probey Services apart?",
    a: "Probey Services delivers end-to-end customized strategies, cutting-edge technology integration, transparent reporting, and dedicated support focused on tangible business outcomes.",
  },
  {
    topic: "Getting Started",
    q: "How can I start with a digital marketing agency?",
    a: "You can start by booking a discovery consultation with our team, where we evaluate your existing digital presence, discuss your goals, and craft a tailored roadmap.",
  },
  {
    topic: "About Probey",
    q: "Why is Probey Services the right digital marketing partner?",
    a: "With deep technical and marketing expertise, agile execution, and a client-first approach, Probey Services acts as an invested growth partner to scale your business.",
  },
];

const defaultFaqData = {
  eyebrow: "FREQUENTLY ASKED",
  titlePrefix: "Answers to the six things ",
  titleHighlight: "everyone asks",
  titleSuffix: " on the first call.",
  items: FAQ_ITEMS,
  support: {
    title: "Still have questions? We're here to help.",
    body: "Speak with our team to find the right solution for your organization.",
    cta: "Get in touch",
    href: "#contact",
  },
};

const NAVY = "#1c2a5e";

// ── Accordion Row Component ────────────────────────────────────────────────
function FAQRow({ q, a, isOpen, onToggle, onHover, onFocusOpen }) {
  const reduce = !!useReducedMotion();

  return (
    <div
      onMouseEnter={onHover}
      className={`faq-row-container border-b border-black/10 transition-colors duration-300 rounded-xl px-3.5 sm:px-5 ${
        isOpen ? "bg-white shadow-sm" : "hover:bg-white/60"
      }`}
    >
      <button
        type="button"
        onFocus={onFocusOpen}
        onClick={onToggle}
        className="group w-full py-4 sm:py-5 flex items-center justify-between text-left cursor-pointer focus:outline-none select-none"
        aria-expanded={isOpen}
      >
        <div className="flex items-center min-w-0 pr-3 sm:pr-4">
          <span className="font-urbanist text-sm sm:text-[15px] lg:text-[16px] font-bold tracking-[0.02em] leading-snug text-[var(--theme-black,#09090b)] transition-colors duration-200">
            {q}
          </span>
        </div>

        {/* Plus / Minus Control */}
        <div className="shrink-0 flex items-center justify-center ml-2">
          <motion.div
            animate={{ rotate: isOpen ? 45 : 0 }}
            transition={{ duration: 0.25, ease }}
            className={`flex h-7 w-7 sm:h-7.5 sm:w-7.5 items-center justify-center rounded-full transition-colors duration-200 ${
              isOpen
                ? "bg-[#1c2a5e] text-white"
                : "text-zinc-500 group-hover:text-[#1c2a5e] group-hover:bg-zinc-200/60"
            }`}
          >
            <Plus className="h-4 w-4" strokeWidth={2} />
          </motion.div>
        </div>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0, y: -4 }}
            animate={{ height: "auto", opacity: 1, y: 0 }}
            exit={{ height: 0, opacity: 0, y: -4 }}
            transition={reduce ? { duration: 0 } : { duration: 0.3, ease }}
            className="overflow-hidden"
            data-faq-panel=""
          >
            <div className="pb-4 sm:pb-5 pr-2 sm:pr-4 lg:min-h-[var(--faq-panel-h,auto)]">
              <p className="ty-body text-xs sm:text-[13.5px] leading-relaxed text-black/75 font-normal">
                {a}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ── Main FAQ Component ──────────────────────────────────────────────────────
export function FAQ({
  data: customData,
  category,
  topic,
  limit,
  onNavigate,
  topCutoutColor = "white",
}) {
  const [fetchedData, setFetchedData] = useState(null);
  const activeTopic = category || topic || "General";

  useEffect(() => {
    if (customData) return;
    let isMounted = true;
    api.getFaqs({ topic: activeTopic, limit })
      .then((resData) => {
        if (isMounted && resData && resData.items && resData.items.length > 0) {
          setFetchedData(resData);
        }
      })
      .catch((err) => {
        console.warn("[FaqSection API Notice]: Backend offline or unreachable. Using fallback.", err.message);
      });
    return () => { isMounted = false; };
  }, [customData, activeTopic, limit]);

  const activeData = customData || fetchedData || defaultFaqData;
  const rawItems = activeData.items || FAQ_ITEMS;

  // Filter items dynamically by activeTopic if using default fallback or unfiltered items
  const items = useMemo(() => {
    if (!rawItems || rawItems.length === 0) return FAQ_ITEMS;
    if (customData) return rawItems;

    if (activeTopic && activeTopic !== "ALL" && activeTopic !== "All") {
      const reqTopic = activeTopic.toLowerCase();
      const filtered = rawItems.filter((item) => {
        const itemTopic = (item.topic || "").toLowerCase();
        return (
          itemTopic.includes(reqTopic) ||
          reqTopic.includes(itemTopic) ||
          (reqTopic === "general" && (itemTopic === "general" || itemTopic === "about probey" || itemTopic === "strategy"))
        );
      });
      if (filtered.length > 0) return filtered;
    }

    return rawItems;
  }, [rawItems, activeTopic, customData]);

  // First question starts expanded.
  const [openId, setOpenId] = useState(() => items[0]?.q ?? null);

  useEffect(() => {
    if (items && items.length > 0) {
      setOpenId(items[0].q || items[0].question);
    }
  }, [items]);

  const handleToggle = (question) => {
    setOpenId((prev) => (prev === question ? null : question));
  };

  // Hover opens a row and leaves it open — the previously open row closes on its
  // own because only one id is ever held. Gated to real pointers so that a tap on
  // a touch device doesn't fire mouseenter and then immediately toggle it shut.
  const canHoverRef = useRef(null);
  const handleHover = (question) => {
    if (canHoverRef.current === null) {
      canHoverRef.current =
        typeof window !== "undefined" &&
        window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    }
    if (canHoverRef.current) setOpenId(question);
  };

  // Split items sequentially so order 1-10 is preserved on mobile and balanced on desktop
  const half = Math.ceil(items.length / 2);
  const leftColumn = useMemo(() => items.slice(0, half), [items, half]);
  const rightColumn = useMemo(() => items.slice(half), [items, half]);

  const measureRef = useRef(null);
  const leftColRef = useRef(null);
  const rightColRef = useRef(null);
  const [panelH, setPanelH] = useState(0);

  // Opening a row used to push everything below it — the CTA card and the rest
  // of the page — up and down. On desktop we give every answer panel the height
  // of the tallest answer, then reserve exactly one panel's worth of room in each
  // column, so the accordion occupies the same height in every state. Left as a
  // normal push-down accordion below lg, where rows are stacked and there is no
  // hover to make the movement constant.
  React.useLayoutEffect(() => {
    const measure = () => {
      const cols = [leftColRef.current, rightColRef.current].filter(Boolean);
      const isDesktop = window.matchMedia("(min-width: 1024px)").matches;

      if (!isDesktop) {
        cols.forEach((el) => {
          el.style.minHeight = "";
        });
        setPanelH(0);
        return;
      }

      // Tallest answer, measured from an off-layout copy at column width.
      let tallest = 0;
      const box = measureRef.current;
      if (box) {
        for (const child of box.children) {
          tallest = Math.max(tallest, child.offsetHeight);
        }
      }
      setPanelH(tallest);

      cols.forEach((el) => {
        el.style.minHeight = "";
        // Subtract whatever panel is open right now to get the collapsed height,
        // so the reserve is the same no matter which row happens to be open.
        const open = el.querySelector("[data-faq-panel]");
        const collapsed = el.offsetHeight - (open ? open.offsetHeight : 0);
        el.style.minHeight = `${Math.ceil(collapsed + tallest)}px`;
      });
    };

    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [items]);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((it) => ({
      "@type": "Question",
      name: it.q,
      acceptedAnswer: { "@type": "Answer", text: it.a },
    })),
  };

  return (
    <section
      id="faq"
      className="relative overflow-hidden w-full bg-[#f7f4ee] pt-16 sm:pt-20 lg:pt-24 pb-20 sm:pb-28 md:pb-32 lg:pb-40"
    >
      {/* ── Top Inverted Curve Cut (Matching Navbar Center Tab Dimensions & Curvature) ── */}
      {topCutoutColor !== "none" && topCutoutColor !== "transparent" && (
        <div className="hidden lg:block absolute left-1/2 top-0 -translate-x-1/2 z-20 w-[680px] xl:w-[880px] max-w-[calc(100vw-280px)] pointer-events-none">
          {/* Left Inverted Corner SVG */}
          <svg
            width="20"
            height="20"
            viewBox="0 0 20 20"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className={`pointer-events-none absolute -left-[19.5px] top-0 z-10 ${
              topCutoutColor === "black" ? "text-black" : "text-white"
            }`}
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
            className={`pointer-events-none absolute -right-[19.5px] top-0 z-10 ${
              topCutoutColor === "black" ? "text-black" : "text-white"
            }`}
          >
            <path d="M 0 0 L 20 0 C 8.954 0 0 8.954 0 20 Z" fill="currentColor" />
          </svg>

          {/* Central Cutout Body */}
          <div
            className={`w-full h-[54px] ${
              topCutoutColor === "black" ? "bg-black" : "bg-white"
            }`}
            style={{
              borderBottomLeftRadius: "16px",
              borderBottomRightRadius: "16px",
            }}
          />
        </div>
      )}
      <div className="max-w-8xl mx-auto px-4 sm:px-8 lg:px-14 relative z-10">
        {/* ── Top Header Row: Left Heading + Right Link ── */}
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4 lg:gap-10 pb-6 sm:pb-8 lg:pb-10 border-b border-black/10 mb-8 sm:mb-10 lg:mb-12">
          <div>
            <p className="text-[#ff9d31] text-[10px] sm:text-xs xl:text-sm font-semibold uppercase tracking-[0.15em]">
              {activeData.eyebrow || "FREQUENTLY ASKED"}
            </p>

            <h2 className="mt-2 pb-1 font-urbanist font-medium max-w-2xl text-2xl sm:text-3xl lg:text-[38px] leading-[1.15] tracking-normal text-[var(--theme-black)]">
              {activeData.titlePrefix || "Answers To The Six Things "}
              <span className="brand-gradient-text">
                {activeData.titleHighlight || "Everyone Asks"}
              </span>
              {activeData.titleSuffix || " On The First Call."}
            </h2>
          </div>

          <div className="shrink-0 pt-0.5">
            <button
              type="button"
              onClick={() => onNavigate && onNavigate("contact")}
              className="btn-skew-fill group w-full sm:w-auto"
            >
              <span>See all FAQs</span>
              <ArrowUpRight className="btn-arrow w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* ── FAQ Two-Column Accordion Layout (Responsive 1-col on mobile/tablet, 2-col on lg) ── */}
        <div className="min-h-[250px]">
          <div
            className="grid grid-cols-1 lg:grid-cols-2 gap-x-8 sm:gap-x-12 lg:gap-x-16 gap-y-0 items-start"
            style={panelH ? { "--faq-panel-h": `${panelH}px` } : undefined}
          >
            {/* Off-layout copy of every answer, used only to find the tallest one */}
            <div
              ref={measureRef}
              aria-hidden="true"
              className="col-start-1 row-start-1 h-0 overflow-hidden invisible pointer-events-none"
            >
              {items.map((item) => (
                <div key={item.q} className="px-3.5 sm:px-5">
                  <div className="pb-4 sm:pb-5 pr-2 sm:pr-4">
                    <p className="ty-body text-xs sm:text-[13.5px] leading-relaxed text-black/75 font-normal">
                      {item.a}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Left Column (Items 1 to 5) */}
            <div ref={leftColRef} className="space-y-0 col-start-1 row-start-1">
              {leftColumn.map((item) => (
                <FAQRow
                  key={item.q}
                  q={item.q}
                  a={item.a}
                  isOpen={openId === item.q}
                  onToggle={() => handleToggle(item.q)}
                  onHover={() => handleHover(item.q)}
                  onFocusOpen={() => setOpenId(item.q)}
                />
              ))}
            </div>

            {/* Right Column (Items 6 to 10) */}
            <div ref={rightColRef} className="space-y-0 lg:col-start-2 lg:row-start-1">
              {rightColumn.map((item) => (
                <FAQRow
                  key={item.q}
                  q={item.q}
                  a={item.a}
                  isOpen={openId === item.q}
                  onToggle={() => handleToggle(item.q)}
                  onHover={() => handleHover(item.q)}
                  onFocusOpen={() => setOpenId(item.q)}
                />
              ))}
            </div>
          </div>
        </div>

        {/* ── Integrated Bottom CTA ── */}
        <div
          className="card-gradient mx-auto mt-10 sm:mt-14 md:mt-16 mb-3 sm:mb-4 md:mb-5 lg:mb-6 flex max-w-3xl flex-col sm:flex-row items-center justify-between gap-4 rounded-2xl border border-black/10 p-4 sm:p-6 md:px-8 md:py-5"
        >
          <p
            className="text-xs sm:text-sm font-bold uppercase tracking-[0.06em] text-center sm:text-left font-urbanist"
            style={{ color: NAVY }}
          >
            {(activeData.support || defaultFaqData.support).title}
          </p>
          <button
            type="button"
            onClick={() => onNavigate ? onNavigate("contact") : window.location.assign((activeData.support || defaultFaqData.support).href || "#contact")}
            className="btn-skew-fill btn-skew-fill-dark group !py-2.5 !px-5 text-xs font-semibold cursor-pointer shadow-sm w-full sm:w-auto shrink-0"
          >
            <span>{(activeData.support || defaultFaqData.support).cta}</span>
            <ArrowUpRight className="btn-arrow w-3.5 h-3.5" />
          </button>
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

      {/* Structured SEO metadata */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

    </section>
  );
}

export default FAQ;
