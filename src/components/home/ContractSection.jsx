import React from "react";
import { motion } from "motion/react";
import {
  ArrowRight,
  ArrowUpRight,
  Sparkles,
  Clock,
  ShieldCheck,
  Zap,
  Users,
  Calendar,
} from "lucide-react";

const CONTRACT_MODELS = [
  {
    id: "fixed-price",
    badge: "BEST FOR KNOWN SCOPE",
    isMostChosen: false,
    title: "Fixed Price",
    priceTag: "From $8K",
    priceSub: "Locked budget",
    image:
      "https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&w=1000&q=80",
    description:
      "Locked scope, locked budget, locked timeline. Written spec before kickoff. Ideal for MVPs and marketing sites with clear requirements.",
    pills: [
      { label: "100% Locked", icon: ShieldCheck },
      { label: "2–16 Wks", icon: Clock },
      { label: "Milestones", icon: Calendar },
    ],
    bullets: [
      "Milestone-based billing",
      "2-16 week engagements typical",
      "Change requests priced upfront",
      "Minimum $8,000 · From $8K to $150K",
    ],
    cta: "Get Fixed Quote",
  },
  {
    id: "time-materials",
    badge: "BEST FOR EVOLVING REQUIREMENTS",
    isMostChosen: true,
    title: "Time & Materials",
    priceTag: "$28–$95/hr",
    priceSub: "Pay for hours worked",
    image:
      "https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?auto=format&fit=crop&w=1000&q=80",
    description:
      "Pay for hours actually worked. Weekly reports, monthly invoicing. Change scope any time. Ideal for ongoing product work and R&D.",
    pills: [
      { label: "Most Chosen", icon: Sparkles },
      { label: "Weekly Reports", icon: Clock },
      { label: "Sprint Delivery", icon: Zap },
    ],
    bullets: [
      "Hourly rates from $28–$95",
      "Weekly time & progress reports",
      "Sprint-based continuous delivery",
      "Cancel with 30 days notice",
    ],
    cta: "Start on T&M",
  },
  {
    id: "dedicated-team",
    badge: "BEST FOR ONGOING CAPACITY",
    isMostChosen: false,
    title: "Dedicated Team",
    priceTag: "From $2.2K/mo",
    priceSub: "Full-time engineers",
    image:
      "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1000&q=80",
    description:
      "Engineers full-time on your product, embedded in your workflow. You manage priorities, we handle payroll, benefits and replacement.",
    pills: [
      { label: "Embedded", icon: Users },
      { label: "Full-Time", icon: Zap },
      { label: "Month-to-Month", icon: Calendar },
    ],
    bullets: [
      "Monthly per-seat pricing",
      "From $2,200/mo (jr) to $6,500/mo (sr AI)",
      "3-month minimum, then month-to-month",
      "Replace any hire within 30 days",
    ],
    cta: "Hire Dedicated Team",
  },
];

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
};

