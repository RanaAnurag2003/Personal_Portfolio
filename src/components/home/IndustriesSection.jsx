import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Stethoscope,
  CreditCard,
  ShoppingCart,
  GraduationCap,
  Truck,
  Building,
  Car,
  Zap,
  Clapperboard,
  Factory,
  ShieldCheck,
  RadioTower,
  Sprout,
  Plane,
  Gamepad2,
  Scale,
  FlaskConical,
  Landmark,
  Hotel,
  Lock,
  Megaphone,
  Leaf,
  Users,
  UtensilsCrossed,
  Shirt,
  Ship,
  HardHat,
  Pickaxe,
  Dumbbell,
  Coins,
  Plus,
  Minus,
} from "lucide-react";
import { api } from "../../api/client";

const ICON_MAP = {
  stethoscope: Stethoscope,
  healthcare: Stethoscope,
  health: Stethoscope,
  medtech: Stethoscope,
  creditcard: CreditCard,
  fintech: CreditCard,
  banking: CreditCard,
  shoppingcart: ShoppingCart,
  ecommerce: ShoppingCart,
  retail: ShoppingCart,
  graduationcap: GraduationCap,
  edtech: GraduationCap,
  education: GraduationCap,
  truck: Truck,
  logistics: Truck,
  supplychain: Truck,
  building: Building,
  realestate: Building,
  proptech: Building,
  car: Car,
  automotive: Car,
  mobility: Car,
  zap: Zap,
  energy: Zap,
  utilities: Zap,
  clapperboard: Clapperboard,
  media: Clapperboard,
  entertainment: Clapperboard,
  factory: Factory,
  manufacturing: Factory,
  industry: Factory,
  shieldcheck: ShieldCheck,
  insurtech: ShieldCheck,
  risk: ShieldCheck,
  radiotower: RadioTower,
  telecommunications: RadioTower,
  telecom: RadioTower,
  sprout: Sprout,
  agriculture: Sprout,
  agtech: Sprout,
  plane: Plane,
  aerospace: Plane,
  defense: Plane,
  gamepad2: Gamepad2,
  gaming: Gamepad2,
  esports: Gamepad2,
  scale: Scale,
  legaltech: Scale,
  legal: Scale,
  flaskconical: FlaskConical,
  biotech: FlaskConical,
  lifesciences: FlaskConical,
  landmark: Landmark,
  govtech: Landmark,
  publicsector: Landmark,
  hotel: Hotel,
  hospitality: Hotel,
  tourism: Hotel,
  lock: Lock,
  cybersecurity: Lock,
  mssp: Lock,
  megaphone: Megaphone,
  martech: Megaphone,
  adtech: Megaphone,
  leaf: Leaf,
  cleantech: Leaf,
  esg: Leaf,
  users: Users,
  hrtech: Users,
  peopleops: Users,
  utensilscrossed: UtensilsCrossed,
  food: UtensilsCrossed,
  restauranttech: UtensilsCrossed,
  shirt: Shirt,
  fashion: Shirt,
  luxurytech: Shirt,
  ship: Ship,
  maritime: Ship,
  shipping: Ship,
  hardhat: HardHat,
  construction: HardHat,
  contech: HardHat,
  pickaxe: Pickaxe,
  mining: Pickaxe,
  metals: Pickaxe,
  dumbbell: Dumbbell,
  sports: Dumbbell,
  fitnesstech: Dumbbell,
  coins: Coins,
  web3: Coins,
  crypto: Coins,
};

function getIconForIndustry(slug = "", name = "") {
  const key = (slug + " " + name).toLowerCase().replace(/[^a-z0-9]/g, "");
  for (const [k, IconComponent] of Object.entries(ICON_MAP)) {
    if (key.includes(k)) return IconComponent;
  }
  return Building;
}

