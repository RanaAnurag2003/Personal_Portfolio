import React, { useState, useEffect, useRef } from "react";
import { useParams } from "react-router-dom";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useTransform,
  animate,
  useInView,
  useReducedMotion
} from "framer-motion";
import {
  CheckCircle2,
  ArrowUpRight,
  Utensils,
  Navigation,
  Cpu,
  Car,
  MapPin,
  Clock,
  ShieldCheck,
  Zap,
  Activity,
  Plus,
  Minus,
  ArrowRight,
  Laptop,
  Tablet,
  Smartphone,
  ChevronLeft,
  ChevronRight
} from "lucide-react";

import SolutionHero from "./shared/SolutionHero";
import FeatureMorphCard from "./shared/FeatureMorphCard";
import SolutionDeliveryTimeline from "./shared/SolutionDeliveryTimeline";
import FaqSection from "../home/FaqSection";
import { api } from "../../api/client";

// Timeline steps matching HireReactDeveloperPage vetting timeline pattern
const FOOD_DELIVERY_TIMELINE_STEPS = [
  {
    number: "01",
    duration: "WEEK 1–2",
    label: "DISCOVERY & BRANDING",
    title: "Discovery, Branding & System Configuration",
    description: "Brand identity applied. Cuisine categories, delivery zones, payment providers, and currencies configured. Merchant onboarding process mapped.",
    details: [
      "Brand color system, app icons & custom UI theme configuration",
      "Delivery zone geo-fencing & dynamic multi-zone pricing matrix",
      "Payment gateways (Stripe / Razorpay / Apple Pay) & escrow setup",
      "Merchant onboarding workflow & kitchen order queue rules"
    ]
  },
  {
    number: "02",
    duration: "WEEK 3–6",
    label: "CUSTOMIZATION & INTEGRATION",
    title: "Custom Feature Addition & Backend Connector Build",
    description: "Feature additions (loyalty tier logic, wallet, referrals, specific integrations). Local payment gateways connected. Custom dispatch rules built.",
    details: [
      "Sub-second Uber H3 auto-dispatch rider matching algorithm",
      "Loyalty rewards engine, cashbacks & promo coupon engine",
      "WhatsApp Business API & SMS order status notifications",
      "Kitchen Display System (KDS) & POS printer hardware connectors"
    ]
  },
  {
    number: "03",
    duration: "WEEK 7–8",
    label: "TESTING & LAUNCH",
    title: "End-to-End QA, App Store Submission & Launch",
    description: "End-to-end QA across three apps. App Store + Play Store submission. First 10 restaurants onboarded. Soft launch in one delivery zone.",
    details: [
      "Cross-device automated E2E testing across iOS & Android devices",
      "Apple App Store & Google Play Store submission management",
      "First 10 merchant partners onboarded & KDS tablets configured",
      "Rider fleet onboarding, live load test & soft launch monitoring"
    ]
  }
];

// Smooth Count-Up Animation Component on Viewport Entrance
function AnimatedCountUp({
  to,
  prefix = "",
  suffix = "",
  decimals = 0,
  className = ""
}) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const isInView = useInView(ref, { amount: 0.4 });
  const count = useMotionValue(reduce ? to : 0);
  const controls = useRef(null);

  const format = (n) => {
    const formattedNum = decimals > 0 ? n.toFixed(decimals) : Math.round(n).toString();
    return `${prefix}${formattedNum}${suffix}`;
  };

  const text = useTransform(count, (v) => format(v));

  useEffect(() => {
    if (reduce) {
      count.set(to);
      return;
    }
    if (isInView && count.get() !== to) {
      controls.current = animate(count, to, {
        duration: 1.8,
        ease: [0.16, 1, 0.3, 1],
        onComplete: () => {
          controls.current = null;
        }
      });
    } else if (!isInView) {
      controls.current?.stop();
      controls.current = null;
      count.set(0);
    }
  }, [isInView, reduce, to, count]);

  return (
    <span ref={ref} className={`inline-block whitespace-nowrap ${className}`}>
      <motion.span>{text}</motion.span>
    </span>
  );
}