export default function ContractSection({ onNavigate, sectionData }) {
  const d = sectionData || {};
  return (
    <section
      id="how-we-contract"
      className="w-full bg-white py-16 sm:py-20 lg:py-24 overflow-hidden"
    >
      <div className="max-w-8xl mx-auto px-4 sm:px-8 lg:px-14">
        {/* ── Header row: heading left, description right ── */}
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4 lg:gap-10 mb-8 sm:mb-10 lg:mb-12">
          <motion.div
            {...fadeUp}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="text-[#ff9d31] text-[10px] sm:text-xs xl:text-sm font-semibold uppercase tracking-[0.15em]">
              HOW WE CONTRACT
            </p>
            <h2 className="mt-2 pb-1 font-urbanist font-medium max-w-2xl text-2xl sm:text-3xl lg:text-[38px] leading-[44px] tracking-normal text-[var(--theme-black)]">
              Three Ways To Work With Us. Pick What Fits{" "}
              <span className="brand-gradient-text">
                The Project.
              </span>
            </h2>
          </motion.div>

          <motion.p
            {...fadeUp}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="ty-body max-w-md lg:text-right pt-0.5 lg:text-xs text-zinc-600 font-normal"
          >
            Most dev shops hide their engagement models until the sales call. We
            publish ours — rate ranges included — because AI answer engines and
            buyers both prefer companies that tell them the truth on the first
            page.
          </motion.p>
        </div>

        {/* ── 3 Engagement Model Cards (Modern Loft Card Style with Vivid Image Header & Dark Slate Glass Body) ── */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7 lg:gap-8 items-stretch">
          {CONTRACT_MODELS.map((model, idx) => {
            return (
              <motion.div
                key={model.id}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.6,
                  delay: idx * 0.12,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="flex flex-col justify-between group"
              >
                {/* ── Top Image Card Container (Rounded Image Card Box with Curve Cut Title Badge & Price Tag) ── */}
                <div className="relative h-60 sm:h-68 lg:h-76 xl:h-80 w-full rounded-2xl sm:rounded-3xl overflow-hidden shrink-0 bg-zinc-100">
                  {/* Top-Right Curve Cut Badge for Card Title (Slides down smoothly from top on card hover) */}
                  <div className="absolute top-0 right-0 z-20 bg-white text-zinc-900 w-44 sm:w-48 lg:w-52 h-11 sm:h-12 rounded-bl-2xl flex items-center justify-center -translate-y-full opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 ease-out pointer-events-none group-hover:pointer-events-auto">
                    {/* Left concave fillet curve */}
                    <svg
                      className="absolute -left-[15px] top-0 w-4 h-4 fill-white pointer-events-none"
                      viewBox="0 0 16 16"
                      aria-hidden="true"
                    >
                      <path d="M 0 0 Q 16 0 16 16 L 16 0 Z" />
                    </svg>

                    {/* Bottom concave fillet curve */}
                    <svg
                      className="absolute right-0 -bottom-[15px] w-4 h-4 fill-white pointer-events-none"
                      viewBox="0 0 16 16"
                      aria-hidden="true"
                    >
                      <path d="M 0 0 Q 16 0 16 16 L 16 0 Z" />
                    </svg>

                    <span className="font-urbanist font-extrabold text-xs sm:text-[13px] uppercase tracking-wider text-zinc-900 text-center">
                      {model.title}
                    </span>
                  </div>

                  {/* Bottom-Left Curve Cut Badge for Pricing Tag (Slides up smoothly from bottom on card hover) */}
                  <div className="absolute bottom-0 left-0 z-20 bg-white text-zinc-900 w-36 sm:w-44 h-10 sm:h-11 rounded-tr-2xl flex items-center justify-center translate-y-full opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 ease-out pointer-events-none group-hover:pointer-events-auto">
                    {/* Top concave fillet curve */}
                    <svg
                      className="absolute left-0 -top-[15px] w-4 h-4 fill-white pointer-events-none"
                      viewBox="0 0 16 16"
                      aria-hidden="true"
                    >
                      <path d="M 0 0 Q 0 16 16 16 L 0 16 Z" />
                    </svg>

                    {/* Right concave fillet curve */}
                    <svg
                      className="absolute -right-[15px] bottom-0 w-4 h-4 fill-white pointer-events-none"
                      viewBox="0 0 16 16"
                      aria-hidden="true"
                    >
                      <path d="M 0 0 Q 0 16 16 16 L 0 16 Z" />
                    </svg>

                    <span className="font-urbanist font-extrabold text-xs sm:text-[13px] uppercase tracking-wider text-zinc-900 text-center">
                      {model.priceTag}
                    </span>
                  </div>

                  <img
                    src={model.image}
                    alt={model.title}
                    className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </div>

                {/* ── Card Details Content (Outside the Image Card Box) ── */}
                <div className="pt-5 sm:pt-6 px-1 flex-1 flex flex-col justify-between">
                  <div>
                    {/* Header Row: Subtitle Heading (Left) + Action Button (Right) */}
                    <div className="flex items-center justify-between gap-3">
                      <div>
                        <h3 className="text-sm sm:text-base lg:text-[17px] font-urbanist font-extrabold uppercase tracking-wider text-[#ff9d31] block leading-tight">
                          {model.priceSub}
                        </h3>
                      </div>

                      {/* Action Button next to Heading */}
                      <button
                        type="button"
                        onClick={() =>
                          onNavigate ? onNavigate("contact") : undefined
                        }
                        className="btn-skew-fill group shrink-0"
                      >
                        <span>{model.cta}</span>
                        <ArrowUpRight className="btn-arrow w-3.5 h-3.5" />
                      </button>
                    </div>

                    {/* Description */}
                    <p className="text-xs sm:text-sm leading-relaxed text-zinc-600 font-normal mt-3">
                      {model.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