const UNSPLASH = (id) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1200&q=75`;
const IMG_FALLBACK = "/hero-bg/hero-bg.webp";

const INDUSTRIES = [
  // Page 1 (1 - 6)
  {
    name: "Healthcare & MedTech",
    page: "healthcare",
    Icon: Stethoscope,
    tags: ["HIPAA", "HL7 / FHIR", "DICOM", "IEC 62304", "22 platforms shipped"],
    image: "/industries/healthcare.png",
  },
  {
    name: "FinTech & Banking",
    Icon: CreditCard,
    tags: ["PCI DSS", "SOC 2", "PSD2", "KYC / AML", "31 apps shipped"],
    image: "/industries/banking.png",
  },
  {
    name: "Retail & E-commerce",
    Icon: ShoppingCart,
    tags: ["Shopify Plus", "Headless commerce", "Marketplaces", "47 launches"],
    image: "/industries/ecommerce.png",
  },
  {
    name: "EdTech & E-Learning",
    Icon: GraduationCap,
    tags: ["LMS", "Adaptive learning", "SIS integration", "SCORM / xAPI"],
    image: "/industries/education.png",
  },
  {
    name: "Logistics & Supply Chain",
    Icon: Truck,
    tags: ["Real-time visibility", "WMS", "TMS", "Fleet IoT", "19 platforms"],
    image: "/industries/logistics.png",
  },
  {
    name: "Real Estate & PropTech",
    Icon: Building,
    tags: ["MLS / IDX", "Virtual Tours", "REIT Analytics", "Tenant Portals"],
    image: "/industries/estate.png",
  },

  // Page 2 (7 - 12)
  {
    name: "Automotive & Mobility",
    Icon: Car,
    tags: ["CAN Bus", "Telematics", "EV Charging", "AutoSAR", "Fleet IoT"],
    image: UNSPLASH("photo-1503376780353-7e6692767b70"),
  },
  {
    name: "Energy & Utilities",
    Icon: Zap,
    tags: ["Smart Grid", "SCADA", "AMI", "Renewable Forecasting", "NERC CIP"],
    image: UNSPLASH("photo-1473341304170-971dccb5ac1e"),
  },
  {
    name: "Media & Entertainment",
    Icon: Clapperboard,
    tags: ["HLS / DASH", "DRM", "WebRTC", "Transcoding", "OTT Apps"],
    image: UNSPLASH("photo-1514525253161-7a46d19cd819"),
  },
  {
    name: "Manufacturing & Industry 4.0",
    Icon: Factory,
    tags: ["MES", "IIoT", "SCADA", "Shop-floor", "OEE", "26 systems"],
    image: UNSPLASH("photo-1565793298595-6a879b1d9492"),
  },
  {
    name: "InsurTech & Risk",
    Icon: ShieldCheck,
    tags: ["Underwriting AI", "Claims Automation", "ACORD", "Parametric"],
    image: UNSPLASH("photo-1450133064473-71024230f91b"),
  },
  {
    name: "Telecommunications",
    Icon: RadioTower,
    tags: ["5G Core", "OSS / BSS", "VoIP / SIP", "eSIM", "SDN / NFV"],
    image: UNSPLASH("photo-1544197150-b99a580bb7a8"),
  },

  // Page 3 (13 - 18)
  {
    name: "Agriculture & AgTech",
    Icon: Sprout,
    tags: ["ISOBUS", "NDVI Satellite", "Soil Sensors", "Yield Prediction"],
    image: UNSPLASH("photo-1500937386664-56d1dfef3854"),
  },
  {
    name: "Aerospace & Defense",
    Icon: Plane,
    tags: ["DO-178C", "ITAR", "Telemetry", "Avionics", "AS9100"],
    image: UNSPLASH("photo-1540959733332-eab4deabeeaf"),
  },
  {
    name: "Gaming & Esports",
    Icon: Gamepad2,
    tags: ["Unreal / Unity", "Netcode", "Matchmaking", "Anti-Cheat", "WebSockets"],
    image: UNSPLASH("photo-1538481199705-c710c4e965fc"),
  },
  {
    name: "LegalTech",
    Icon: Scale,
    tags: ["CLM", "eDiscovery", "Document AI", "Matter Management", "SOC 2"],
    image: UNSPLASH("photo-1589829545856-d10d557cf95f"),
  },
  {
    name: "BioTech & Life Sciences",
    Icon: FlaskConical,
    tags: ["LIMS", "21 CFR Part 11", "Genomics", "Electronic Lab Notebooks"],
    image: UNSPLASH("photo-1532187863486-abf9dbad1b69"),
  },
  {
    name: "GovTech & Public Sector",
    Icon: Landmark,
    tags: ["FedRAMP", "Section 508", "GovCloud", "Digital Identity", "WCAG 2.1"],
    image: UNSPLASH("photo-1541872703-74c5e44368f9"),
  },

  // Page 4 (19 - 24)
  {
    name: "Hospitality & Tourism",
    Icon: Hotel,
    tags: ["PMS Integration", "Channel Managers", "OTA Booking", "Contactless"],
    image: UNSPLASH("photo-1566073771259-6a8506099945"),
  },
  {
    name: "Cybersecurity & MSSP",
    Icon: Lock,
    tags: ["SIEM / SOAR", "Zero Trust", "EDR", "Threat Intel", "MITRE ATT&CK"],
    image: UNSPLASH("photo-1563986768609-322da13575f3"),
  },
  {
    name: "MarTech & AdTech",
    Icon: Megaphone,
    tags: ["CDP", "OpenRTB", "Attribution Modeling", "DSP / SSP", "Server-Side"],
    image: UNSPLASH("photo-1460925895917-afdab827c52f"),
  },
  {
    name: "CleanTech & ESG",
    Icon: Leaf,
    tags: ["GHG Protocol", "Scope 1-3 Accounting", "Carbon Offsets", "IoT Energy"],
    image: UNSPLASH("photo-1497435334941-8c899ee9e8e9"),
  },
  {
    name: "HRTech & People Ops",
    Icon: Users,
    tags: ["ATS Integration", "Payroll APIs", "Employee eNPS", "HRIS Sync"],
    image: UNSPLASH("photo-1522071820081-009f0129c71c"),
  },
  {
    name: "Food & RestaurantTech",
    Icon: UtensilsCrossed,
    tags: ["KDS", "Ghost Kitchens", "Inventory Sync", "Aggregator APIs"],
    image: UNSPLASH("photo-1517248135467-4c7edcad34c4"),
  },

  // Page 5 (25 - 30)
  {
    name: "Fashion & Luxury Tech",
    Icon: Shirt,
    tags: ["3D CAD / Clo3D", "RFID Tracking", "Virtual Try-On", "Circular Resale"],
    image: UNSPLASH("photo-1490481651871-ab68de25d43d"),
  },
  {
    name: "Maritime & Shipping",
    Icon: Ship,
    tags: ["AIS Tracking", "Port Logistics", "e-Bills of Lading", "IMO 2020"],
    image: UNSPLASH("photo-1559136555-9303baea8ebd"),
  },
  {
    name: "Construction & ConTech",
    Icon: HardHat,
    tags: ["BIM / IFC", "Procore APIs", "Jobsite Cameras", "Safety Telemetry"],
    image: UNSPLASH("photo-1504307651254-35680f356dfd"),
  },
  {
    name: "Mining & Metals",
    Icon: Pickaxe,
    tags: ["Autonomous Haulage", "Geological GIS", "SCADA Fleet", "Tailings IoT"],
    image: UNSPLASH("photo-1578328819058-b69f3a3b0f6b"),
  },
  {
    name: "Sports & FitnessTech",
    Icon: Dumbbell,
    tags: ["BLE Wearables", "Computer Vision Tracking", "Heart Rate SDKs", "Leaderboards"],
    image: UNSPLASH("photo-1517838277536-f5f99be501cd"),
  },
  {
    name: "Web3 & Crypto",
    Icon: Coins,
    tags: ["EVM Smart Contracts", "Subgraphs", "MPC Wallets", "ZK Proofs", "DEX APIs"],
    image: UNSPLASH("photo-1622979135225-d2ba269bc1df"),
  },
];

const ITEMS_PER_PAGE = 6;

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.25 },
};

export default function IndustriesSection({ onNavigate, sectionData }) {
  const d = sectionData || {};
  const [currentPage, setCurrentPage] = useState(0);
  const [open, setOpen] = useState(0);
  const [dbIndustries, setDbIndustries] = useState([]);

  useEffect(() => {
    let isMounted = true;
    api
      .getIndustries({ limit: 100 })
      .then((res) => {
        if (!isMounted) return;
        const items = res?.data?.items || res?.items || (Array.isArray(res) ? res : []);
        if (items && items.length > 0) {
          setDbIndustries(items);
        }
      })
      .catch((err) => {
        console.warn("Could not fetch industries list from backend:", err);
      });
    return () => {
      isMounted = false;
    };
  }, []);

  const rawItems =
    Array.isArray(d.items) && d.items.length > 0
      ? d.items
      : dbIndustries.length > 0
      ? dbIndustries
      : INDUSTRIES;

  const allIndustries = rawItems.map((item, idx) => {
    let tags = [];
    if (Array.isArray(item.tags) && item.tags.length > 0) {
      tags = item.tags;
    } else if (item.regulations?.items && item.regulations.items.length > 0) {
      tags = item.regulations.items.map((r) => r.badge || r.title || r.name).filter(Boolean);
    } else if (item.challenges?.items && item.challenges.items.length > 0) {
      tags = item.challenges.items.map((c) => c.title).filter(Boolean);
    } else if (item.category) {
      tags = typeof item.category === "string" ? item.category.split(",").map((s) => s.trim()) : [item.category];
    } else if (item.subtitle) {
      tags = [item.subtitle];
    } else if (item.badge) {
      tags = [item.badge];
    }
    if (tags.length === 0) {
      tags = ["Enterprise Solution", "Cloud Ready", "SOC 2"];
    }

    const rawTitle = item.title || item.name || item.categoryName || "";
    const titleStr = rawTitle.replace(/\s+software\s+development/gi, "").trim();
    const rawSlug =
      item.slug ||
      (titleStr
        ? titleStr.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")
        : "healthcare");
    const targetPath = item.link || (rawSlug.startsWith("/industries/") ? rawSlug : `/industries/${rawSlug}`);

    const fallbackStaticImg = INDUSTRIES[idx] ? INDUSTRIES[idx].image : "/hero-bg/hero-bg.webp";
    const resolvedImage =
      item.image ||
      item.mediaUrl ||
      item.imgUrl ||
      item.heroImage ||
      item.hero?.bgImage ||
      item.hoverPhoto ||
      item.cardImage ||
      fallbackStaticImg;

    return {
      name: titleStr || rawSlug,
      page: targetPath,
      Icon: getIconForIndustry(rawSlug, titleStr),
      tags: tags.slice(0, 5),
      image: resolvedImage,
    };
  });

  const TOTAL_PAGES = Math.ceil(allIndustries.length / ITEMS_PER_PAGE);

  const startIndex = currentPage * ITEMS_PER_PAGE;
  const currentIndustries = allIndustries.slice(
    startIndex,
    startIndex + ITEMS_PER_PAGE
  );

  const handleNextPage = () => {
    const nextP = (currentPage + 1) % TOTAL_PAGES;
    setCurrentPage(nextP);
    setOpen(nextP * ITEMS_PER_PAGE);
  };

  const handlePrevPage = () => {
    const prevP = (currentPage - 1 + TOTAL_PAGES) % TOTAL_PAGES;
    setCurrentPage(prevP);
    setOpen(prevP * ITEMS_PER_PAGE);
  };

  const badgeText = d.badge || "Where the rules actually matter";
  const titleText = d.title || (
    <>
      Industry Expertise Where Compliance{" "}
      <span className="brand-gradient-text">
        Isn&rsquo;t Optional.
      </span>
    </>
  );
  const descriptionText =
    d.description || d.subtitle ||
    `We name the specific standards, integrations and workflows for each vertical — because "we work in healthcare" without HIPAA and HL7 in the same sentence means nothing.`;

  return (
    <section className="w-full bg-white pt-16 sm:pt-20 lg:pt-24 pb-16 sm:pb-20 lg:pb-24">
      <div className="max-w-8xl mx-auto px-4 sm:px-8 lg:px-14">
        {/* ── Header row: heading left, description + Explore All button right ── */}
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4 lg:gap-10">
          <motion.div
            {...fadeUp}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="text-[#ff9d31] text-[10px] sm:text-xs xl:text-sm font-semibold uppercase tracking-[0.15em]">
              {badgeText}
            </p>
            <h2 className="mt-2 pb-1 font-urbanist font-medium max-w-2xl text-2xl sm:text-3xl lg:text-[38px] leading-[1.15] tracking-normal text-[var(--theme-black)]">
              {titleText}
            </h2>
          </motion.div>

          <motion.div
            {...fadeUp}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col items-start lg:items-end gap-3 max-w-md pt-0.5"
          >
            <p className="ty-body lg:text-right lg:text-xs text-zinc-600">
              {descriptionText}
            </p>
            <button
              type="button"
              onClick={() => onNavigate && onNavigate("industry")}
              className="btn-skew-fill group shrink-0"
            >
              <span>Explore All</span>
              <ArrowUpRight className="btn-arrow w-3.5 h-3.5" />
            </button>
          </motion.div>
        </div>

        {/* ── Content grid: image left (equal height), accordion right ── */}
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-stretch mt-8 sm:mt-10 lg:mt-12">
          <motion.div
            {...fadeUp}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 h-full flex flex-col"
          >
            <div className="relative overflow-hidden rounded-[28px] sm:rounded-3xl bg-zinc-100 flex-1 min-h-[300px] sm:min-h-[380px] h-full w-full">
              <AnimatePresence mode="wait" initial={false}>
                <motion.img
                  key={open}
                  src={allIndustries[open]?.image ?? IMG_FALLBACK}
                  alt={allIndustries[open]?.name ?? ""}
                  loading="lazy"
                  onError={(e) => {
                    e.currentTarget.src = IMG_FALLBACK;
                  }}
                  initial={{ opacity: 0, scale: 1.03 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  className="w-full h-full object-cover absolute inset-0"
                />
              </AnimatePresence>
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
              <span className="absolute left-6 bottom-6 text-white font-urbanist font-bold text-lg drop-shadow-md">
                {allIndustries[open]?.name ?? "Every industry"}
              </span>
            </div>
          </motion.div>

          {/* ── RIGHT: industry accordion (Paginated 6 per page) ── */}
          <motion.div
            {...fadeUp}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col h-full"
          >
            <div className="card-gradient relative overflow-hidden rounded-[28px] sm:rounded-3xl shadow-xs flex-1 flex flex-col justify-between p-2 sm:p-3">
              <AnimatePresence mode="wait" initial={false}>
                <motion.ul
                  key={currentPage}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                  className="relative flex flex-col gap-1"
                >
                  {currentIndustries.map((item, i) => {
                    const globalIndex = startIndex + i;
                    const isOpen = open === globalIndex;
                    const { Icon } = item;
                    return (
                      <li
                        key={item.name + globalIndex}
                        onMouseEnter={() => setOpen(globalIndex)}
                        className={`transition-all duration-300 rounded-2xl ${
                          isOpen
                            ? "bg-white/40 shadow-2xs backdrop-blur-xs"
                            : "hover:bg-white/20"
                        }`}
                      >
                        <button
                          type="button"
                          onFocus={() => setOpen(globalIndex)}
                          onClick={() => setOpen(isOpen ? -1 : globalIndex)}
                          aria-expanded={isOpen}
                          className="w-full flex items-center justify-between gap-4 px-6 sm:px-8 py-4.5 sm:py-5 text-left cursor-pointer transition-opacity hover:opacity-90"
                        >
                          <span className="flex items-center gap-3.5">
                            <span className="text-xs sm:text-[13px] font-urbanist font-bold text-[#192238]/75 shrink-0 w-5">
                              {globalIndex + 1}.
                            </span>
                            <Icon
                              className="w-4 h-4 shrink-0 text-[#192238]"
                              strokeWidth={1.8}
                            />
                            <span className="text-xs sm:text-[13px] font-urbanist font-extrabold uppercase tracking-[0.14em] text-[#192238]">
                              {item.name}
                            </span>
                          </span>
                          <span className="shrink-0 text-zinc-700">
                            {isOpen ? (
                              <Minus className="w-4 h-4" strokeWidth={2} />
                            ) : (
                              <Plus className="w-4 h-4" strokeWidth={2} />
                            )}
                          </span>
                        </button>

                        <AnimatePresence initial={false}>
                          {isOpen && (
                            <motion.div
                              key="content"
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{
                                height: { duration: 0.35, ease: [0.16, 1, 0.3, 1] },
                                opacity: { duration: 0.25, ease: "easeOut" },
                              }}
                              className="overflow-hidden"
                            >
                              <motion.div
                                initial={{ y: 6 }}
                                animate={{ y: 0 }}
                                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                                className="flex flex-wrap gap-2.5 px-6 sm:px-8 pb-5.5 pt-1 pl-14 sm:pl-17"
                              >
                                {item.tags.map((tag, tIdx) => (
                                  <span
                                    key={tIdx}
                                    className="rounded-full bg-white text-[#192238] text-[11px] sm:text-xs font-semibold px-3.5 py-1.5 shadow-2xs border border-black/5"
                                  >
                                    {tag}
                                  </span>
                                ))}
                                <button
                                  type="button"
                                  onClick={() => {
                                    if (onNavigate) onNavigate(item.page);
                                  }}
                                  className="basis-full pt-2 text-left text-xs sm:text-[13px] font-bold underline decoration-[#192238] underline-offset-4 text-[#192238] hover:opacity-75 transition-opacity cursor-pointer"
                                >
                                  Explore {item.name.toLowerCase()} →
                                </button>
                              </motion.div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </li>
                    );
                  })}
                </motion.ul>
              </AnimatePresence>

              {/* Bottom Pagination & Navigation Arrows on Right Side */}
              <div className="px-6 sm:px-8 pb-6 pt-4 flex items-center justify-between gap-3 mt-auto">
                <span className="text-[11px] sm:text-xs font-urbanist font-semibold tracking-wider text-[#192238]/60 uppercase">
                  Page {currentPage + 1} of {TOTAL_PAGES} ({allIndustries.length} Verticals)
                </span>

                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={handlePrevPage}
                    aria-label="Previous 6 industries"
                    className="w-9 h-9 rounded-full bg-white flex items-center justify-center text-zinc-900 shadow-2xs border border-black/5 hover:bg-zinc-50 active:scale-95 transition-all cursor-pointer"
                  >
                    <ArrowLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNextPage}
                    aria-label="Next 6 industries"
                    className="w-9 h-9 rounded-full bg-white flex items-center justify-center text-zinc-900 shadow-2xs border border-black/5 hover:bg-zinc-50 active:scale-95 transition-all cursor-pointer"
                  >
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