export default function FoodDeliveryPage({ onNavigate, slug }) {
  const routeParams = useParams();
  const currentSlug = slug || routeParams?.slug || "food-delivery";
  const [dbSolution, setDbSolution] = useState(null);
  const [activeDemoTab, setActiveDemoTab] = useState("customer");
  const [openFaq, setOpenFaq] = useState(null);
  const [hoveredFeature, setHoveredFeature] = useState(null);

  useEffect(() => {
    let isMounted = true;
    const targetSlug = currentSlug;
    api.getSolutionBySlug(targetSlug)
      .catch(() => api.getSolutionBySlug("food-delivery"))
      .catch(() => api.getSolutionBySlug("on-demand-apps"))
      .then((data) => {
        if (isMounted && data) {
          setDbSolution(data);
        }
      })
      .catch((err) => {
        console.warn("Could not load backend solution:", err);
      });
    return () => {
      isMounted = false;
    };
  }, [currentSlug]);

      const isVideoUrl = (url) => {
    if (!url || typeof url !== "string") return false;
    const clean = url.split("?")[0].toLowerCase();
    return (
      clean.endsWith(".mp4") ||
      clean.endsWith(".webm") ||
      clean.endsWith(".mov") ||
      clean.endsWith(".ogg") ||
      clean.endsWith(".m4v") ||
      url.startsWith("data:video/") ||
      url.includes("/video/upload/") ||
      (url.includes("cloudinary.com") && url.includes("/video/"))
    );
  };

  const getMobileMediaSrc = () => {
    if (activeDemoTab === "customer" && (dbSolution?.customerAppVideo || dbSolution?.customerVideo || dbSolution?.customerAppMedia)) {
      return dbSolution.customerAppVideo || dbSolution.customerVideo || dbSolution.customerAppMedia;
    }
    if (activeDemoTab === "restaurant" && (dbSolution?.kdsVideo || dbSolution?.restaurantVideo || dbSolution?.kdsMedia)) {
      return dbSolution.kdsVideo || dbSolution.restaurantVideo || dbSolution.kdsMedia;
    }
    if (activeDemoTab === "driver" && (dbSolution?.driverVideo || dbSolution?.riderVideo || dbSolution?.driverMedia)) {
      return dbSolution.driverVideo || dbSolution.riderVideo || dbSolution.driverMedia;
    }
    return (
      dbSolution?.mobileVideo ||
      dbSolution?.mobileMedia ||
      dbSolution?.mobileUrl ||
      dbSolution?.multiDeviceShowcase?.mobileVideo ||
      dbSolution?.multiDeviceShowcase?.mobileMedia ||
      (activeDemoTab === "customer"
        ? "/images/food_delivery_customer_app.webp"
        : activeDemoTab === "restaurant"
        ? "/images/goodbelly_mobile_rock_cutout_transparent.png"
        : activeDemoTab === "driver"
        ? "/images/rider_navigation_light.webp"
        : "/images/food_delivery_customer_app.webp")
    );
  };

  const getDesktopMediaSrc = () => {
    if (activeDemoTab === "customer" && (dbSolution?.customerDesktopVideo || dbSolution?.customerDesktopMedia)) {
      return dbSolution.customerDesktopVideo || dbSolution.customerDesktopMedia;
    }
    if (activeDemoTab === "restaurant" && (dbSolution?.kdsDesktopVideo || dbSolution?.kdsDesktopMedia)) {
      return dbSolution.kdsDesktopVideo || dbSolution.kdsDesktopMedia;
    }
    if (activeDemoTab === "driver" && (dbSolution?.driverDesktopVideo || dbSolution?.driverDesktopMedia)) {
      return dbSolution.driverDesktopVideo || dbSolution.driverDesktopMedia;
    }
    if (activeDemoTab === "admin" && (dbSolution?.adminDesktopVideo || dbSolution?.dispatchVideo || dbSolution?.adminDesktopMedia)) {
      return dbSolution.adminDesktopVideo || dbSolution.dispatchVideo || dbSolution.adminDesktopMedia;
    }
    return (
      dbSolution?.desktopVideo ||
      dbSolution?.desktopMedia ||
      dbSolution?.desktopUrl ||
      dbSolution?.multiDeviceShowcase?.desktopVideo ||
      dbSolution?.multiDeviceShowcase?.desktopMedia ||
      (activeDemoTab === "customer"
        ? "/images/goodbelly_dashboard_mockup.webp"
        : activeDemoTab === "restaurant"
        ? "/images/kitchen_display_system.webp"
        : activeDemoTab === "driver"
        ? "/images/rider_navigation_light.webp"
        : "/images/admin_control_light.webp")
    );
  };

  const getTabletMediaSrc = () => {
    if (activeDemoTab === "restaurant" && (dbSolution?.kdsTabletVideo || dbSolution?.kdsTabletMedia)) {
      return dbSolution.kdsTabletVideo || dbSolution.kdsTabletMedia;
    }
    return (
      dbSolution?.tabletVideo ||
      dbSolution?.tabletMedia ||
      dbSolution?.tabletUrl ||
      dbSolution?.multiDeviceShowcase?.tabletVideo ||
      dbSolution?.multiDeviceShowcase?.tabletMedia ||
      (activeDemoTab === "restaurant"
        ? "/images/kitchen_display_system.webp"
        : activeDemoTab === "driver"
        ? "/images/rider_navigation_light.webp"
        : "/images/kitchen_display_system.webp")
    );
  };

  const mobileMediaSrc = getMobileMediaSrc();
  const desktopMediaSrc = getDesktopMediaSrc();
  const tabletMediaSrc = getTabletMediaSrc();

  const heroBgImage =
    dbSolution?.hero?.bgImage ||
    dbSolution?.bgImage ||
    dbSolution?.heroImage ||
    "/images/goodbelly_hero_bg.png";

  const challengeTitle = dbSolution?.challenge?.title || "OVERCOMING DISPATCH BOTTLENECKS AND OPERATIONAL FRICTION, 30% SAAS COMMISSION FEES.";
  const challengeImage = dbSolution?.challenge?.image || "/images/goodbelly_pc_3d_cutout_transparent.png";
  const challengeParagraphs = (dbSolution?.challenge?.paragraphs && dbSolution.challenge.paragraphs.length > 0)
    ? dbSolution.challenge.paragraphs
    : [
        "Traditional food delivery platforms like GoodBelly face severe operational friction: third-party aggregators extract up to 30% commission per order, hide customer data, and restrict brand customization. Building a custom delivery platform from scratch traditionally requires 6 to 9 months and costs over $250,000, creating a huge barrier to entry.",
        "From a technical perspective, food delivery requires real-time sub-second synchronization across three separate user roles — hungry customers ordering healthy meal bowls, kitchen prep staff managing fresh salad lines, and delivery riders on the road. Legacy solutions frequently suffer from dropped orders, inaccurate ETAs during peak lunch/dinner hours, delayed kitchen alerts, and driver dispatch latency."
      ];

  const overviewTitle = dbSolution?.overview?.title || "Rebuilding food delivery software for clarity and performance, zero SaaS fee lock-in.";
  const overviewParagraphs = (dbSolution?.overview?.paragraphs && dbSolution.overview.paragraphs.length > 0)
    ? dbSolution.overview.paragraphs
    : [
        "Probey Services delivers an enterprise-grade, turn-key food delivery platform built for scale. The system unifies three high-performance mobile applications — Consumer Super App, Kitchen Display System (KDS), and Rider Telemetry Navigation — backed by a sub-second central dispatch tower and automated payment settlement engine.",
        "By eliminating 15–30% third-party marketplace commissions and multi-month development timelines, our platform enables restaurant chains, cloud kitchens, and delivery operators to launch under their own brand within 6 to 8 weeks with 100% source code ownership."
      ];

  
  useEffect(() => {
    if (!dbSolution) return;
    const pageTitle = dbSolution.seo?.metaTitle || `${dbSolution.title || "Food Delivery App"} | ProbeySoft`;
    const metaDesc = dbSolution.seo?.metaDescription || dbSolution.description || "";
    document.title = pageTitle;

    let metaEl = document.querySelector('meta[name="description"]');
    if (!metaEl) {
      metaEl = document.createElement("meta");
      metaEl.name = "description";
      document.head.appendChild(metaEl);
    }
    metaEl.content = metaDesc;
  }, [dbSolution]);



  // Demo Apps Data
  const DEMO_APPS = [
    {
      id: "customer",
      name: "Customer App",
      role: "iOS & Android Mobile Suite",
      badge: "Sub-Second Sync",
      image: "/images/food_delivery_customer_app.webp",
      metrics: [
        { label: "Cart Sync", value: "< 12ms" },
        { label: "Order ETA", value: "Sub-Second" },
        { label: "Fill Rate", value: "99.4%" }
      ],
      highlights: [
        "Dynamic store catalog search & multi-cuisine indexing",
        "Sub-second cart checkout with Apple Pay & digital wallets",
        "Real-time WebSocket live GPS map streaming"
      ]
    },
    {
      id: "restaurant",
      name: "Merchant & Kitchen App",
      role: "KDS Kitchen Tablet Suite",
      badge: "Zero Delay Queue",
      image: "/images/kitchen_display_system.webp",
      metrics: [
        { label: "Prep Time", value: "-40% Faster" },
        { label: "Accuracy", value: "99.8%" },
        { label: "KDS Sync", value: "Instant" }
      ],
      highlights: [
        "Live Kitchen Display System (KDS) prep order queue",
        "Instant catalog stock toggles & menu availability rules",
        "Automated prep-time updates pushed directly to riders"
      ]
    },
    {
      id: "driver",
      name: "Driver Console",
      role: "Rider Telemetry Stream",
      badge: "Spatial Match < 800ms",
      image: "/images/food_driver_app_mobile.webp",
      metrics: [
        { label: "Geo Match", value: "< 800ms" },
        { label: "POD Verification", value: "OTP / Photo" },
        { label: "Earnings Payout", value: "Instant Escrow" }
      ],
      highlights: [
        "Spatial driver matching via Uber H3 geo-indexing",
        "Turn-by-turn vector map navigation & traffic avoidance",
        "Digital Proof of Delivery (POD) & OTP escrow settlement"
      ]
    },
    {
      id: "dispatch",
      name: "Dispatch Tower",
      role: "Admin Control Center",
      badge: "Kafka Event Stream",
      image: "/images/admin_analytics_dashboard.webp",
      metrics: [
        { label: "System Uptime", value: "99.99%" },
        { label: "Concurrency", value: "250k/day" },
        { label: "Surge Precision", value: "100%" }
      ],
      highlights: [
        "Real-time citywide trip heatmaps & driver density map",
        "Automated surge multipliers & dynamic delivery fee engine",
        "Merchant onboarding, commission rules & real-time analytics"
      ]
    }
  ];

  // Core Features Data
  const CORE_FEATURES = [
    {
      id: "cust",
      category: "Customer app",
      title: "Intuitive Consumer Mobile Ordering",
      image: "/images/food_customer_app_light.webp",
      items: [
        "Menu browsing & instant search indexing",
        "Cart & checkout with Apple Pay / Stripe / Paytm",
        "Live WebSocket driver GPS order tracking",
        "Loyalty points, cashbacks & promo coupon engine",
        "Rating, reviews & tip delivery driver",
        "Multi-language & saved address geo-indexing"
      ]
    },
    {
      id: "merch",
      category: "Merchant & KDS app",
      title: "Kitchen Display System & Queue",
      image: "/images/kitchen_kds_light.webp",
      items: [
        "Live order queue with audio prep notifications",
        "Menu item availability & inventory sync",
        "Kitchen prep time updates pushed to riders",
        "Auto-accept order rules & rush hour modes",
        "Daily earnings dashboard & payout reports",
        "Multi-outlet & multi-brand cloud kitchen support"
      ]
    },
    {
      id: "driv",
      category: "Driver console",
      title: "High-Yield Rider Telemetry App",
      image: "/images/rider_navigation_light.webp",
      items: [
        "Sub-second auto-dispatch job matching",
        "Turn-by-turn live route navigation stream",
        "Digital Proof of Delivery (POD) via OTP / Photo",
        "Cash on Delivery & digital wallet accounting",
        "Flexible shift management & active status toggle",
        "Driver tip tracking & instant escrow payouts"
      ]
    },
    {
      id: "tower",
      category: "Admin dispatch tower",
      title: "Central Control & Telemetry Tower",
      image: "/images/admin_control_light.webp",
      items: [
        "Real-time live order map & driver heatmap tower",
        "Merchant onboarding & store approval workflow",
        "Driver vetting, KYC & vehicle document audit",
        "Custom commission rates & dynamic surge pricing",
        "Marketing broadcasts, banners & push campaigns",
        "Financial reports, audit logs & revenue analytics"
      ]
    },
    {
      id: "pay",
      category: "Payments & billing",
      title: "Multi-Gateway Escrow Settlement",
      image: "/images/payment_escrow_light.webp",
      items: [
        "Stripe, PayPal, Razorpay & regional payment gateways",
        "Cash on Delivery (COD) with driver balance lock",
        "Multi-currency support with auto exchange conversion",
        "Split payouts between merchant, driver & platform",
        "Automated refund workflows & customer credits",
        "Weekly automated merchant bank account payouts"
      ]
    },
    {
      category: "Notifications & telemetry",
      title: "Real-Time Event Stream Engine",
      image: "/images/event_stream_light.webp",
      items: [
        "Push notifications across Customer, Merchant & Driver apps",
        "SMS alerts via Twilio, MSG91 & regional gateways",
        "WhatsApp Business API order updates & receipts",
        "Email transactional receipts & order confirmation",
        "Real-time event streaming via Apache Kafka & Redis",
        "System health metrics, alert monitoring & logs"
      ]
    }
  ];

  // Build vs Buy Matrix Data
  const MATRIX_ROWS = [
    {
      feature: "Time to launch",
      scratch: "6–9 months",
      probey: "6–8 weeks",
      saas: "1–2 weeks"
    },
    {
      feature: "Upfront cost",
      scratch: "$180K – $400K",
      probey: "$35K – $80K",
      saas: "$0 – $500"
    },
    {
      feature: "Customization ceiling",
      scratch: "Unlimited",
      probey: "Unlimited (Full Source Code)",
      saas: "Configurable only"
    },
    {
      feature: "Code & Data Ownership",
      scratch: "100% yours",
      probey: "100% yours + Transferable IP",
      saas: "Vendor's platform lock-in"
    },
    {
      feature: "Ongoing cost",
      scratch: "Full engineering team ($25k+/mo)",
      probey: "Retainer or Self-Managed",
      saas: "$50–$500/mo per store + transaction fees"
    }
  ];

  // FAQ Accordion Data
  const FAQS = [
    {
      q: "How long until we can take our first live order?",
      a: "Typically week 7 for a soft launch in one delivery zone, and full public launch by the end of week 8. For heavily regulated markets or regional payment gateways, we add 1-2 weeks for custom compliance testing."
    },
    {
      q: "Do we own 100% of the source code?",
      a: "Yes! Under the One-Time Build model, you own 100% of the source code, repositories, and intellectual property in writing. Under the License + Hosting option, full ownership transfer options kick in after 24 months or via buyout."
    },
    {
      q: "Can we host the platform on our own cloud server?",
      a: "Absolutely. The entire system deploys via Terraform infrastructure-as-code to AWS, Google Cloud, Microsoft Azure, DigitalOcean, or your private Kubernetes cluster."
    },
    {
      q: "What can we customize during the build?",
      a: "Anything you need — because you own the codebase! You can customize brand aesthetics, UI themes, delivery zone boundaries, surge pricing formulas, commission structures, payment gateways, and custom loyalty logic."
    },
    {
      q: "Which payment gateways are supported out-of-the-box?",
      a: "Stripe, PayPal, Razorpay, Paytm, Checkout.com, Adyen, Square, Payfort, Telr, Network International, Fawry, and Paystack. Cash on Delivery is built in with automated driver balance escrow limits."
    },
    {
      q: "What ongoing support is included after launch?",
      a: "Every build includes 90 days of post-launch warranty, bug fixes, and App Store / Play Store submission support at no extra charge. After 90 days, optional maintenance retainers start from $2,000/month."
    },
    {
      q: "Can the platform scale to 100,000+ orders per day?",
      a: "Yes! Built on a microservices architecture using Node.js, PostgreSQL, Redis, and Apache Kafka. Load-tested up to 250,000 orders/day in a single region with auto-scaling Kubernetes standard."
    }
  ];

  return (
    <div className="w-full bg-white text-black font-sans antialiased selection:bg-[#F4784B] selection:text-white overflow-x-clip relative">
      
      {/* ── 1. THEME-ALIGNED STICKY HERO SECTION ── */}
      <SolutionHero
        bgImage={heroBgImage}
        onPrimaryClick={() => onNavigate && onNavigate("contact")}
        onSecondaryClick={() => {
          const el = document.getElementById("pricing-section");
          if (el) el.scrollIntoView({ behavior: "smooth" });
        }}
      />

      {/* ── 2. SCROLLING CONTENT WRAPPER (Blennd Case Study Layout Structure) ── */}
      <div className="relative z-20 bg-white">

        {/* ── METRIC / COUNTER CARDS GRID (Placed Above First Overview Section) ── */}
        <section className="pt-10 sm:pt-14 pb-6 bg-white font-urbanist border-0">
          <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8">
              
              <div className="bg-white rounded-2xl sm:rounded-3xl p-1 sm:p-2 border-0 shadow-none outline-none text-center group transition-all duration-300">
                <AnimatedCountUp
                  to={13}
                  suffix="+"
                  className="text-3xl sm:text-4xl lg:text-5xl font-urbanist font-extrabold brand-gradient-text block mb-1.5 leading-none tracking-tight"
                />
                <p className="text-sm sm:text-base text-zinc-700 font-medium leading-relaxed max-w-xs mx-auto">
                  Improvement in daily order throughput velocity
                </p>
              </div>

              <div className="bg-white rounded-2xl sm:rounded-3xl p-1 sm:p-2 border-0 shadow-none outline-none text-center group transition-all duration-300">
                <AnimatedCountUp
                  to={31}
                  suffix="%"
                  className="text-3xl sm:text-4xl lg:text-5xl font-urbanist font-extrabold brand-gradient-text block mb-1.5 leading-none tracking-tight"
                />
                <p className="text-sm sm:text-base text-zinc-700 font-medium leading-relaxed max-w-xs mx-auto">
                  Increase in repeat customer order retention
                </p>
              </div>

              <div className="bg-white rounded-2xl sm:rounded-3xl p-1 sm:p-2 border-0 shadow-none outline-none text-center group transition-all duration-300">
                <AnimatedCountUp
                  to={467}
                  suffix="%"
                  className="text-3xl sm:text-4xl lg:text-5xl font-urbanist font-extrabold brand-gradient-text block mb-1.5 leading-none tracking-tight"
                />
                <p className="text-sm sm:text-base text-zinc-700 font-medium leading-relaxed max-w-xs mx-auto">
                  Increase in digital ordering conversions
                </p>
              </div>

            </div>
          </div>
        </section>


        {/* ── BLENND SECTION 1: OVERVIEW & META SIDEBAR HEADER ── */}
        <section className="pt-8 sm:pt-12 lg:pt-14 pb-4 sm:pb-6 lg:pb-8 bg-white border-0 font-urbanist">
          <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
              
              {/* Left Meta Sidebar */}
              <div className="lg:col-span-4 flex flex-col gap-8 pt-1">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="w-2 h-2 rounded-full bg-[#ff9d31] inline-block animate-pulse" />
                    <p className="text-[#ff9d31] text-xs font-semibold uppercase tracking-[0.15em]">
                      INDUSTRY
                    </p>
                  </div>
                  <span className="text-base sm:text-lg font-urbanist font-bold text-zinc-900 block">
                    Food &amp; Delivery Logistics
                  </span>
                </div>

                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="w-2 h-2 rounded-full bg-[#ff9d31] inline-block animate-pulse" />
                    <p className="text-[#ff9d31] text-xs font-semibold uppercase tracking-[0.15em]">
                      CORE PLATFORM SUITE
                    </p>
                  </div>
                  <div className="flex flex-col gap-2.5">
                    {[
                      "Consumer Ordering Super App",
                      "Kitchen Display System (KDS)",
                      "Rider Telemetry & GPS Navigation",
                      "Central Dispatch & Telemetry Tower",
                      "Multi-Gateway Escrow Settlement"
                    ].map((srv, idx) => (
                      <span key={idx} className="inline-flex items-center gap-2 text-sm font-semibold text-zinc-700">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#F4784B]" />
                        {srv}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Overview Paragraphs */}
              <div className="lg:col-span-8">
                <div className="flex items-center gap-2 mb-2">
                  <span className="w-2 h-2 rounded-full bg-[#ff9d31] inline-block animate-pulse" />
                  <p className="text-[#ff9d31] text-xs font-semibold uppercase tracking-[0.15em]">
                    PROJECT OVERVIEW
                  </p>
                </div>
                <h2 className="mt-2 font-urbanist font-bold uppercase text-zinc-950 text-2xl sm:text-3xl lg:text-[38px] leading-[44px] tracking-normal mb-6">
                  Rebuilding food delivery software for clarity and performance,{" "}
                  <span className="brand-gradient-text">
                    zero SaaS fee lock-in.
                  </span>
                </h2>
                <div className="space-y-4 text-sm sm:text-base text-zinc-600 leading-relaxed font-normal">
                  <p>
                    Probey Services delivers an enterprise-grade, turn-key food delivery platform built for scale. The system unifies three high-performance mobile applications — Consumer Super App, Kitchen Display System (KDS), and Rider Telemetry Navigation — backed by a sub-second central dispatch tower and automated payment settlement engine.
                  </p>
                  <p>
                    By eliminating 15–30% third-party marketplace commissions and multi-month development timelines, our platform enables restaurant chains, cloud kitchens, and delivery operators to launch under their own brand within 6 to 8 weeks with 100% source code ownership.
                  </p>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* ── 2. BLENND SECTION 2: METRIC / COUNTER CARDS GRID 1 ── */}
        {/* ── UNBUNDL FABER CASE STUDY CLONE: MULTI-DEVICE MOCKUP SHOWCASE ── */}
        <section className="py-14 sm:py-18 lg:py-24 bg-white border-0 font-urbanist overflow-hidden">
          <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
            
            <div className="text-center max-w-5xl mx-auto mb-10 sm:mb-14 px-2">
              <div className="flex items-center gap-2 justify-center mb-2.5">
                <span className="w-2 h-2 rounded-full bg-[#ff9d31] inline-block animate-pulse" />
                <p className="text-[#ff9d31] text-xs sm:text-sm font-semibold uppercase tracking-[0.15em]">
                  MULTI-DEVICE PLATFORM SUITE
                </p>
              </div>
              <h2 className="font-urbanist font-bold uppercase text-zinc-950 text-base sm:text-2xl md:text-3xl lg:text-[36px] xl:text-[38px] leading-tight whitespace-nowrap overflow-hidden text-ellipsis">
                Unified <span className="brand-gradient-text">Mobile, Web &amp; Kitchen Intelligence</span>
              </h2>
            </div>

            {/* Main Outer Container Wrapper with Side Padding for Overlapping Frames */}
            <div className="relative w-full max-w-[1240px] mx-auto px-4 sm:px-10 lg:px-16 pt-4 pb-12 sm:pb-16">
              
              {/* ── 1. LEFT OVERLAPPING MOBILE PHONE FRAME (Shifted Upwards) ── */}
              <div className="absolute -left-2 sm:left-0 lg:-left-6 top-[38%] -translate-y-1/2 z-40 w-[150px] sm:w-[220px] lg:w-[260px] aspect-[9/18.5] rounded-[2rem] sm:rounded-[2.6rem] border-[5px] sm:border-[8px] border-zinc-950 bg-black shadow-[0_25px_50px_-12px_rgba(0,0,0,0.35)] overflow-hidden transition-transform duration-500 hover:scale-105">
                {/* Phone Notch */}
                <div className="absolute top-2 left-1/2 -translate-x-1/2 w-14 sm:w-16 h-3 rounded-full bg-zinc-950 z-30 flex items-center justify-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-zinc-800" />
                  <span className="w-1 h-1 rounded-full bg-emerald-500/80" />
                </div>
                {/* Phone Screen */}
                <div className="w-full h-full relative overflow-hidden bg-black p-0 m-0">
                  {isVideoUrl(mobileMediaSrc) ? (
                    <video
                      key={mobileMediaSrc}
                      src={mobileMediaSrc}
                      autoPlay
                      loop
                      muted
                      playsInline
                      className="w-full h-full object-cover object-top transition-all duration-500"
                    />
                  ) : (
                    <img
                      key={mobileMediaSrc}
                      src={mobileMediaSrc}
                      alt="Consumer Mobile App Screen"
                      onError={(e) => { e.currentTarget.src = "/images/goodbelly_mobile_rock_cutout_transparent.png"; }}
                      className="w-full h-full object-cover object-top transition-all duration-500"
                    />
                  )}
                </div>
              </div>

              {/* ── 2. CENTER MAIN DESKTOP / LAPTOP CONTAINER MOCKUP (Full-Size Video Display) ── */}
              <div className="relative z-20 w-full rounded-[2rem] sm:rounded-[2.6rem] border-[3px] sm:border-[4px] border-zinc-950 bg-black shadow-2xl overflow-hidden aspect-[16/9.5] sm:aspect-[16/9] w-full">
                
                {/* Laptop Web Camera Lens Notch Dot */}
                <div className="absolute top-2 left-1/2 -translate-x-1/2 z-40 w-12 sm:w-16 h-2.5 rounded-full bg-zinc-950 border border-zinc-800/80 flex items-center justify-center gap-1.5 shadow-md">
                  <span className="w-1.5 h-1.5 rounded-full bg-zinc-800 border border-zinc-700" />
                  <span className="w-1 h-1 rounded-full bg-emerald-500/90 animate-pulse" />
                </div>

                {/* Full-Size Desktop Video / Media Container */}
                <div className="w-full h-full absolute inset-0 bg-black p-0 m-0 leading-none overflow-hidden">
                  {isVideoUrl(desktopMediaSrc) ? (
                    <video
                      key={desktopMediaSrc}
                      src={desktopMediaSrc}
                      autoPlay
                      loop
                      muted
                      playsInline
                      className="absolute inset-0 w-full h-full object-fill block p-0 m-0 border-0 transition-all duration-500"
                    />
                  ) : (
                    <img
                      key={desktopMediaSrc}
                      src={desktopMediaSrc}
                      alt="Desktop Platform Showcase"
                      onError={(e) => { e.currentTarget.src = "/images/goodbelly_hero_bg.png"; }}
                      className="absolute inset-0 w-full h-full object-fill block p-0 m-0 border-0 transition-all duration-500"
                    />
                  )}

                  {/* Left Carousel Arrow */}
                  <button
                    onClick={() => {
                      setActiveDemoTab((prev) => {
                        if (prev === "customer") return "admin";
                        if (prev === "restaurant") return "customer";
                        if (prev === "driver") return "restaurant";
                        return "driver";
                      });
                    }}
                    className="absolute left-4 top-1/2 -translate-y-1/2 z-30 w-10 h-10 rounded-full bg-black/60 hover:bg-black/80 text-white flex items-center justify-center shadow-lg hover:scale-110 transition-all cursor-pointer backdrop-blur-sm"
                    aria-label="Previous Slide"
                  >
                    <ChevronLeft className="w-5 h-5 text-white" />
                  </button>

                  {/* Right Carousel Arrow */}
                  <button
                    onClick={() => {
                      setActiveDemoTab((prev) => {
                        if (prev === "customer") return "restaurant";
                        if (prev === "restaurant") return "driver";
                        if (prev === "driver") return "admin";
                        return "customer";
                      });
                    }}
                    className="absolute right-4 top-1/2 -translate-y-1/2 z-30 w-10 h-10 rounded-full bg-black/60 hover:bg-black/80 text-white flex items-center justify-center shadow-lg hover:scale-110 transition-all cursor-pointer backdrop-blur-sm"
                    aria-label="Next Slide"
                  >
                    <ChevronRight className="w-5 h-5 text-white" />
                  </button>
                </div>

              </div>

              {/* ── 3. RIGHT OVERLAPPING TABLET FRAME (Enlarged Size) ── */}
              <div className="absolute -right-4 sm:-right-8 lg:-right-14 bottom-[20px] sm:bottom-[40px] lg:bottom-[50px] z-40 w-[260px] sm:w-[380px] lg:w-[490px] aspect-[4/3] rounded-[2rem] sm:rounded-[2.8rem] border-[6px] sm:border-[10px] border-zinc-950 bg-white shadow-[0_30px_60px_-15px_rgba(0,0,0,0.45)] overflow-hidden transition-transform duration-500 hover:scale-105">
                {/* Tablet Front Camera Lens Notch Dot */}
                <div className="absolute top-2 left-1/2 -translate-x-1/2 z-40 w-10 sm:w-12 h-2 rounded-full bg-zinc-950 border border-zinc-800/80 flex items-center justify-center gap-1.5 shadow-md">
                  <span className="w-1.5 h-1.5 rounded-full bg-zinc-800 border border-zinc-700" />
                </div>
                <div className="w-full h-full relative overflow-hidden bg-black p-0 m-0">
                  {isVideoUrl(tabletMediaSrc) ? (
                    <video
                      key={tabletMediaSrc}
                      src={tabletMediaSrc}
                      autoPlay
                      loop
                      muted
                      playsInline
                      className="w-full h-full object-cover object-center transition-all duration-500"
                    />
                  ) : (
                    <img
                      key={tabletMediaSrc}
                      src={tabletMediaSrc}
                      alt="Kitchen KDS Tablet View"
                      onError={(e) => { e.currentTarget.src = "/images/goodbelly_tablet_man_cutout_transparent.png"; }}
                      className="w-full h-full object-cover object-center transition-all duration-500"
                    />
                  )}
                </div>
              </div>

            </div>



          </div>
        </section>

        {/* ── THE CHALLENGE 2-COLUMN SECTION (PC MONITOR SHOWCASE + TEXT COPY) ── */}
        <section className="pt-4 sm:pt-6 lg:pt-8 pb-14 sm:pb-20 lg:pb-24 bg-white border-0 font-urbanist">
          <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
              
              {/* Left Column: 3D PC / Monitor Display Cutout Image (Increased Size) */}
              <div className="lg:col-span-6 flex items-center justify-center">
                <div className="w-full max-w-[680px] lg:max-w-none group transition-transform duration-500 hover:scale-[1.02]">
                  <img
                    src={dbSolution?.challenge?.image || dbSolution?.challenge?.pcCutoutImage || dbSolution?.challengeImage || dbSolution?.pcCutoutImage || "/images/goodbelly_pc_3d_cutout_transparent.png"}
                    alt="GoodBelly Admin Dispatch PC Monitor Showcase"
                    onError={(e) => { e.currentTarget.src = "/images/goodbelly_pc_3d_cutout_transparent.png"; }}
                    className="w-full h-auto object-contain shadow-none drop-shadow-none lg:scale-105 origin-center"
                  />
                </div>
              </div>

              {/* Right Column: Challenge Text Copy */}
              <div className="lg:col-span-6 flex flex-col items-start text-left">
                <div className="flex items-center gap-2 mb-2.5">
                  <span className="w-2 h-2 rounded-full bg-[#ff9d31] inline-block animate-pulse" />
                  <p className="text-[#ff9d31] text-xs font-semibold uppercase tracking-[0.15em]">
                    THE CHALLENGE
                  </p>
                </div>
                
                <h2 className="font-urbanist font-bold uppercase text-zinc-950 text-2xl sm:text-3xl lg:text-[34px] xl:text-[36px] leading-[1.2] tracking-tight mb-5">
                  OVERCOMING DISPATCH
                  <br />
                  BOTTLENECKS AND OPERATIONAL FRICTION,
                  <br />
                  <span className="brand-gradient-text text-[#F4784B] inline-block mt-0.5">
                    30% SAAS COMMISSION FEES.
                  </span>
                </h2>
                
                <div className="space-y-4 text-sm sm:text-base text-zinc-600 leading-relaxed font-normal">
                  <p>
                    Traditional food delivery platforms like GoodBelly face severe operational friction: third-party aggregators extract up to 30% commission per order, hide customer data, and restrict brand customization. Building a custom delivery platform from scratch traditionally requires 6 to 9 months and costs over $250,000, creating a huge barrier to entry.
                  </p>
                  <p>
                    From a technical perspective, food delivery requires real-time sub-second synchronization across three separate user roles — hungry customers ordering healthy meal bowls, kitchen prep staff managing fresh salad lines, and delivery riders on the road. Legacy solutions frequently suffer from dropped orders, inaccurate ETAs during peak lunch/dinner hours, delayed kitchen alerts, and driver dispatch latency.
                  </p>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* ── THE SOLUTION 2-COLUMN SECTION (TEXT ON LEFT, 3D TABLET CUTOUT ON RIGHT) ── */}
        <section className="py-14 sm:py-20 lg:py-24 bg-white border-0 font-urbanist">
          <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
              
              {/* Left Column: Solution Text Copy */}
              <div className="lg:col-span-6 flex flex-col items-start text-left">
                <div className="flex items-center gap-2 mb-2.5">
                  <span className="w-2 h-2 rounded-full bg-[#ff9d31] inline-block animate-pulse" />
                  <p className="text-[#ff9d31] text-xs font-semibold uppercase tracking-[0.15em]">
                    THE SOLUTION
                  </p>
                </div>
                
                <h2 className="font-urbanist font-bold uppercase text-zinc-950 text-2xl sm:text-3xl lg:text-[34px] xl:text-[36px] leading-[1.2] tracking-tight mb-5">
                  A CUSTOMER, KITCHEN, AND DRIVER-DRIVEN
                  <br />
                  PLATFORM ENGINEERED FOR SCALABLE LOGISTICS,
                  <br />
                  <span className="brand-gradient-text text-[#F4784B] inline-block mt-0.5">
                    BUILT AROUND ORDER VELOCITY.
                  </span>
                </h2>
                
                <div className="space-y-4 text-sm sm:text-base text-zinc-600 leading-relaxed font-normal">
                  <p>
                    Probey Services restructured food delivery around the way customers order and kitchen operations function. The platform unifies three high-performance user suites: a fast consumer app for healthy meal subscription, a dedicated Kitchen Display System (KDS) for prep staff, and turn-by-turn rider telemetry navigation.
                  </p>
                  <p>
                    Service modules clearly separate catalog indexing, custom meal bowl builders, subscription scheduling, live GPS driver tracking, and multi-gateway escrow payouts. The platform is delivered with complete source code ownership and Terraform cloud infrastructure scripts for instant deployment to AWS, GCP, or Azure.
                  </p>
                </div>
              </div>

              {/* Right Column: 3D Tablet / KDS Display Cutout Image */}
              <div className="lg:col-span-6 flex items-center justify-center">
                <div className="w-full max-w-[680px] lg:max-w-none group transition-transform duration-500 hover:scale-[1.02]">
                  <img
                    src={dbSolution?.solutionSection?.image || dbSolution?.solution?.image || dbSolution?.solution?.tabletCutoutImage || dbSolution?.solutionImage || dbSolution?.tabletCutoutImage || "/images/goodbelly_tablet_man_cutout_transparent.png"}
                    alt="GoodBelly Kitchen Display System Tablet Showcase"
                    onError={(e) => { e.currentTarget.src = "/images/goodbelly_tablet_man_cutout_transparent.png"; }}
                    className="w-full h-auto object-contain shadow-none drop-shadow-none lg:scale-105 origin-center"
                  />
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* ── THE DESIGN 2-COLUMN SECTION (3D MOBILE APP CUTOUT ON LEFT, TEXT ON RIGHT) ── */}
        <section className="py-14 sm:py-20 lg:py-24 bg-white border-0 font-urbanist">
          <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
              
              {/* Left Column: 3D Mobile App Cutout Image */}
              <div className="lg:col-span-6 flex items-center justify-center">
                <div className="w-full max-w-[680px] lg:max-w-none group transition-transform duration-500 hover:scale-[1.02]">
                  <img
                    src={dbSolution?.designSection?.image || dbSolution?.design?.image || dbSolution?.design?.mobileCutoutImage || dbSolution?.designImage || dbSolution?.mobileCutoutImage || "/images/goodbelly_mobile_rock_cutout_transparent.png"}
                    alt="GoodBelly Mobile Ordering App 3D Showcase"
                    onError={(e) => { e.currentTarget.src = "/images/goodbelly_mobile_rock_cutout_transparent.png"; }}
                    className="w-full h-auto object-contain shadow-none drop-shadow-none lg:scale-105 origin-center"
                  />
                </div>
              </div>

              {/* Right Column: Design Text Copy */}
              <div className="lg:col-span-6 flex flex-col items-start text-left">
                <div className="flex items-center gap-2 mb-2.5">
                  <span className="w-2 h-2 rounded-full bg-[#ff9d31] inline-block animate-pulse" />
                  <p className="text-[#ff9d31] text-xs font-semibold uppercase tracking-[0.15em]">
                    THE DESIGN
                  </p>
                </div>
                
                <h2 className="font-urbanist font-bold uppercase text-zinc-950 text-2xl sm:text-3xl lg:text-[34px] xl:text-[36px] leading-[1.2] tracking-tight mb-5">
                  A BOLD, HEALTHY FOOD BRAND EXPERIENCE WITH AN
                  <br />
                  APPETIZING VISUAL DESIGN SYSTEM,
                  <br />
                  <span className="brand-gradient-text text-[#F4784B] inline-block mt-0.5">
                    FRICTIONLESS CHECKOUT JOURNEY.
                  </span>
                </h2>
                
                <div className="space-y-4 text-sm sm:text-base text-zinc-600 leading-relaxed font-normal">
                  <p>
                    The visual design direction elevates GoodBelly into a premium, confident, and differentiated health food brand space. We used olive green visual system accents (#556B2F), Fraunces serif headlines, soft beige cards (#FAF8F5), smooth motion-ready drawers, and rich food bowl photography to create an interface that feels fresh, premium, and appetizing.
                  </p>
                  <p>
                    The responsive design system guarantees sub-second screen rendering across Desktop laptops, Tablet kitchen suites, and Mobile smartphones, ensuring zero UI distortion or ordering friction regardless of device size.
                  </p>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* ── BUILD VS BUY (PUBLISHED RATES TABLE DESIGN MATCHING HIRE DEVELOPERS PAGE) ── */}
        <section className="py-16 sm:py-20 lg:py-24 bg-white border-0 font-urbanist">
          <div className="w-[90vw] max-w-none mx-auto">
            
            {/* Header SEPARATE and OUTSIDE above table container */}
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8 px-2 sm:px-4">
              <div>
                <span className="text-[#ff9d31] text-[10px] sm:text-xs xl:text-sm font-semibold uppercase tracking-[0.15em] block mb-2">
                  BUY VS BUILD COMPARISON
                </span>
                <h2 className="font-urbanist font-bold uppercase text-2xl sm:text-3xl lg:text-[38px] leading-[44px] tracking-normal text-zinc-950">
                  Build from scratch or buy a SaaS,
                  <br />
                  <span className="brand-gradient-text">or start from our platform?</span>
                </h2>
              </div>
            </div>

            {/* Styled Card Container matching Published Rates Table on Hire Developers page */}
            <div className="relative group">
              <div className="relative isolate w-full overflow-hidden rounded-3xl p-6 sm:p-10 lg:p-12 text-zinc-900 bg-[#fcfaf5] border-0 shadow-none transition-all duration-500">

                {/* Floating Table Rows */}
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-separate border-spacing-y-3 min-w-[700px]">
                    <thead>
                      <tr className="text-[11px] sm:text-xs font-urbanist font-semibold uppercase tracking-[0.15em] text-[#ff9d31]">
                        <th className="py-3 px-5">COMPARE ON</th>
                        <th className="py-3 px-5">BUILD FROM SCRATCH</th>
                        <th className="py-3 px-5">PROBEY PLATFORM</th>
                        <th className="py-3 px-5">GENERIC SAAS</th>
                      </tr>
                    </thead>
                    <tbody className="text-sm sm:text-base">
                      {MATRIX_ROWS.map((row, rIdx) => {
                        const isFeatured = row.feature === "Code & Data Ownership";
                        return (
                          <tr
                            key={rIdx}
                            className={
                              isFeatured
                                ? "bg-gradient-to-r from-amber-500/20 via-orange-500/15 to-amber-200/30 backdrop-blur-md border-0 rounded-2xl transition-all duration-300 shadow-none"
                                : "bg-white border-0 transition-all duration-200 hover:bg-amber-50/50 rounded-2xl"
                            }
                          >
                            <td className="py-4.5 px-5 font-bold text-zinc-950 text-base sm:text-lg font-urbanist rounded-l-2xl">
                              <div>{row.feature}</div>
                              {isFeatured && (
                                <span className="inline-block mt-1 px-2.5 py-0.5 rounded brand-gradient text-white text-[9.5px] font-extrabold uppercase tracking-wider shadow-xs">
                                  KEY ADVANTAGE
                                </span>
                              )}
                            </td>
                            <td className="py-4.5 px-5 font-medium text-zinc-600">
                              {row.scratch}
                            </td>
                            <td className="py-4.5 px-5 font-extrabold brand-gradient-text text-base sm:text-lg">
                              {row.probey}
                            </td>
                            <td className="py-4.5 px-5 font-medium text-zinc-600 rounded-r-2xl">
                              {row.saas}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>

              </div>
            </div>

          </div>
        </section>

        {/* ── FULL PLATFORM SUITE 3D MULTI-DEVICE TRANSPARENT CUTOUT SHOWCASE ── */}
        <section className="py-10 sm:py-14 lg:py-16 bg-white font-urbanist border-0 overflow-hidden">
          <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12 flex flex-col items-center text-center">
            
            <div className="flex items-center gap-2 mb-2 justify-center">
              <span className="w-2 h-2 rounded-full bg-[#ff9d31] inline-block animate-pulse" />
              <p className="text-[#ff9d31] text-xs sm:text-sm font-semibold uppercase tracking-[0.15em]">
                ALL-IN-ONE ECOSYSTEM
              </p>
            </div>
            <h2 className="uppercase font-urbanist font-bold text-zinc-950 text-2xl sm:text-3xl lg:text-[38px] leading-[44px] mb-3">
              Unified Consumer, Kitchen &amp; <span className="brand-gradient-text">Fleet Intelligence</span>
            </h2>
            <p className="text-sm sm:text-base text-zinc-600 font-normal max-w-2xl mx-auto leading-relaxed mb-8">
              Sub-second dispatch telemetry, dynamic route optimization, and dedicated kitchen display workflows engineered for hyper-growth food delivery operations.
            </p>

            {/* 3D Transparent Cutout Image of Mobile, Laptop & Tablet */}
            <div className="w-full max-w-5xl group transform transition-all duration-500 hover:scale-[1.03]">
              <img
                src={dbSolution?.ecosystemBanner?.image || dbSolution?.ecosystemBannerImage || dbSolution?.ecosystemImage || dbSolution?.triDeviceCutout || dbSolution?.triDeviceCutoutImage || "/images/goodbelly_tri_device_cutout_transparent.png"}
                alt="GoodBelly Mobile, Laptop and Tablet 3D Platform Suite Cutout"
                onError={(e) => { e.currentTarget.src = "/images/ondemand_ecosystem_platform.jpg"; }}
                className="w-full h-auto object-contain shadow-none drop-shadow-none"
              />
            </div>

          </div>
        </section>

        {/* ── LAUNCH TIMELINE (1:1 Match to HireReactDeveloperPage Vetting Timeline) ── */}
        <SolutionDeliveryTimeline steps={FOOD_DELIVERY_TIMELINE_STEPS} />

        {/* ── PRICING MODEL ── */}
        <section id="pricing-section" className="py-16 sm:py-20 lg:py-24 bg-white border-0">
          <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
            
            <div className="flex items-center gap-2 mb-2">
              <span className="w-2 h-2 rounded-full bg-[#ff9d31] inline-block animate-pulse" aria-hidden="true" />
              <p className="text-[#ff9d31] text-xs font-semibold uppercase tracking-[0.15em]">
                LICENSING OPTIONS
              </p>
            </div>
            <h2 className="mt-2 font-urbanist font-bold uppercase text-zinc-950 text-2xl sm:text-3xl lg:text-[38px] leading-[44px] tracking-normal mb-12">
              Two ways to{" "}
              <span className="bg-gradient-to-r from-[#ff9d31] via-[#f7754d] to-[#e869f2] bg-clip-text text-transparent">
                license.
              </span>
            </h2>

            <div className="grid md:grid-cols-2 gap-8">
              {/* Card 1: One-time build (Blog Card UI Design) */}
              <motion.div
                whileHover={{ y: -6 }}
                transition={{ duration: 0.25, ease: "easeOut" }}
                className="group relative flex flex-col justify-between rounded-[28px] sm:rounded-[32px] transition-all duration-300"
              >
                {/* Inner Card Background Container */}
                <div className="relative flex flex-col justify-between h-full w-full overflow-hidden rounded-[28px] sm:rounded-[32px] p-8 sm:p-10 bg-white border-0 shadow-none">
                  <div>
                    <span className="inline-flex items-center gap-2 rounded-full bg-[#09090b] text-white px-3.5 py-1.5 text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.15em] mb-6 shadow-none">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#ff9d31] animate-pulse" />
                      RECOMMENDED
                    </span>
                    <h3 className="text-xl sm:text-2xl font-urbanist font-bold uppercase tracking-tight text-[#09090b] mb-2">
                      ONE-TIME BUILD
                    </h3>
                    <p className="text-3xl sm:text-4xl font-urbanist font-bold bg-gradient-to-r from-[#ff9d31] via-[#f7754d] to-[#e869f2] bg-clip-text text-transparent mb-6">
                      From $35K
                    </p>
                    <ul className="space-y-3.5 text-xs sm:text-sm text-zinc-700 mb-8">
                      <li className="flex items-center gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-[#F4784B] shrink-0" />
                        <span>100% source code ownership &amp; IP assignment</span>
                      </li>
                      <li className="flex items-center gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-[#F4784B] shrink-0" />
                        <span>Deploy anywhere (AWS / GCP / Azure / on-prem)</span>
                      </li>
                      <li className="flex items-center gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-[#F4784B] shrink-0" />
                        <span>90 days post-launch warranty &amp; store support</span>
                      </li>
                      <li className="flex items-center gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-[#F4784B] shrink-0" />
                        <span>Optional maintenance retainer from $2K/mo</span>
                      </li>
                    </ul>
                  </div>

                  <button
                    onClick={() => onNavigate && onNavigate("contact")}
                    className="w-full py-3.5 px-6 rounded-full bg-[#09090b] hover:bg-[#F4784B] text-white font-urbanist font-bold text-xs sm:text-sm transition-all duration-300 border-0 shadow-md cursor-pointer flex items-center justify-between group/btn"
                  >
                    <span>Choose One-Time Build</span>
                    <div className="w-7 h-7 rounded-full bg-[#ff9d31] text-zinc-900 flex items-center justify-center transition-transform duration-300 group-hover:rotate-45">
                      <ArrowUpRight className="w-4 h-4 text-zinc-900 stroke-[2.3]" />
                    </div>
                  </button>
                </div>

                {/* ── Top-Right Slide-down Cutout Notch (Blog Card Design - Outside overflow-hidden) ── */}
                <div className="absolute -top-[2px] -right-[2px] z-20 w-[55%] sm:w-[50%] bg-[#09090b] text-white rounded-tr-[28px] sm:rounded-tr-[32px] rounded-bl-[28px] pt-4 pr-3.5 pb-3.5 pl-4 sm:pt-5 sm:pr-4 sm:pb-4 sm:pl-5 text-left -translate-y-full opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] pointer-events-none group-hover:pointer-events-auto border-0 outline-none shadow-none">
                  <svg
                    width="28"
                    height="28"
                    viewBox="0 0 28 28"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="pointer-events-none absolute right-[calc(100%-1px)] top-0 text-[#09090b] block border-none outline-none"
                    shapeRendering="geometricPrecision"
                  >
                    <path
                      d="M 0 0 L 28 0 L 28 28 C 28 12.536 12.536 0 0 0 Z"
                      fill="currentColor"
                    />
                  </svg>
                  <div className="flex items-center justify-between">
                    <span className="font-urbanist font-bold text-xs uppercase text-[#ff9d31]">FULL IP OWNERSHIP</span>
                    <ArrowUpRight className="w-4 h-4 text-white group-hover:rotate-45 transition-transform duration-300" />
                  </div>
                </div>
              </motion.div>

              {/* Card 2: Licence + hosting (Blog Card UI Design) */}
              <motion.div
                whileHover={{ y: -6 }}
                transition={{ duration: 0.25, ease: "easeOut" }}
                className="group relative flex flex-col justify-between rounded-[28px] sm:rounded-[32px] transition-all duration-300"
              >
                {/* Inner Card Background Container */}
                <div className="relative flex flex-col justify-between h-full w-full overflow-hidden rounded-[28px] sm:rounded-[32px] p-8 sm:p-10 bg-[#09090b] text-white border-0 shadow-none">
                  <div className="absolute -top-12 -right-12 w-48 h-48 bg-[#3D1A5B]/40 rounded-full blur-3xl pointer-events-none" />

                  <div className="relative z-10">
                    <span className="inline-flex items-center gap-2 rounded-full bg-white/10 text-white px-3.5 py-1.5 text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.15em] mb-6 border border-white/20 shadow-sm">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#ff9d31] animate-pulse" />
                      FOR FASTER LAUNCH
                    </span>
                    <h3 className="text-xl sm:text-2xl font-urbanist font-bold uppercase tracking-tight text-white mb-2">
                      LICENCE + HOSTING
                    </h3>
                    <p className="text-3xl sm:text-4xl font-urbanist font-bold text-white mb-6">
                      From $3K/mo
                    </p>
                    <ul className="space-y-3.5 text-xs sm:text-sm text-zinc-300 mb-8">
                      <li className="flex items-center gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-[#F4784B] shrink-0" />
                        <span>Managed cloud hosting, upgrades &amp; monitoring</span>
                      </li>
                      <li className="flex items-center gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-[#F4784B] shrink-0" />
                        <span>$18K setup fee (waived at 24mo commitment)</span>
                      </li>
                      <li className="flex items-center gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-[#F4784B] shrink-0" />
                        <span>Code ownership buyout option after 24 months</span>
                      </li>
                      <li className="flex items-center gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-[#F4784B] shrink-0" />
                        <span>Zero hidden transaction fees per order</span>
                      </li>
                    </ul>
                  </div>

                  <button
                    onClick={() => onNavigate && onNavigate("contact")}
                    className="relative z-10 w-full py-3.5 px-6 rounded-full bg-white text-[#09090b] hover:bg-zinc-100 font-urbanist font-bold text-xs sm:text-sm transition-all duration-300 shadow-md cursor-pointer flex items-center justify-between group/btn"
                  >
                    <span>Choose Licence + Hosting</span>
                    <div className="w-7 h-7 rounded-full bg-[#ff9d31] text-zinc-900 flex items-center justify-center transition-transform duration-300 group-hover:rotate-45">
                      <ArrowUpRight className="w-4 h-4 text-zinc-900 stroke-[2.3]" />
                    </div>
                  </button>
                </div>

                {/* ── Top-Right Slide-down Cutout Notch (Blog Card Design - Outside overflow-hidden) ── */}
                <div className="absolute -top-[2px] -right-[2px] z-20 w-[55%] sm:w-[50%] bg-white text-zinc-950 rounded-tr-[28px] sm:rounded-tr-[32px] rounded-bl-[28px] pt-4 pr-3.5 pb-3.5 pl-4 sm:pt-5 sm:pr-4 sm:pb-4 sm:pl-5 text-left -translate-y-full opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] pointer-events-none group-hover:pointer-events-auto border-0 outline-none shadow-none">
                  <svg
                    width="28"
                    height="28"
                    viewBox="0 0 28 28"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="pointer-events-none absolute right-[calc(100%-1px)] top-0 text-white block border-none outline-none"
                    shapeRendering="geometricPrecision"
                  >
                    <path
                      d="M 0 0 L 28 0 L 28 28 C 28 12.536 12.536 0 0 0 Z"
                      fill="currentColor"
                    />
                  </svg>
                  <div className="flex items-center justify-between">
                    <span className="font-urbanist font-bold text-xs uppercase text-[#ff9d31]">Quick Launch</span>
                    <ArrowUpRight className="w-4 h-4 text-zinc-950 group-hover:rotate-45 transition-transform duration-300" />
                  </div>
                </div>
              </motion.div>
            </div>

          </div>
        </section>



        {/* ── EXPLORE MORE PLATFORMS RELATED CARDS GRID ── */}
        <section className="relative overflow-hidden w-full py-16 sm:py-20 lg:py-24 bg-[#f7f4ee] border-0 font-urbanist">
          {/* ── Top Inverted Curve Cut (Matching FAQ Section Design) ── */}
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
            
            {/* Header matching Blog & About page style */}
            <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between mb-10 sm:mb-12 gap-4 pb-6 border-b border-black/10">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <span className="w-2 h-2 rounded-full bg-[#ff9d31] inline-block animate-pulse" />
                  <p className="text-[#ff9d31] text-xs sm:text-sm font-semibold uppercase tracking-[0.15em]">
                    MORE SOLUTIONS
                  </p>
                </div>
                <h2 className="uppercase font-urbanist font-bold text-zinc-950 text-2xl sm:text-3xl lg:text-[38px] leading-[44px]">
                  Explore more <span className="brand-gradient-text">platforms</span>.
                </h2>
              </div>
              
              <button
                onClick={() => onNavigate && onNavigate("solutions")}
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-zinc-900 transition-colors hover:text-[#ff9d31] cursor-pointer"
              >
                <span>View All Solutions</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>

            {/* 3-Column Solution Cards Grid matching Navbar On-Demand Apps Category */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 sm:gap-9 md:gap-10 lg:gap-12 xl:gap-14">
              
              {/* Card 1: Ride Hailing & Taxi Booking */}
              <div
                onClick={() => onNavigate && onNavigate("food-delivery")}
                className="group flex flex-col cursor-pointer text-left"
              >
                {/* Large Media Box Wrapper (Blog Card Architecture) */}
                <div className="relative w-full transition-all duration-700 ease-out group-hover:-translate-y-2.5">
                  <div
                    className="relative h-[340px] sm:h-[380px] md:h-[400px] w-full overflow-hidden rounded-[28px] sm:rounded-[32px] border-0 outline-none shadow-none isolate"
                    style={{ transform: "translate3d(0,0,0)", WebkitMaskImage: "-webkit-radial-gradient(white, black)" }}
                  >
                    <img
                      src="/images/ondemand_hero_multiservice.webp"
                      alt="Ride Hailing & Taxi Booking"
                      className="h-full w-full object-cover object-[center_20%] border-0 outline-none transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent pointer-events-none" />

                    {/* Bottom Bar: Arrow Button (Right - visible when not hovering bottom notch) */}
                    <div className="absolute bottom-3.5 right-3.5 sm:bottom-4 sm:right-4 z-10 flex items-center justify-end pointer-events-none transition-opacity duration-300 group-hover:opacity-0">
                      <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#ff9d31] text-zinc-900 flex items-center justify-center transition-all duration-400 ease-out group-hover:rotate-45 group-hover:scale-105 shadow-none border-0 outline-none pointer-events-auto">
                        <ArrowUpRight className="w-4 h-4 sm:w-5 sm:h-5 text-zinc-900 stroke-[2.3]" />
                      </div>
                    </div>
                  </div>

                  {/* Bottom-Right Cutout Notch Tag (Blog Card Architecture) */}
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
                      <span>Explore Platform</span>
                      <span className="w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-[#F4784B] text-white flex items-center justify-center shrink-0">
                        <ArrowUpRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 stroke-[2.5]" />
                      </span>
                    </div>
                  </div>
                </div>

                <h3 className="font-urbanist font-bold text-lg sm:text-xl text-zinc-950 mt-3.5 group-hover:text-[#ff9d31] transition-colors duration-300">
                  Ride Hailing &amp; Taxi Booking
                </h3>
                <p className="text-xs sm:text-sm text-zinc-600 font-normal mt-1">
                  Real-time dispatch, surge &amp; fare engine
                </p>
              </div>

              {/* Card 2: Quick Commerce & Grocery */}
              <div
                onClick={() => onNavigate && onNavigate("food-delivery")}
                className="group flex flex-col cursor-pointer text-left"
              >
                {/* Large Media Box Wrapper (Blog Card Architecture) */}
                <div className="relative w-full transition-all duration-700 ease-out group-hover:-translate-y-2.5">
                  <div
                    className="relative h-[340px] sm:h-[380px] md:h-[400px] w-full overflow-hidden rounded-[28px] sm:rounded-[32px] border-0 outline-none shadow-none isolate"
                    style={{ transform: "translate3d(0,0,0)", WebkitMaskImage: "-webkit-radial-gradient(white, black)" }}
                  >
                    <img
                      src="/images/ondemand_hero_multiservice.webp"
                      alt="Quick Commerce & Grocery"
                      className="h-full w-full object-cover object-[center_20%] border-0 outline-none transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent pointer-events-none" />

                    {/* Bottom Bar: Arrow Button (Right - visible when not hovering bottom notch) */}
                    <div className="absolute bottom-3.5 right-3.5 sm:bottom-4 sm:right-4 z-10 flex items-center justify-end pointer-events-none transition-opacity duration-300 group-hover:opacity-0">
                      <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#ff9d31] text-zinc-900 flex items-center justify-center transition-all duration-400 ease-out group-hover:rotate-45 group-hover:scale-105 shadow-none border-0 outline-none pointer-events-auto">
                        <ArrowUpRight className="w-4 h-4 sm:w-5 sm:h-5 text-zinc-900 stroke-[2.3]" />
                      </div>
                    </div>
                  </div>

                  {/* Bottom-Right Cutout Notch Tag (Blog Card Architecture) */}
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
                      <span>Explore Platform</span>
                      <span className="w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-[#F4784B] text-white flex items-center justify-center shrink-0">
                        <ArrowUpRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 stroke-[2.5]" />
                      </span>
                    </div>
                  </div>
                </div>

                <h3 className="font-urbanist font-bold text-lg sm:text-xl text-zinc-950 mt-3.5 group-hover:text-[#ff9d31] transition-colors duration-300">
                  Quick Commerce &amp; Grocery
                </h3>
                <p className="text-xs sm:text-sm text-zinc-600 font-normal mt-1">
                  Dark store 15-min delivery logic
                </p>
              </div>

              {/* Card 3: Courier & Parcel Logistics */}
              <div
                onClick={() => onNavigate && onNavigate("contact")}
                className="group flex flex-col cursor-pointer text-left"
              >
                {/* Large Media Box Wrapper (Blog Card Architecture) */}
                <div className="relative w-full transition-all duration-700 ease-out group-hover:-translate-y-2.5">
                  <div
                    className="relative h-[340px] sm:h-[380px] md:h-[400px] w-full overflow-hidden rounded-[28px] sm:rounded-[32px] border-0 outline-none shadow-none isolate"
                    style={{ transform: "translate3d(0,0,0)", WebkitMaskImage: "-webkit-radial-gradient(white, black)" }}
                  >
                    <img
                      src="/images/ondemand_hero_multiservice.webp"
                      alt="Courier & Parcel Logistics"
                      className="h-full w-full object-cover object-[center_20%] border-0 outline-none transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent pointer-events-none" />

                    {/* Bottom Bar: Arrow Button (Right - visible when not hovering bottom notch) */}
                    <div className="absolute bottom-3.5 right-3.5 sm:bottom-4 sm:right-4 z-10 flex items-center justify-end pointer-events-none transition-opacity duration-300 group-hover:opacity-0">
                      <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#ff9d31] text-zinc-900 flex items-center justify-center transition-all duration-400 ease-out group-hover:rotate-45 group-hover:scale-105 shadow-none border-0 outline-none pointer-events-auto">
                        <ArrowUpRight className="w-4 h-4 sm:w-5 sm:h-5 text-zinc-900 stroke-[2.3]" />
                      </div>
                    </div>
                  </div>

                  {/* Bottom-Right Cutout Notch Tag (Blog Card Architecture) */}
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
                      <span>Explore Platform</span>
                      <span className="w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-[#F4784B] text-white flex items-center justify-center shrink-0">
                        <ArrowUpRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 stroke-[2.5]" />
                      </span>
                    </div>
                  </div>
                </div>

                <h3 className="font-urbanist font-bold text-lg sm:text-xl text-zinc-950 mt-3.5 group-hover:text-[#ff9d31] transition-colors duration-300">
                  Courier &amp; Parcel Logistics
                </h3>
                <p className="text-xs sm:text-sm text-zinc-600 font-normal mt-1">
                  Multi-stop routing &amp; fleet dispatch
                </p>
              </div>

            </div>

          </div>

          {/* ── Bottom Inverted Curve Cut (Matching FAQ Section Design) ── */}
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

        {/* ── METRIC / COUNTER CARDS GRID ── */}
        <section className="py-14 sm:py-18 lg:py-24 bg-white font-urbanist border-0">
          <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8">
              
              <div className="bg-white rounded-2xl sm:rounded-3xl p-1 sm:p-2 border-0 shadow-none outline-none text-center group transition-all duration-300">
                <AnimatedCountUp
                  to={13}
                  suffix="+"
                  className="text-3xl sm:text-4xl lg:text-5xl font-urbanist font-extrabold brand-gradient-text block mb-1.5 leading-none tracking-tight"
                />
                <p className="text-sm sm:text-base text-zinc-700 font-medium leading-relaxed max-w-xs mx-auto">
                  Improvement in daily order throughput velocity
                </p>
              </div>

              <div className="bg-white rounded-2xl sm:rounded-3xl p-1 sm:p-2 border-0 shadow-none outline-none text-center group transition-all duration-300">
                <AnimatedCountUp
                  to={31}
                  suffix="%"
                  className="text-3xl sm:text-4xl lg:text-5xl font-urbanist font-extrabold brand-gradient-text block mb-1.5 leading-none tracking-tight"
                />
                <p className="text-sm sm:text-base text-zinc-700 font-medium leading-relaxed max-w-xs mx-auto">
                  Increase in repeat customer order retention
                </p>
              </div>

              <div className="bg-white rounded-2xl sm:rounded-3xl p-1 sm:p-2 border-0 shadow-none outline-none text-center group transition-all duration-300">
                <AnimatedCountUp
                  to={467}
                  suffix="%"
                  className="text-3xl sm:text-4xl lg:text-5xl font-urbanist font-extrabold brand-gradient-text block mb-1.5 leading-none tracking-tight"
                />
                <p className="text-sm sm:text-base text-zinc-700 font-medium leading-relaxed max-w-xs mx-auto">
                  Increase in digital ordering conversions
                </p>
              </div>

            </div>
          </div>
        </section>

        {/* ── FREQUENTLY ASKED QUESTIONS (FAQS) ACCORDION (1:1 Home Page FAQ Section Design) ── */}
        <FaqSection
          category="Solutions"
          onNavigate={onNavigate}
          data={{
            eyebrow: "FREQUENTLY ASKED",
            titlePrefix: "Food & On-Demand delivery app — ",
            titleHighlight: "FAQs",
            titleSuffix: ".",
            items: FAQS,
            support: {
              title: "Still have questions about food & delivery apps?",
              body: "Speak with our technical team to discuss your project requirements.",
              cta: "Get in touch",
              href: "#contact",
            },
          }}
        />

        {/* ── FINAL CALL-TO-ACTION BANNER (Matches Blog Page Banner Lines 950-980) ── */}
        <div className="w-full bg-white py-16 sm:py-20 lg:py-24 relative z-30">
          <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 relative z-50">
            <div className="bg-[#000000] text-white rounded-[28px] p-10 sm:p-16 text-center relative overflow-hidden shadow-2xl">
              <div className="max-w-3xl mx-auto relative z-10">
                <div className="font-mono text-xs uppercase tracking-widest text-zinc-400 mb-4">
                  Collaborate With Probey
                </div>
                <h2 className="text-2xl sm:text-3xl lg:text-[38px] leading-[44px] font-bold tracking-tight text-white mb-6 font-urbanist uppercase">
                  Let&apos;s build your
                  <br />
                  <span className="brand-gradient-text">platform</span>.
                </h2>
                <p className="text-base sm:text-xl text-zinc-400 max-w-xl mx-auto mb-8 font-normal">
                  Partner with our team of engineers and product strategists to launch your custom food and on-demand delivery app platform.
                </p>
                <button
                  onClick={() => onNavigate && onNavigate("contact")}
                  className="group inline-flex items-center gap-2 bg-white hover:bg-[#F4784B] hover:text-white text-black px-6 py-3 rounded-full text-sm font-semibold transition-all duration-300 no-underline cursor-pointer"
                >
                  <span>Book a free demo</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </button>
              </div>

              {/* Mountain Ranges Line Sketch Overlay matching Blog Page CTA */}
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