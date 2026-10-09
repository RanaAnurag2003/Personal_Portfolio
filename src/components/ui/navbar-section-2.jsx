"use client";

import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";
import { api } from "../../api/client";
import {
  AppWindow,
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  BookOpen,
  BrainCircuit,
  Building2,
  ChevronDown,
  Cloud,
  Code2,
  Factory,
  Globe,
  Handshake,
  Images,
  Lightbulb,
  Menu,
  MonitorSmartphone,
  Package,
  Phone,
  Server,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Workflow,
  X,
  Car,
  Clapperboard,
  Coins,
  CreditCard,
  Dumbbell,
  FlaskConical,
  Gamepad2,
  GraduationCap,
  HardHat,
  Hotel,
  Landmark,
  Leaf,
  Lock,
  Megaphone,
  Pickaxe,
  Plane,
  RadioTower,
  Scale,
  Ship,
  Shirt,
  ShoppingCart,
  Sprout,
  Stethoscope,
  Truck,
  UtensilsCrossed,
  Users,
  Zap,
  Building,
} from "lucide-react";

const INDUSTRY_ICONS = {
  "Healthcare & MedTech": Stethoscope,
  "FinTech & Banking": CreditCard,
  "Retail & E-commerce": ShoppingCart,
  "EdTech & E-Learning": GraduationCap,
  "Logistics & Supply Chain": Truck,
  "Real Estate & PropTech": Building,
  "Automotive & Mobility": Car,
  "Energy & Utilities": Zap,
  "Media & Entertainment": Clapperboard,
  "Manufacturing & Industry 4.0": Factory,
  "InsurTech & Risk": ShieldCheck,
  "Telecommunications": RadioTower,
  "Agriculture & AgTech": Sprout,
  "Aerospace & Defense": Plane,
  "Gaming & Esports": Gamepad2,
  "LegalTech": Scale,
  "BioTech & Life Sciences": FlaskConical,
  "GovTech & Public Sector": Landmark,
  "Hospitality & Tourism": Hotel,
  "Cybersecurity & MSSP": Lock,
  "MarTech & AdTech": Megaphone,
  "CleanTech & ESG": Leaf,
  "HRTech & People Ops": Users,
  "Food & RestaurantTech": UtensilsCrossed,
  "Fashion & Luxury Tech": Shirt,
  "Maritime & Shipping": Ship,
  "Construction & ConTech": HardHat,
  "Mining & Metals": Pickaxe,
  "Sports & FitnessTech": Dumbbell,
  "Web3 & Crypto": Coins,
};

function IndustryIcon({ title, isActive }) {
  const Icon = INDUSTRY_ICONS[title];
  if (!Icon) return null;
  return (
    <span
      className={`flex h-[28px] w-[28px] shrink-0 items-center justify-center rounded-lg transition-colors duration-200 ${
        isActive ? "bg-[#ff9d31]/20 text-[#F4784B]" : "bg-[#ff9d31]/12 text-[#c2691a] group-hover:bg-[#ff9d31]/20"
      }`}
    >
      <Icon className="h-4.5 w-4.5" strokeWidth={1.9} />
    </span>
  );
}

const CATEGORY_ICONS = {
  // Services
  "AI & Machine Learning": BrainCircuit,
  "Application Development": AppWindow,
  "Cloud & DevOps": Cloud,
  "Custom & Enterprise": Building2,
  "Web Engineering": Globe,
  "Cybersecurity": ShieldCheck,
  "Data & Analytics": BarChart3,
  // Solutions
  "On-Demand Apps": Smartphone,
  "Industry Products": Factory,
  "Enterprise SaaS & Workflows": Workflow,
  "White-Label & Turnkey": Package,
  // Hire developers
  "AI & Emerging Tech": Sparkles,
  "Web & Full-Stack": Code2,
  "Mobile & Desktop": MonitorSmartphone,
  "Cloud, Data & DevOps": Server,
  "Specialized & Advisory": Lightbulb,
  "Engagement Models": Handshake,
};

function CategoryIcon({ name, selected }) {
  const Icon = CATEGORY_ICONS[name];
  if (!Icon) return null;
  return (
    <span
      className={`relative z-10 mr-2.5 flex h-[39px] w-[32px] shrink-0 items-center justify-center rounded-lg transition-colors duration-200 ${
        selected ? "bg-transparent text-[#ff9d31]" : "bg-white/50 text-[#c2691a]"
      }`}
    >
      <Icon className="h-[20px] w-[20px]" strokeWidth={1.9} />
    </span>
  );
}

const navItems = [
  { label: "Home", href: "#home", sectionId: "home" },
  { label: "About", href: "#about", sectionId: "about" },
  { label: "Experience", href: "#experience", sectionId: "experience" },
  { label: "Projects", href: "#projects", sectionId: "projects" },
  { label: "Skills", href: "#skills", sectionId: "skills" },
  { label: "Services", href: "#services", sectionId: "services" },
  { label: "Contact", href: "#contact", sectionId: "contact" },
];

const menuPanels = [
  {
    id: "services",
    items: [
      { title: "Custom Software", description: "Tailored web and mobile applications built for enterprise scale." },
      { title: "AI & Machine Learning", description: "Autonomous agents, RAG systems, and custom LLM integrations." },
      { title: "Cloud & DevOps", description: "Scalable cloud infrastructure, CI/CD, and automated deployments." },
    ],
  },
  {
    id: "solutions",
    items: [
      { title: "Enterprise AI Solutions", description: "Secure, on-premise and cloud AI tools tailored for large teams." },
      { title: "Workflow Automation", description: "End-to-end process automation driven by intelligent workflows." },
      { title: "Legacy Modernization", description: "Refactor core infrastructure into modern cloud microservices." },
    ],
  },
  {
    id: "industries",
    items: [
      { title: "Healthcare & MedTech", description: "HIPAA & FHIR compliant patient management and medical platforms.", slug: "healthcare", page: "/industries/healthcare" },
      { title: "FinTech & Banking", description: "High-throughput payment gateways, fraud detection, and banking tools.", slug: "finance-fintech", page: "/industries/finance-fintech" },
      { title: "Retail & E-commerce", description: "Omnichannel shopping engines and real-time inventory management.", slug: "retail-ecommerce", page: "/industries/retail-ecommerce" },
      { title: "EdTech & E-Learning", description: "Interactive learning platforms, LMS, virtual classrooms, and gamified education.", slug: "education-edtech", page: "/industries/education-edtech" },
      { title: "Logistics & Supply Chain", description: "Real-time fleet tracking, warehouse automation, and route optimization.", slug: "logistics-supply-chain", page: "/industries/logistics-supply-chain" },
      { title: "Real Estate & PropTech", description: "Property management suites, virtual tour integrations, and REIT analytics.", slug: "real-estate-proptech", page: "/industries/real-estate-proptech" },
      { title: "Automotive & Mobility", description: "Connected vehicle telemetry, EV charging networks, and dealer software.", slug: "automotive-mobility", page: "/industries/automotive-mobility" },
      { title: "Energy & Utilities", description: "Smart grid monitoring, renewable energy analytics, and utility billing.", slug: "energy-utilities", page: "/industries/energy-utilities" },
      { title: "Media & Entertainment", description: "Streaming video infrastructure, DRM, and digital content distribution.", slug: "media-entertainment", page: "/industries/media-entertainment" },
      { title: "Manufacturing & Industry 4.0", description: "IoT sensor monitoring, predictive maintenance, and digital twin platforms.", slug: "manufacturing-industry-4-0", page: "/industries/manufacturing-industry-4-0" },
      { title: "InsurTech & Risk", description: "Automated underwriting, claims processing, and parametric insurance.", slug: "insurtech-risk", page: "/industries/insurtech-risk" },
      { title: "Telecommunications", description: "5G network orchestration, OSS/BSS platforms, and VoIP infrastructure.", slug: "telecommunications", page: "/industries/telecommunications" },
      { title: "Agriculture & AgTech", description: "Precision farming, crop yield analytics, and autonomous farm machinery.", slug: "agriculture-agtech", page: "/industries/agriculture-agtech" },
      { title: "Aerospace & Defense", description: "Avionics software, flight telemetry, and defense compliance systems.", slug: "aerospace-defense", page: "/industries/aerospace-defense" },
      { title: "Gaming & Esports", description: "Multiplayer game backend, matchmaking engines, and Web3 gaming APIs.", slug: "gaming-esports", page: "/industries/gaming-esports" },
      { title: "LegalTech", description: "Contract lifecycle management, AI legal discovery, and compliance automation.", slug: "legaltech", page: "/industries/legaltech" },
      { title: "BioTech & Life Sciences", description: "Genomic data processing, clinical trial management, and lab automation.", slug: "biotech-life-sciences", page: "/industries/biotech-life-sciences" },
      { title: "GovTech & Public Sector", description: "Citizen portals, e-governance systems, and secure public cloud ops.", slug: "govtech-public-sector", page: "/industries/govtech-public-sector" },
      { title: "Hospitality & Tourism", description: "Hotel booking engines, RMS, guest experience apps, and POS integration.", slug: "hospitality-tourism", page: "/industries/hospitality-tourism" },
      { title: "Cybersecurity & MSSP", description: "Threat intelligence platforms, SIEM/SOAR integrations, and zero-trust.", slug: "cybersecurity-mssp", page: "/industries/cybersecurity-mssp" },
      { title: "MarTech & AdTech", description: "Programmatic ad exchanges, CDP, and automated marketing workflows.", slug: "martech-adtech", page: "/industries/martech-adtech" },
      { title: "CleanTech & ESG", description: "Carbon footprint accounting, ESG reporting tools, and sustainability AI.", slug: "cleantech-esg", page: "/industries/cleantech-esg" },
      { title: "HRTech & People Ops", description: "ATS, payroll automation, employee engagement, and performance review.", slug: "hrtech-people-ops", page: "/industries/hrtech-people-ops" },
      { title: "Food & RestaurantTech", description: "POS systems, ghost kitchen dispatch, and online ordering networks.", slug: "food-restauranttech", page: "/industries/food-restauranttech" },
      { title: "Fashion & Luxury Tech", description: "3D virtual fitting rooms, digital closets, and luxury authentication.", slug: "fashion-luxury-tech", page: "/industries/fashion-luxury-tech" },
      { title: "Maritime & Shipping", description: "Vessel tracking, port logisits, cargo manifest management, and AIS.", slug: "maritime-shipping", page: "/industries/maritime-shipping" },
      { title: "Construction & ConTech", description: "BIM software integration, jobsite safety AI, and project budgeting.", slug: "construction-contech", page: "/industries/construction-contech" },
      { title: "Mining & Metals", description: "Remote mine automation, mineral exploration AI, and safety telemetry.", slug: "mining-metals", page: "/industries/mining-metals" },
      { title: "Sports & FitnessTech", description: "Athletic performance tracking, wearable integrations, and venue apps.", slug: "sports-fitnesstech", page: "/industries/sports-fitnesstech" },
      { title: "Web3 & Crypto", description: "DeFi protocols, smart contract audits, tokenomics, and dApp backends.", slug: "web3-crypto", page: "/industries/web3-crypto" },
    ],
  },
  {
    id: "developers",
    items: [
      { title: "Dedicated Engineers", description: "Top 1% senior full-stack and AI engineers embedded in your team." },
      { title: "Staff Augmentation", description: "Rapidly scale engineering capacity with experienced builders." },
      { title: "Tech Advisory", description: "CTO-level architecture review, code audit, and technology roadmap." },
    ],
  },
  {
    id: "resources",
    items: [
      { title: "Blogs", description: "Deep dives into modern software architecture, AI agents, and engineering insights.", page: "blogs" },
      { title: "Gallery", description: "Take a visual tour of our global innovation hubs, team culture, and project showcases.", page: "gallery" },
    ],
  },
  {
    id: "company",
    items: [
      { title: "Why Us", description: "Six things we prove before the invoice — verified senior engineers & zero lock-in.", href: "#why-us" },
      { title: "About Us", description: "Our mission, global engineering culture, and founding principles.", page: "about" },
      { title: "Careers", description: "Join our team of elite developers, designers, and AI researchers." },
      { title: "Contact", description: "Get in touch to discuss your upcoming project or technical needs.", page: "contact" },
    ],
  },
];

function getPanel(panelId) {
  return menuPanels.find((panel) => panel.id === panelId);
}

function ProbesoftLogo({ className = "" }) {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <div className="h-9 w-9 sm:h-10 sm:w-10 rounded-xl bg-gradient-to-br from-[#E5871F] via-[#F27A45] to-[#B8441A] flex items-center justify-center font-extrabold text-white text-sm sm:text-base tracking-wider shadow-lg border border-white/20 shrink-0">
        PKP
      </div>
      <div className="flex flex-col">
        <span className="text-zinc-950 font-bold text-base sm:text-lg tracking-tight leading-tight">
          Prince Kumar Patel
        </span>
        <span className="text-[10px] sm:text-[11px] font-semibold text-zinc-600 leading-none tracking-wide uppercase">
          Personal Portfolio
        </span>
      </div>
    </div>
  );
}

function ChatPreview() {
  return (
    <div className="relative z-10 flex w-full flex-col gap-2 rounded-lg border border-zinc-900/80 bg-zinc-950 p-2 shadow-sm">
      <div className="flex justify-start gap-1.5">
        <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-zinc-800 text-[8px] font-bold text-zinc-400">U</span>
        <div className="max-w-[85%] rounded bg-white p-1.5 text-[8px] font-medium leading-normal text-black">
          I am building custom AI agents with Probesoft, what options do I have?
        </div>
      </div>
      <div className="flex justify-start gap-1.5">
        <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-blue-600 text-[8px] font-bold text-white">P</span>
        <div className="max-w-[85%] rounded bg-blue-600 p-1.5 text-[8px] font-medium leading-normal text-white">
          Autonomous workflow agents, long-context RAG engines, and sub-second voice AI.
        </div>
      </div>
    </div>
  );
}

function BuildPreview() {
  return (
    <div className="relative z-10 w-full space-y-1.5 overflow-hidden rounded-lg border border-zinc-900/80 bg-zinc-950 p-2 font-mono text-[7.5px] leading-normal text-zinc-400 shadow-sm">
      <div className="flex items-center justify-between text-zinc-500"><span>Find session references</span><span className="rounded bg-zinc-900 px-1 py-px text-[6.5px] text-zinc-400">explore</span></div>
      <div className="flex items-center gap-1 text-zinc-500"><span className="h-1 w-1 rounded-full bg-emerald-500" />Thought for 4.1s</div>
      <div className="overflow-hidden rounded border border-zinc-900 bg-[#09090b] text-[6.5px]">
        <div className="border-b border-zinc-900/60 bg-[#0c0c0e] px-2 py-0.5 text-zinc-500">Edit src/components/ai/agent.ts</div>
        <div className="space-y-px p-1 font-mono text-zinc-400">
          <p><span className="mr-1 text-zinc-600">42</span> export async function handler(req) &#123;</p>
          <p className="bg-red-950/20 text-red-300"><span className="mr-1 text-zinc-600">43</span> - const model = loadLegacy();</p>
          <p className="bg-emerald-950/30 text-emerald-300"><span className="mr-1 text-zinc-600">44</span> + const model = loadProbesoftAI();</p>
          <p className="text-zinc-300"><span className="mr-1 text-zinc-600">45</span> return model.deploy();</p>
        </div>
      </div>
    </div>
  );
}

function PanelCard({ item, compact = false, onNavigate }) {
  if (item.component || item.imageSrc) {
    return (
      <div className="group relative flex h-[180px] flex-col justify-between overflow-hidden rounded-xl border border-zinc-200/80 bg-white p-3 transition-all duration-300 hover:border-[#ff9d31]/50 hover:bg-orange-50/30 shadow-2xs">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(255,157,49,0.05),transparent_50%)] opacity-0 transition-opacity group-hover:opacity-100" />
        {/* {item.mediaType === "image" && item.imageSrc ? (
          <img src={item.imageSrc} alt="" className="relative z-10 h-full w-full rounded-lg object-cover" />
        ) : item.component} */}
        <span className="relative z-10 mt-auto block text-center text-xs font-medium text-zinc-700 transition-colors group-hover:text-zinc-950">{item.title}</span>
      </div>
    );
  }

  return (
    <a 
      href="#" 
      onClick={(e) => {
        if (item.page && onNavigate) {
          e.preventDefault();
          onNavigate(item.page);
        }
      }}
      className={compact ? "group relative flex h-[86px] flex-col justify-center overflow-hidden rounded-xl border border-zinc-200/80 bg-white p-3.5 transition-all hover:border-[#ff9d31]/50 hover:bg-orange-50/30 shadow-2xs cursor-pointer" : "group relative flex min-h-[132px] flex-col justify-between overflow-hidden rounded-xl border border-zinc-200/80 bg-white p-4 transition-all hover:border-[#ff9d31]/50 hover:bg-orange-50/30 shadow-2xs cursor-pointer"}
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(255,157,49,0.05),transparent_50%)] opacity-0 transition-opacity group-hover:opacity-100" />
      <div className="relative z-10">
        <h4 className={compact ? "text-base font-bold text-zinc-900 group-hover:text-zinc-950" : "text-base font-bold text-zinc-900 group-hover:text-zinc-950"}>{item.title}</h4>
        <p className="mt-1 text-xs leading-relaxed text-zinc-500 transition-colors group-hover:text-zinc-800">{item.description}</p>
      </div>
      {!compact && <span className="relative z-10 mt-5 text-xs font-medium text-zinc-600 group-hover:text-zinc-950">Explore <ArrowRight className="ml-1 inline size-3.5" /></span>}
    </a>
  );
}

function ServicesPanel({ onNavigate }) {
  const location = useLocation();
  const [dynamicCategories, setDynamicCategories] = useState(null);
  const [activeCategoryKey, setActiveCategoryKey] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;
    setIsLoading(true);
    api.getServiceCategories()
      .then((data) => {
        const payload = data?.data || data;
        if (isMounted && payload && Object.keys(payload).length > 0) {
          setDynamicCategories(payload);
          
          let matchedKey = null;
          for (const [catKey, cat] of Object.entries(payload)) {
            for (const col of (cat.columns || [])) {
              for (const item of (col.items || [])) {
                const key = item.pageKey || item.slug || item.name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
                const targetUrl = `/services/${key}`;
                if (location.pathname === targetUrl) {
                  matchedKey = catKey;
                  break;
                }
              }
              if (matchedKey) break;
            }
            if (matchedKey) break;
          }
          setActiveCategoryKey(matchedKey || Object.keys(payload)[0]);
        }
      })
      .catch((err) => console.warn("Failed to fetch services", err))
      .finally(() => {
        if (isMounted) setIsLoading(false);
      });
    return () => {
      isMounted = false;
    };
  }, [location.pathname]);

  if (isLoading) {
    return (
      <div className="flex h-[510px] items-center justify-center bg-white text-zinc-900">
        <div className="h-6 w-6 animate-spin rounded-full border-2 border-[#ff9d31] border-t-transparent"></div>
      </div>
    );
  }

  if (!dynamicCategories) {
    return (
      <div className="flex h-[510px] items-center justify-center bg-white text-zinc-900">
        <p className="text-sm font-medium text-zinc-500">No services available.</p>
      </div>
    );
  }

  const categoriesData = dynamicCategories;
  const currentCategoryKeys = Object.keys(categoriesData);
  const activeKeyForRender = activeCategoryKey || currentCategoryKeys[0];
  const activeCategory = categoriesData[activeKeyForRender] || categoriesData[currentCategoryKeys[0]];

  const handleBookingSubmit = (e) => {
    e.preventDefault();
    if (onNavigate) onNavigate("contact");
  };

  return (
    <div className="grid grid-cols-12 gap-0 bg-white text-left font-montserrat antialiased [text-rendering:optimizeLegibility] divide-x divide-zinc-200/80 h-[510px] overflow-hidden">
      
      {/* ── Column 1: CATEGORIES List ── */}
      <div className="col-span-3 p-3.5 flex flex-col antialiased">
        <div className="w-full h-full px-3 py-4 flex flex-col gap-1 card-gradient rounded-2xl border border-zinc-200/80 overflow-hidden">
          <h3 className="text-[13px] font-extrabold uppercase tracking-[0.14em] text-[#ff9d31] mb-2 px-3">
            CATEGORIES
          </h3>
          <div className="flex flex-col gap-0.5 overflow-y-auto">
            {currentCategoryKeys.map((catKey) => {
              const cat = categoriesData[catKey];
              const isSelected = activeKeyForRender === catKey;

              return (
                <button
                  key={catKey}
                  type="button"
                  onMouseEnter={() => setActiveCategoryKey(catKey)}
                  onClick={() => setActiveCategoryKey(catKey)}
                  className="group relative flex items-center justify-between text-left px-3 py-1.5 rounded-xl transition-colors cursor-pointer outline-none select-none"
                >
                  {isSelected && (
                    <motion.div
                      layoutId="services-active-category-pill"
                      className="absolute inset-0 bg-zinc-900 rounded-xl z-0"
                      transition={{ type: "spring", stiffness: 450, damping: 35 }}
                    />
                  )}
                  <CategoryIcon name={cat.categoryName} selected={isSelected} />
                  <div className="relative z-10 flex flex-col flex-1">
                    <span className={`text-[15.5px] leading-snug tracking-tight transition-colors duration-200 ${isSelected ? "text-white font-semibold" : "text-zinc-900 group-hover:text-black font-semibold"}`}>
                      {cat.categoryName}
                    </span>
                    <span className={`text-[12px] font-normal mt-0.5 transition-colors duration-200 ${isSelected ? "text-zinc-300" : "text-zinc-500"}`}>
                      {cat.subtitle}
                    </span>
                  </div>

                  <span
                    className={`relative z-10 w-1.5 h-1.5 rounded-full transition-all duration-300 ${
                      isSelected ? "bg-[#ff9d31] scale-125" : "bg-transparent group-hover:bg-zinc-400"
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* ── Columns 2 & 3: Dynamic Category Services (Middle 2 Sub-Columns) ── */}
      <div className="col-span-6 px-6 py-5 bg-white overflow-hidden antialiased">
        <motion.div
          key={activeKeyForRender}
          initial={{ opacity: 0.7 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.12, ease: "easeOut" }}
          className="grid grid-cols-2 gap-7 h-full"
        >
            {activeCategory.columns?.map((col, idx) => (
              <div key={col.title} className="flex flex-col gap-3">
                <h3 className="text-[13px] font-bold uppercase tracking-[0.12em] text-zinc-500 mb-1.5 pb-1.5 border-b border-zinc-100">
                  {col.title}
                </h3>
                <div className="flex flex-col gap-0.5">
                  {col.items?.map((item) => {
                    const slugKey = item.slug || item.pageKey || item.name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
                    const isHireDev = item.name.toLowerCase().includes('hire') || (item.pageKey && item.pageKey.includes('hire'));
                    const targetUrl = isHireDev
                      ? (item.pageKey === "hire-react-js-developers" ? "/hire-developers/web-full-stack/react-js" : `/hire-developers/${slugKey.replace(/^hire-/, '')}`)
                      : `/services/${slugKey}`;
                    const isActive = location.pathname === targetUrl;

                    return (
                      <a
                        key={item.name}
                        href={targetUrl}
                        onClick={(e) => {
                          e.preventDefault();
                          if (onNavigate) onNavigate(targetUrl);
                        }}
                        className={`group relative flex items-center justify-between text-left pl-2.5 pr-6 py-[11px] rounded-lg transition-all cursor-pointer ${
                          isActive
                            ? "bg-orange-500/10 text-[#F4784B] border border-orange-500/20"
                            : "bg-transparent text-zinc-900 hover:bg-zinc-50"
                        }`}
                      >
                        <div className="flex flex-col">
                          <span className={`text-[15px] leading-[21px] tracking-tight transition-colors ${
                            isActive ? "text-[#F4784B] font-bold" : "font-semibold text-zinc-900 group-hover:text-[#ff9d31]"
                          }`}>
                            {item.name}
                          </span>                        </div>
                        {isActive ? (
                          <span className="w-1.5 h-1.5 rounded-full bg-[#ff9d31] shrink-0 ml-2" />
                        ) : (
                          <ArrowRight className="absolute right-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[#ff9d31] opacity-0 -translate-x-1 transition-all duration-200 group-hover:opacity-100 group-hover:translate-x-0" />
                        )}
                      </a>
                    );
                  })}
                </div>
              </div>
            ))}
          </motion.div>
      </div>

      {/* ── Column 4: Right Side Preview Image & Session Booking Form ── */}
      <div className="col-span-3 p-3.5 flex flex-col antialiased">
        <div className="w-full h-full p-4 sm:p-4.5 flex flex-col justify-between gap-3.5 brand-gradient text-white rounded-2xl shadow-md border border-white/20 overflow-hidden">
          {/* Category Image Preview Card */}
          <div className="relative w-full h-[204px] rounded-xl overflow-hidden border border-white/25 group shrink-0">
            <img
              src={activeCategory.image}
              alt={activeCategory.categoryName}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            
          </div>

          {/* Quick Action Buttons: Book Call & Contact Us */}
          <div className="w-full flex flex-col gap-2 pt-0.5">
            <div>
              <h4 className="text-[12.5px] text-center pb-2 font-extrabold text-white leading-snug">
                Book a 30-Min Strategy Call
              </h4>
            </div>

            <div className="flex flex-col gap-2">
              <button
                type="button"
                onClick={() => { if (onNavigate) onNavigate("contact"); }}
                className="w-full flex items-center justify-center gap-2 py-2 px-3 rounded-lg text-md font-semibold bg-zinc-900 text-white hover:bg-black active:scale-98 transition-all cursor-pointer shadow-md group"
              >
                <Phone className="w-3.5 h-3.5 text-[#ff9d31] group-hover:scale-110 transition-transform" />
                <span>Book Strategy Call</span>
              </button>

              <button
                type="button"
                onClick={() => { if (onNavigate) onNavigate("contact"); }}
                className="w-full flex items-center justify-center gap-2 py-2 px-3 rounded-lg text-md font-semibold bg-white/95 text-zinc-900 hover:bg-white active:scale-98 transition-all cursor-pointer shadow-2xs group"
              >
                <span>Contact Us</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#E8571F] group-hover:translate-x-0.5 transition-transform" />
              </button>
            </div>

            <p className="text-[9.5px] text-white/90 text-center font-medium leading-tight">
              ✓ 24h Response · Direct Tech Lead · NDA Guaranteed
            </p>
          </div>
        </div>
      </div>

    </div>
  );
}

// ══════════════════════════════════════════════════════════════
// ── SOLUTIONS MEGA MENU DATA & PANEL COMPONENT ──
// ══════════════════════════════════════════════════════════════

const solutionsCategoriesData = {
  "on-demand": {
    categoryName: "On-Demand Apps",
    subtitle: "17 solutions",
    image: "/images/ondemand_hero_multiservice.webp",
    imageCaption: "Multi-Service On-Demand Super Apps",
    tagline: "Launch scalable ride-hailing, food delivery & multi-service marketplaces in weeks.",
    columns: [
      {
        title: "DELIVERY & MOBILITY",
        items: [
          { name: "Food Delivery Platform", subtitle: "Customer + driver + dispatch", page: "food-delivery" },
          { name: "Ride Hailing & Taxi Booking", subtitle: "Real-time dispatch, surge & fare engine" },
          { name: "Quick Commerce & Grocery", subtitle: "Dark store 15-min delivery logic" },
          { name: "Courier & Parcel Logistics", subtitle: "Multi-stop routing & fleet dispatch" },
          { name: "EV Charging Station Finder", subtitle: "Slot booking & payment gateway" },
        ],
      },
      {
        title: "HOME & LIFESTYLE SERVICES",
        items: [
          { name: "Handyman & Home Services", subtitle: "Plumbing, cleaning, AC repairs" },
          { name: "Doctor & Telehealth Booking", subtitle: "Video consults & prescription flow" },
          { name: "Beauty Salon & Spa On-Demand", subtitle: "Stylist scheduling & payments" },
          { name: "Towing & Roadside Assistance", subtitle: "Instant GPS emergency dispatch" },
          { name: "Multi-Service Super App", subtitle: "All-in-one Gojek / Grab style system" },
        ],
      },
    ],
  },
  "industry": {
    categoryName: "Industry Products",
    subtitle: "15 solutions",
    image: "/images/telehealth_card.webp",
    imageCaption: "Specialized Vertical Platforms",
    tagline: "Turnkey enterprise platforms engineered for strict compliance and vertical scale.",
    columns: [
      {
        title: "HEALTH & FINANCE",
        items: [
          { name: "HIPAA Telemedicine Suite", subtitle: "Encrypted EHR & video consults" },
          { name: "Digital Neo-Banking Portal", subtitle: "Core ledger, KYC & multi-currency" },
          { name: "Payment Gateway Aggregator", subtitle: "Sub-second multi-rail routing" },
          { name: "Clinical Trial Management", subtitle: "Patient recruitment & protocols" },
          { name: "Fraud & Risk Detection Engine", subtitle: "Real-time AI transaction scoring" },
        ],
      },
      {
        title: "COMMERCE & LOGISTICS",
        items: [
          { name: "Multi-Vendor Marketplace B2B", subtitle: "Wholesale ordering & automated net terms" },
          { name: "Enterprise LMS & EdTech", subtitle: "SCORM, live classrooms & grading" },
          { name: "IoT Fleet Management", subtitle: "OBD-II telematics & route dispatch" },
          { name: "Real Estate MLS & Brokerage", subtitle: "Virtual tours, CRM & listing syndication" },
          { name: "Smart Hotel PMS & Guest App", subtitle: "Keyless entry & room concierge" },
        ],
      },
    ],
  },
  "enterprise": {
    categoryName: "Enterprise SaaS & Workflows",
    subtitle: "12 solutions",
    image: "/images/admin_analytics_dashboard.webp",
    imageCaption: "Enterprise Operations & SaaS Infrastructure",
    tagline: "Orchestrate complex business operations with unified cloud microservices.",
    columns: [
      {
        title: "OPERATIONS & SAAS",
        items: [
          { name: "Multi-Tenant SaaS Foundation", subtitle: "Auth, billing, tenancy isolation" },
          { name: "Workflow Orchestration Engine", subtitle: "No-code event-driven pipeline builder" },
          { name: "B2B Vendor Management Portal", subtitle: "PO matching & automated onboarding" },
          { name: "Automated Invoicing & Tax Engine", subtitle: "Stripe / Avalara compliant billing" },
        ],
      },
      {
        title: "DATA & CUSTOMER EXPERIENCE",
        items: [
          { name: "Omnichannel Support Hub", subtitle: "Unified ticketing & AI co-pilot" },
          { name: "Enterprise Data Warehouse Lake", subtitle: "Snowflake & BigQuery streaming" },
          { name: "Role-Based Access & SSO Gateway", subtitle: "Okta, SAML & audit compliance" },
          { name: "Document Intelligence & OCR Hub", subtitle: "Automated contract & invoice parsing" },
        ],
      },
    ],
  },
  "white-label": {
    categoryName: "White-Label & Turnkey",
    subtitle: "8 solutions",
    image: "/project/pacexsports.webp",
    imageCaption: "Pre-Built Turnkey Codebases",
    tagline: "100% source-code ownership with customizable branding and rapid deployment.",
    columns: [
      {
        title: "PRE-BUILT ECOSYSTEMS",
        items: [
          { name: "Turnkey Food Delivery Suite", subtitle: "iOS, Android, Web & Admin panel", page: "food-delivery" },
          { name: "Ride-Hailing Dispatch Clone", subtitle: "Uber/Lyft architecture with driver payouts" },
          { name: "Multi-Vendor Ecommerce Kit", subtitle: "Shopify/Amazon hybrid architecture" },
          { name: "Crypto Exchange & Wallet System", subtitle: "Spot trading engine & custody nodes" },
        ],
      },
      {
        title: "SPECIALIZED TURNKEY",
        items: [
          { name: "Telehealth Video Consultation Kit", subtitle: "WebRTC + Twilio integration" },
          { name: "Smart Cloud POS & Kitchen KDS", subtitle: "Receipt printing & inventory sync" },
          { name: "Property Rental & Booking Engine", subtitle: "Airbnb style booking & host dashboard" },
          { name: "Fitness & Streaming Subscription", subtitle: "Live video & recurring memberships" },
        ],
      },
    ],
  },
};

const solutionCategoryKeys = Object.keys(solutionsCategoriesData);

function SolutionsPanel({ onNavigate }) {
  const location = useLocation();
  const [activeCategoryKey, setActiveCategoryKey] = useState(() => {
    for (const [catKey, cat] of Object.entries(solutionsCategoriesData)) {
      for (const col of cat.columns) {
        for (const item of col.items) {
          const key = item.pageKey || item.slug || item.page || item.name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
          const targetUrl = item.page === "food-delivery" ? "/solutions/food-delivery" : `/solutions/${key}`;
          if (location.pathname === targetUrl) {
            return catKey;
          }
        }
      }
    }
    return "on-demand";
  });
  const [bookingEmail, setBookingEmail] = useState("");
  const activeCategory = solutionsCategoriesData[activeCategoryKey] || solutionsCategoriesData["on-demand"];

  const handleBookingSubmit = (e) => {
    e.preventDefault();
    if (onNavigate) onNavigate("contact");
  };

  return (
    <div className="grid grid-cols-12 gap-0 bg-white text-left font-montserrat antialiased [text-rendering:optimizeLegibility] divide-x divide-zinc-200/80 h-[440px] overflow-hidden">
      
      {/* ── Column 1: CATEGORIES List ── */}
      <div className="col-span-3 p-3.5 flex flex-col antialiased">
        <div className="w-full h-full px-3 py-4 flex flex-col gap-1 card-gradient rounded-2xl border border-zinc-200/80 overflow-hidden">
          <h3 className="text-[13px] font-extrabold uppercase tracking-[0.14em] text-[#ff9d31] mb-2 px-3">
            CATEGORIES
          </h3>
          <div className="flex flex-col gap-0.5">
            {solutionCategoryKeys.map((catKey) => {
              const cat = solutionsCategoriesData[catKey];
              const isSelected = activeCategoryKey === catKey;

              return (
                <button
                  key={catKey}
                  type="button"
                  onMouseEnter={() => setActiveCategoryKey(catKey)}
                  onClick={() => setActiveCategoryKey(catKey)}
                  className="group relative flex items-center justify-between text-left px-3 py-1.5 rounded-xl transition-colors cursor-pointer outline-none select-none"
                >
                  {isSelected && (
                    <motion.div
                      layoutId="solutions-active-category-pill"
                      className="absolute inset-0 bg-zinc-900 rounded-xl z-0"
                      transition={{ type: "spring", stiffness: 450, damping: 35 }}
                    />
                  )}
                  <CategoryIcon name={cat.categoryName} selected={isSelected} />
                  <div className="relative z-10 flex flex-col flex-1">
                    <span className={`text-[15.5px] leading-snug tracking-tight transition-colors duration-200 ${isSelected ? "text-white font-semibold" : "text-zinc-900 group-hover:text-black font-semibold"}`}>
                      {cat.categoryName}
                    </span>
                    <span className={`text-[12px] font-normal mt-0.5 transition-colors duration-200 ${isSelected ? "text-zinc-300" : "text-zinc-500"}`}>
                      {cat.subtitle}
                    </span>
                  </div>

                  <span
                    className={`relative z-10 w-1.5 h-1.5 rounded-full transition-all duration-300 ${
                      isSelected ? "bg-[#ff9d31] scale-125" : "bg-transparent group-hover:bg-zinc-400"
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* ── Columns 2 & 3: Dynamic Category Solutions ── */}
      <div className="col-span-6 px-7 py-6 bg-white overflow-hidden antialiased">
        <motion.div
          key={activeCategoryKey}
          initial={{ opacity: 0.7 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.12, ease: "easeOut" }}
          className="grid grid-cols-2 gap-7 h-full"
        >
          {activeCategory.columns.map((col, idx) => (
            <div key={col.title} className="flex flex-col gap-3">
              <h3 className="text-[13px] font-bold uppercase tracking-[0.12em] text-zinc-500 mb-1.5 pb-1.5 border-b border-zinc-100">
                {col.title}
              </h3>
              <div className="flex flex-col gap-0.5">
                {col.items.map((item) => {
                  const key = item.pageKey || item.slug || item.page || item.name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
                  const targetUrl = item.page === "food-delivery" ? "/solutions/food-delivery" : `/solutions/${key}`;
                  const isActive = location.pathname === targetUrl;

                  return (
                    <a
                      key={item.name}
                      href={targetUrl}
                      onClick={(e) => {
                        e.preventDefault();
                        if (onNavigate) onNavigate(targetUrl);
                      }}
                      className={`group relative flex items-center justify-between text-left pl-2.5 pr-6 py-[11px] rounded-lg transition-all cursor-pointer ${
                        isActive
                          ? "bg-orange-500/10 text-[#F4784B] border border-orange-500/20"
                          : "bg-transparent text-zinc-900 hover:bg-zinc-50"
                      }`}
                    >
                      <div className="flex flex-col">
                        <span className={`text-[15px] leading-[21px] tracking-tight transition-colors ${
                          isActive ? "text-[#F4784B] font-bold" : "font-semibold text-zinc-900 group-hover:text-[#ff9d31]"
                        }`}>
                          {item.name}
                        </span>                      </div>
                      {isActive ? (
                        <span className="w-1.5 h-1.5 rounded-full bg-[#ff9d31] shrink-0 ml-2" />
                      ) : (
                        <ArrowRight className="absolute right-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[#ff9d31] opacity-0 -translate-x-1 transition-all duration-200 group-hover:opacity-100 group-hover:translate-x-0" />
                      )}
                    </a>
                  );
                })}
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* ── Column 4: Right Side Preview Image & Session Booking Form ── */}
      <div className="col-span-3 p-3 flex flex-col antialiased">
        <div className="w-full h-full p-4 sm:p-4.5 flex flex-col justify-between gap-3.5 brand-gradient text-white rounded-2xl  border border-white/20 overflow-hidden">
          {/* Category Image Preview Card */}
          <div className="relative w-full h-[204px] rounded-xl overflow-hidden border border-white/25 group shrink-0">
            <img
              src={activeCategory.image}
              alt={activeCategory.categoryName}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            
          </div>

          {/* Quick Action Buttons: Book Call & Contact Us */}
          <div className="w-full flex flex-col gap-2 pt-0.5">
            <div>
              <h4 className="text-[12.5px] text-center pb-2 font-extrabold text-white leading-snug">
                Book a 30-Min Strategy Call
              </h4>
            </div>

            <div className="flex flex-col gap-2">
              <button
                type="button"
                onClick={() => { if (onNavigate) onNavigate("contact"); }}
                className="w-full flex items-center justify-center gap-2 py-2 px-3 rounded-lg text-md font-semibold bg-zinc-900 text-white hover:bg-black active:scale-98 transition-all cursor-pointer shadow-md group"
              >
                <Phone className="w-3.5 h-3.5 text-[#ff9d31] group-hover:scale-110 transition-transform" />
                <span>Book Strategy Call</span>
              </button>

              <button
                type="button"
                onClick={() => { if (onNavigate) onNavigate("contact"); }}
                className="w-full flex items-center justify-center gap-2 py-2 px-3 rounded-lg text-md font-semibold bg-white/95 text-zinc-900 hover:bg-white active:scale-98 transition-all cursor-pointer shadow-2xs group"
              >
                <span>Contact Us</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#E8571F] group-hover:translate-x-0.5 transition-transform" />
              </button>
            </div>

            <p className="text-[9.5px] text-white/90 text-center font-medium leading-tight">
              ✓ 24h Response · Direct Tech Lead · NDA Guaranteed
            </p>
          </div>
        </div>
      </div>

    </div>
  );
}

// ══════════════════════════════════════════════════════════════
// ── HIRE DEVELOPERS MEGA MENU DATA & PANEL COMPONENT ──
// ══════════════════════════════════════════════════════════════

const developersCategoriesData = {
  "ai-ml": {
    categoryName: "AI & Emerging Tech",
    subtitle: "8 roles",
    image: "/project/onedash.webp",
    imageCaption: "Vetted Senior AI & Machine Learning Talent",
    tagline: "Hire top 1% AI engineers, LLM researchers, and autonomous agent builders.",
    columns: [
      {
        title: "CORE AI & LLMS",
        items: [
          { name: "Hire AI / ML Engineers", subtitle: "From $32/hr · 2-week risk-free trial" , pageKey: "hire-ai-ml-engineers" },
          { name: "Hire Generative AI Developers", subtitle: "Fine-tuning Llama, Claude & OpenAI APIs" , pageKey: "hire-generative-ai" },
          { name: "Hire RAG & Vector DB Specialists", subtitle: "Pinecone, Qdrant, Milvus & LangChain" , pageKey: "hire-rag-vector-db" },
          { name: "Hire Autonomous Agent Devs", subtitle: "CrewAI, AutoGen & LangGraph pipelines" , pageKey: "hire-autonomous-agents" },
        ],
      },
      {
        title: "DEEP LEARNING & DATA",
        items: [
          { name: "Hire Computer Vision Engineers", subtitle: "YOLO, OpenCV & visual inspection" , pageKey: "hire-computer-vision" },
          { name: "Hire NLP & Sentiment Specialists", subtitle: "Transformers, spaCy & tokenizers" , pageKey: "hire-nlp-specialists" },
          { name: "Hire Python / PyTorch Engineers", subtitle: "Model training & CUDA optimization" , pageKey: "hire-python-pytorch" },
          { name: "Hire Blockchain & Smart Contract Devs", subtitle: "Solidity, Rust & EVM protocols" , pageKey: "hire-blockchain-smart-contracts" },
        ],
      },
    ],
  },
  "web-fullstack": {
    categoryName: "Web & Full-Stack",
    subtitle: "10 roles",
    image: "/project/pacexsports.webp",
    imageCaption: "Top Full-Stack & Modern Web Engineers",
    tagline: "Scale your web roadmap with senior developers fluent in modern distributed stacks.",
    columns: [
      {
        title: "FRONTEND & FULL-STACK",
        items: [
          { name: "Hire React.js Developers", subtitle: "Shortlist in 48 hours · Senior level", pageKey: "hire-react-js-developers" },
          { name: "Hire Next.js & TypeScript Devs", subtitle: "App Router, SSR & performance tuning" , pageKey: "hire-nextjs-typescript" },
          { name: "Hire Full Stack Developers", subtitle: "MERN / PERN / Next.js + Go/Node" , pageKey: "hire-full-stack" },
          { name: "Hire Vue.js & Nuxt Developers", subtitle: "Composition API & enterprise state" , pageKey: "hire-vuejs-nuxt" },
          { name: "Hire Angular Developers", subtitle: "RxJS, NgRx & enterprise frontend" , pageKey: "hire-angular" },
        ],
      },
      {
        title: "BACKEND & MICROSERVICES",
        items: [
          { name: "Hire Node.js & NestJS Developers", subtitle: "High-concurrency event-driven APIs" , pageKey: "hire-nodejs-nestjs" },
          { name: "Hire Go (Golang) Engineers", subtitle: "Ultra-low latency microservices" , pageKey: "hire-golang-engineers" },
          { name: "Hire Python & Django/FastAPI Devs", subtitle: "Scalable REST & async backends" , pageKey: "hire-python-django-fastapi" },
          { name: "Hire Java & Spring Boot Engineers", subtitle: "Enterprise banking-grade backend" , pageKey: "hire-java-spring-boot" },
          { name: "Hire PHP & Laravel Developers", subtitle: "Custom web apps & SaaS engines" , pageKey: "hire-php-laravel" },
        ],
      },
    ],
  },
  "mobile-desktop": {
    categoryName: "Mobile & Desktop",
    subtitle: "7 roles",
    image: "/project/celestiqbeauty.webp",
    imageCaption: "Native & Cross-Platform Mobile Engineers",
    tagline: "Ship 60fps native iOS, Android, and cross-platform apps with top mobile architects.",
    columns: [
      {
        title: "CROSS-PLATFORM MOBILE",
        items: [
          { name: "Hire React Native Developers", subtitle: "Expo, Bare workflows & native modules" , pageKey: "hire-react-native" },
          { name: "Hire Flutter Developers", subtitle: "Dart, BLOC pattern & unified codebase" , pageKey: "hire-flutter" },
          { name: "Hire Cross-Platform Engineers", subtitle: "Single codebase for iOS, Android & Web" , pageKey: "hire-cross-platform" },
          { name: "Hire FlutterFlow & Low-Code Devs", subtitle: "Rapid MVP prototyping & production apps" , pageKey: "hire-flutterflow" },
        ],
      },
      {
        title: "NATIVE MOBILE & DESKTOP",
        items: [
          { name: "Hire iOS (Swift & SwiftUI) Devs", subtitle: "Apple ecosystem, CoreData & ARKit" , pageKey: "hire-ios-swift-devs" },
          { name: "Hire Android (Kotlin) Developers", subtitle: "Jetpack Compose & Material 3" , pageKey: "hire-android-kotlin-devs" },
          { name: "Hire Electron & Desktop Devs", subtitle: "Cross-platform Windows & macOS apps" , pageKey: "hire-electron-desktop" },
        ],
      },
    ],
  },
  "cloud-devops": {
    categoryName: "Cloud, Data & DevOps",
    subtitle: "6 roles",
    image: "/images/admin_analytics_dashboard.webp",
    imageCaption: "Certified Cloud Architects & DevOps Leads",
    tagline: "Achieve 99.99% uptime, zero-downtime CI/CD pipelines, and automated infrastructure.",
    columns: [
      {
        title: "CLOUD INFRASTRUCTURE",
        items: [
          { name: "Hire AWS Solutions Architects", subtitle: "EKS, Lambda, DynamoDB & Terraform" , pageKey: "hire-aws-architects" },
          { name: "Hire Azure Cloud Engineers", subtitle: "AKS, Azure Functions & Enterprise IAM" , pageKey: "hire-azure-cloud" },
          { name: "Hire Google Cloud (GCP) Devs", subtitle: "GKE, BigQuery & Cloud Run" , pageKey: "hire-gcp-cloud-devs" },
        ],
      },
      {
        title: "DEVOPS & BIG DATA",
        items: [
          { name: "Hire Kubernetes & CI/CD Devs", subtitle: "GitOps, ArgoCD, Docker & GitHub Actions" , pageKey: "hire-kubernetes-cicd" },
          { name: "Hire Data Engineers & ETL Leads", subtitle: "Airflow, Spark, dbt & data pipelines" , pageKey: "hire-data-engineers" },
          { name: "Hire Site Reliability Engineers (SRE)", subtitle: "Datadog, Prometheus & SLO tracking" , pageKey: "hire-sre-engineers" },
        ],
      },
    ],
  },
  "specialized": {
    categoryName: "Specialized & Advisory",
    subtitle: "8 roles",
    image: "/project/induspromptlegal.webp",
    imageCaption: "Product Leaders, QA Automation & Security",
    tagline: "Fractional leadership and specialized engineering for end-to-end quality.",
    columns: [
      {
        title: "DESIGN & LEADERSHIP",
        items: [
          { name: "Hire UI / UX Product Designers", subtitle: "Figma design systems & user research" , pageKey: "hire-ui-ux-designers" },
          { name: "Hire Fractional CTOs & Tech Leads", subtitle: "Architecture reviews & roadmapping" , pageKey: "hire-fractional-cto" },
          { name: "Hire Technical Product Managers", subtitle: "Agile sprints, backlog & PRDs" , pageKey: "hire-technical-pm" },
          { name: "Hire Scrum Masters", subtitle: "Team velocity & sprint facilitation" , pageKey: "hire-scrum-masters" },
        ],
      },
      {
        title: "QUALITY & SECURITY",
        items: [
          { name: "Hire QA Automation Engineers", subtitle: "Playwright, Cypress & Selenium" , pageKey: "hire-qa-automation" },
          { name: "Hire Cybersecurity Specialists", subtitle: "Penetration testing & SOC2 audits" , pageKey: "hire-cybersecurity" },
          { name: "Hire Database Administrators (DBA)", subtitle: "PostgreSQL, MongoDB & index tuning" , pageKey: "hire-database-administrators" },
          { name: "Hire Performance & Code Auditors", subtitle: "Memory leaks & bottleneck profiling" , pageKey: "hire-code-auditors" },
        ],
      },
    ],
  },
  "team-models": {
    categoryName: "Engagement Models",
    subtitle: "6 models",
    image: "/images/ondemand_hero_multiservice.webp",
    imageCaption: "Flexible Hiring & Scaling Structures",
    tagline: "Choose how you want to build: dedicated squads, augmented teams, or turnkey deliverables.",
    columns: [
      {
        title: "STAFF AUGMENTATION",
        items: [
          { name: "Dedicated Full-Time Developers", subtitle: "160 hours/month · 100% focus on your repo" },
          { name: "Flexible Hourly / Part-Time Devs", subtitle: "Scale hours up or down on demand" },
          { name: "Contract-to-Hire Transition", subtitle: "Try before making full-time employment offer" },
        ],
      },
      {
        title: "MANAGED PODS & PROJECTS",
        items: [
          { name: "Managed Engineering Pods", subtitle: "3-8 engineers + Tech Lead + QA engineer" },
          { name: "Fixed-Price Turnkey SOW", subtitle: "Guaranteed milestone-based delivery" },
          { name: "24/7 Support & Maintenance Pod", subtitle: "Continuous SLA bug fixes & updates" },
        ],
      },
    ],
  },
};

const developerCategoryKeys = Object.keys(developersCategoriesData);

function DevelopersPanel({ onNavigate }) {
  const [activeCategoryKey, setActiveCategoryKey] = useState("ai-ml");
  const [bookingEmail, setBookingEmail] = useState("");
  const activeCategory = developersCategoriesData[activeCategoryKey] || developersCategoriesData["ai-ml"];

  const handleBookingSubmit = (e) => {
    e.preventDefault();
    if (onNavigate) onNavigate("contact");
  };

  return (
    <div className="grid grid-cols-12 gap-0 bg-white text-left font-montserrat antialiased [text-rendering:optimizeLegibility] divide-x divide-zinc-200/80 h-[440px] overflow-hidden">
      
      {/* ── Column 1: ROLES & TALENT List ── */}
      <div className="col-span-3 p-3.5 flex flex-col antialiased">
        <div className="w-full h-full px-3 py-4 flex flex-col gap-1 card-gradient rounded-2xl border border-zinc-200/80 overflow-hidden">
          <h3 className="text-[13px] font-extrabold uppercase tracking-[0.14em] text-[#ff9d31] mb-2 px-3">
            ROLES & TALENT
          </h3>
          <div className="flex flex-col gap-0.5">
            {developerCategoryKeys.map((catKey) => {
              const cat = developersCategoriesData[catKey];
              const isSelected = activeCategoryKey === catKey;

              return (
                <button
                  key={catKey}
                  type="button"
                  onMouseEnter={() => setActiveCategoryKey(catKey)}
                  onClick={() => setActiveCategoryKey(catKey)}
                  className="group relative flex items-center justify-between text-left px-3 py-1.5 rounded-xl transition-colors cursor-pointer outline-none select-none"
                >
                  {isSelected && (
                    <motion.div
                      layoutId="developers-active-category-pill"
                      className="absolute inset-0 bg-zinc-900 rounded-xl z-0"
                      transition={{ type: "spring", stiffness: 450, damping: 35 }}
                    />
                  )}
                  <CategoryIcon name={cat.categoryName} selected={isSelected} />
                  <div className="relative z-10 flex flex-col flex-1">
                    <span className={`text-[15.5px] leading-snug tracking-tight transition-colors duration-200 ${isSelected ? "text-white font-semibold" : "text-zinc-900 group-hover:text-black font-semibold"}`}>
                      {cat.categoryName}
                    </span>
                    <span className={`text-[12px] font-normal mt-0.5 transition-colors duration-200 ${isSelected ? "text-zinc-300" : "text-zinc-500"}`}>
                      {cat.subtitle}
                    </span>
                  </div>

                  <span
                    className={`w-1.5 h-1.5 rounded-full transition-all ${
                      isSelected ? "bg-[#ff9d31] scale-125" : "bg-transparent group-hover:bg-zinc-400"
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* ── Columns 2 & 3: Dynamic Category Developer Roles ── */}
      <div className="col-span-6 px-7 py-6 bg-white overflow-hidden antialiased">
        <motion.div
          key={activeCategoryKey}
          initial={{ opacity: 0.7 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.12, ease: "easeOut" }}
          className="grid grid-cols-2 gap-7 h-full"
        >
          {activeCategory.columns.map((col, idx) => (
            <div key={col.title} className="flex flex-col gap-3">
              <h3 className="text-[13px] font-bold uppercase tracking-[0.12em] text-zinc-500 mb-1.5 pb-1.5 border-b border-zinc-100">
                {col.title}
              </h3>
              <div className="flex flex-col gap-0.5">
                {col.items.map((item) => {
                  const key = item.pageKey || item.slug || item.name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
                  const isHireDev = item.name.toLowerCase().includes('hire') || (item.pageKey && item.pageKey.includes('hire'));
                  const targetUrl = isHireDev
                    ? `/hire-developers/${key.replace(/^hire-/, '')}`
                    : `/services/${key}`;
                  const isActive = location.pathname === targetUrl;

                  return (
                    <a
                      key={item.name}
                      href={targetUrl}
                      onClick={(e) => {
                        e.preventDefault();
                        if (onNavigate) onNavigate(targetUrl);
                      }}
                      className={`group relative flex items-center justify-between text-left pl-2.5 pr-6 py-[11px] rounded-lg transition-all cursor-pointer ${
                        isActive
                          ? "bg-orange-500/10 text-[#F4784B] border border-orange-500/20"
                          : "bg-transparent text-zinc-900 hover:bg-zinc-50"
                      }`}
                    >
                      <div className="flex flex-col">
                        <span className={`text-[15px] leading-[21px] tracking-tight transition-colors ${
                          isActive ? "text-[#F4784B] font-bold" : "font-semibold text-zinc-900 group-hover:text-[#ff9d31]"
                        }`}>
                          {item.name}
                        </span>                      </div>
                      {isActive ? (
                        <span className="w-2 h-2 rounded-full bg-black shrink-0 ml-2" />
                      ) : (
                        <ArrowRight className="absolute right-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[#ff9d31] opacity-0 -translate-x-1 transition-all duration-200 group-hover:opacity-100 group-hover:translate-x-0" />
                      )}
                    </a>
                  );
                })}
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* ── Column 4: Right Side Preview Image & Hiring Consultation Form ── */}
      <div className="col-span-3 p-3 flex flex-col antialiased">
        <div className="w-full h-full p-4 sm:p-4.5 flex flex-col justify-between gap-3.5 brand-gradient text-white rounded-2xl  border border-white/20 overflow-hidden">
          {/* Talent Image Preview Card */}
          <div className="relative w-full h-[204px] rounded-xl overflow-hidden border border-white/25  group shrink-0">
            <img
              src={activeCategory.image}
              alt={activeCategory.categoryName}
              className="w-full h-full  transition-transform duration-700 group-hover:scale-105"
            />
            
           

          
          </div>
        

          {/* Quick Action Buttons: Book Call & Contact Us */}
          <div className="w-full flex flex-col gap-2 pt-0.5">
            <div>
          
              <h4 className="text-[12.5px] text-center pb-2 font-extrabold text-white leading-snug">
                Hire Senior Developers
              </h4>
            </div>

            <div className="flex flex-col gap-2">
              <button
                type="button"
                onClick={() => { if (onNavigate) onNavigate("contact"); }}
                className="w-full flex items-center justify-center gap-2 py-2 px-3 rounded-lg text-md font-semibold bg-zinc-900 text-white hover:bg-black active:scale-98 transition-all cursor-pointer shadow-md group"
              >
                <Phone className="w-3.5 h-3.5 text-[#ff9d31] group-hover:scale-110 transition-transform" />
                <span>Book Strategy Call</span>
              </button>

              <button
                type="button"
                onClick={() => { if (onNavigate) onNavigate("contact"); }}
                className="w-full flex items-center justify-center gap-2 py-2 px-3 rounded-lg text-md font-semibold bg-white/95 text-zinc-900 hover:bg-white active:scale-98 transition-all cursor-pointer shadow-2xs group"
              >
                <span>Contact Us</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#E8571F] group-hover:translate-x-0.5 transition-transform" />
              </button>
            </div>

            <p className="text-[9.5px] text-white/90 text-center font-medium leading-tight">
              ✓ 48h Shortlist · Senior Vetted · 2-Wk Risk-Free Trial
            </p>
          </div>
        </div>
      </div>

    </div>
  );
}

function IndustriesPanel({ onNavigate }) {
  const industries = menuPanels.find((p) => p.id === "industries")?.items || [];
  const majorIndustries = industries.slice(0, 8);
  const otherIndustries = industries.slice(8); // 22 items
  const rightColumns = [
    otherIndustries.slice(0, 8),
    otherIndustries.slice(8, 15),
    otherIndustries.slice(15, 22),
  ];

  return (
    <div className="w-full h-[510px] bg-white p-3.5 antialiased overflow-hidden font-montserrat">
      <div className="grid grid-cols-12 gap-0 w-full h-full max-w-[1300px] mx-auto divide-x divide-zinc-200/80">
        
        {/* ── Left Column: MAJOR INDUSTRIES (bg-zinc-50, rounded-2xl) ── */}
        <div className="col-span-3 p-1.5 sm:p-2 flex flex-col h-full antialiased">
          <div className="w-full h-full px-3 py-3.5 flex flex-col gap-1 bg-zinc-50 rounded-2xl border border-zinc-200/80 overflow-hidden">
            <h3 className="text-[13px] font-extrabold uppercase tracking-[0.14em] text-[#ff9d31] mb-1.5 px-2.5">
              MAJOR INDUSTRIES
            </h3>
            <div className="flex flex-col gap-0.5">
              {majorIndustries.map((item) => {
                const slug = item.slug || item.page || item.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
                const targetUrl = `/industries/${slug}`;
                const isActive = location.pathname === targetUrl;

                return (
                  <a
                    key={item.title}
                    href={targetUrl}
                    onClick={(e) => {
                      e.preventDefault();
                      if (onNavigate) onNavigate(targetUrl);
                    }}
                    className={`group relative flex items-center justify-between text-left pl-2.5 pr-6 py-2 rounded-xl transition-all cursor-pointer ${
                      isActive
                        ? "bg-orange-500/10 text-[#F4784B] border border-orange-500/20"
                        : "bg-transparent text-zinc-900 hover:bg-zinc-200/50"
                    }`}
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <IndustryIcon title={item.title} isActive={isActive} />
                      <span className={`text-[14.5px] leading-snug tracking-tight transition-colors ${
                        isActive ? "text-[#F4784B] font-bold" : "font-semibold text-zinc-900 group-hover:text-[#ff9d31]"
                      }`}>
                        {item.title}
                      </span>
                    </div>
                    {isActive ? (
                      <span className="w-1.5 h-1.5 rounded-full bg-[#ff9d31] shrink-0 ml-2" />
                    ) : (
                      <ArrowRight className="absolute right-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[#ff9d31] opacity-0 -translate-x-1 transition-all duration-200 group-hover:opacity-100 group-hover:translate-x-0" />
                    )}
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        {/* ── Right 3 Columns: Other Verticals (Remaining 22 Industries) ── */}
        <div className="col-span-9 grid grid-cols-3 gap-0 px-4 py-3 divide-x divide-zinc-200/80">
          {rightColumns.map((colItems, colIdx) => (
            <div key={colIdx} className="flex flex-col gap-0.5 px-3 first:pl-0 last:pr-0 pt-1">
              <div className="flex flex-col gap-0.5">
                {colItems.map((item) => {
                  const slug = item.slug || item.page || item.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
                  const targetUrl = `/industries/${slug}`;
                  const isActive = location.pathname === targetUrl;

                  return (
                    <a
                      key={item.title}
                      href={targetUrl}
                      onClick={(e) => {
                        e.preventDefault();
                        if (onNavigate) onNavigate(targetUrl);
                      }}
                      className={`group relative flex items-center justify-between text-left pl-2.5 pr-6 py-[10px] rounded-lg transition-all cursor-pointer ${
                        isActive
                          ? "bg-orange-500/10 text-[#F4784B] border border-orange-500/20"
                          : "bg-transparent text-zinc-900 hover:bg-zinc-50"
                      }`}
                    >
                      <div className="flex items-center gap-2 min-w-0">
                        <IndustryIcon title={item.title} isActive={isActive} />
                        <span className={`text-[15px] leading-[21px] tracking-tight transition-colors ${
                          isActive ? "text-[#F4784B] font-bold" : "font-semibold text-zinc-900 group-hover:text-[#ff9d31]"
                        }`}>
                          {item.title}
                        </span>
                      </div>
                      {isActive ? (
                        <span className="w-1.5 h-1.5 rounded-full bg-[#ff9d31] shrink-0 ml-2" />
                      ) : (
                        <ArrowRight className="absolute right-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[#ff9d31] opacity-0 -translate-x-1 transition-all duration-200 group-hover:opacity-100 group-hover:translate-x-0" />
                      )}
                    </a>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}

function ResourcesPanel({ onNavigate }) {
  const location = useLocation();

  const resourceItems = [
    {
      title: "Blogs",
      description: "Deep dives into software architecture, AI agents, and tech insights.",
      page: "blogs",
      url: "/blogs",
      badge: "ARTICLES & INSIGHTS",
      icon: BookOpen,
    },
    {
      title: "Gallery",
      description: "Explore engineering hubs, hackathons, team culture, and project showcases.",
      page: "gallery",
      url: "/gallery",
      badge: "VISUAL SHOWCASE",
      icon: Images,
    },
  ];

  return (
    <div className="w-full h-[135px] bg-white px-6 font-montserrat antialiased flex items-center justify-center">
      <div className="grid grid-cols-2 gap-4 max-w-2xl w-full items-center justify-center">
        {resourceItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.url;
          return (
            <a
              key={item.title}
              href={item.url}
              onClick={(e) => {
                e.preventDefault();
                if (onNavigate) onNavigate(item.page);
              }}
              className={`group relative flex flex-col justify-center h-[105px] px-4 py-3 rounded-xl border transition-all cursor-pointer overflow-hidden ${
                isActive
                  ? "border-[#ff9d31] bg-orange-50/40 shadow-sm"
                  : "border-zinc-200/80 bg-white hover:border-[#ff9d31]/50 hover:bg-orange-50/30 hover:shadow-md"
              }`}
            >
              {/* Soft background ambient corner glow */}
              <div className="pointer-events-none absolute -top-12 -right-12 h-32 w-32 rounded-full bg-[radial-gradient(circle,rgba(255,157,49,0.12),transparent_70%)] opacity-80 transition-opacity group-hover:opacity-100" />

              <div className="relative z-10 flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  {/* Icon Container */}
                  <span
                    className={`flex h-[32px] w-[32px] shrink-0 items-center justify-center rounded-lg transition-colors duration-200 ${
                      isActive
                        ? "bg-[#ff9d31]/22 text-[#F4784B]"
                        : "bg-[#ff9d31]/12 text-[#c2691a] group-hover:bg-[#ff9d31]/20 group-hover:text-[#F4784B]"
                    }`}
                  >
                    <Icon className="h-4.5 w-4.5" strokeWidth={1.9} />
                  </span>

                  <div className="flex flex-col">
                    <span className="text-[10px] font-extrabold uppercase tracking-[0.12em] text-[#ff9d31]">
                      {item.badge}
                    </span>
                    <h4 className="text-[16px] font-extrabold text-zinc-900 tracking-tight leading-none group-hover:text-black mt-0.5">
                      {item.title}
                    </h4>
                  </div>
                </div>

                <span className="flex h-6.5 w-6.5 items-center justify-center rounded-full bg-zinc-100 text-zinc-500 group-hover:bg-[#ff9d31] group-hover:text-white transition-all shadow-2xs">
                  <ArrowRight className="h-3 w-3 group-hover:translate-x-0.5 transition-transform" />
                </span>
              </div>

              <p className="relative z-10 mt-1.5 text-[11.5px] text-zinc-500 group-hover:text-zinc-800 leading-tight font-normal line-clamp-2">
                {item.description}
              </p>
            </a>
          );
        })}
      </div>
    </div>
  );
}

function DropdownPanel({ panel, onNavigate }) {
  if (panel.id === "services") {
    return <ServicesPanel onNavigate={onNavigate} />;
  }
  if (panel.id === "solutions") {
    return <SolutionsPanel onNavigate={onNavigate} />;
  }
  if (panel.id === "developers") {
    return <DevelopersPanel onNavigate={onNavigate} />;
  }
  if (panel.id === "industries") {
    return <IndustriesPanel onNavigate={onNavigate} />;
  }
  if (panel.id === "resources") {
    return <ResourcesPanel onNavigate={onNavigate} />;
  }
  return (
    <div className="flex items-center justify-center bg-white p-5 min-h-[260px]">
      <div className="grid grid-cols-3 gap-4 w-full">
        {panel.items.map((item) => (
          <PanelCard key={item.title} item={item} onNavigate={onNavigate} />
        ))}
      </div>
    </div>
  );
}

const TOP_BAR_FLAGS = [
  { code: "in", name: "India" },
  { code: "gb", name: "UK" },
  { code: "us", name: "US" },
  { code: "np", name: "Nepal" },
  { code: "lk", name: "Sri Lanka" },
  { code: "bd", name: "Bangladesh" },
];

export default function NavbarTwo({ onNavigate, currentPage }) {
  const location = useLocation();
  const [activeMenu, setActiveMenu] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileActiveMenu, setMobileActiveMenu] = useState(null);
  const [isVisible, setIsVisible] = useState(true);
  const [selectedCountry, setSelectedCountry] = useState(TOP_BAR_FLAGS[0]); // Default India
  const [flagDropdownOpen, setFlagDropdownOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const activePanel = getPanel(activeMenu);

  const isSolutionPage = location?.pathname?.startsWith('/solutions') || currentPage === 'solutions';

  useEffect(() => {
    const handleScrollState = () => {
      setIsScrolled(window.scrollY > 30);
    };
    handleScrollState();
    window.addEventListener("scroll", handleScrollState, { passive: true });
    return () => window.removeEventListener("scroll", handleScrollState);
  }, []);

  useEffect(() => {
    setIsVisible(true);
    setActiveMenu(null);
    setFlagDropdownOpen(false);
  }, [location.pathname, currentPage]);

  useEffect(() => {
    let lastScrollY = window.scrollY;

    const getHeroThreshold = () => {
      // Find the explicit hero section on the page
      const heroEl = document.querySelector('[data-hero="true"], [data-hero], #hero');
      if (heroEl) {
        const rect = heroEl.getBoundingClientRect();
        const heroBottom = window.scrollY + rect.bottom;
        return Math.max(heroBottom - 80, 450);
      }
      return Math.max(window.innerHeight - 80, 500);
    };

    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const heroThreshold = getHeroThreshold();

      // Always keep navbar visible inside the Hero section
      if (currentScrollY <= heroThreshold) {
        setIsVisible(true);
        lastScrollY = currentScrollY;
        return;
      }

      const diff = currentScrollY - lastScrollY;
      if (diff > 6) {
        // Scrolling DOWN past the hero section -> Hide navbar
        setIsVisible(false);
        setActiveMenu(null);
        setFlagDropdownOpen(false);
        lastScrollY = currentScrollY;
      } else if (diff < -1) {
        // Scrolling UP anywhere (even very slowly!) -> Show navbar immediately
        setIsVisible(true);
        lastScrollY = currentScrollY;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleMenu = (menuName) => setActiveMenu(activeMenu === menuName ? null : menuName);

  const getPanelHeight = (panelId) => {
    if (panelId === "services") return 480;
    if (panelId === "solutions") return 440;
    if (panelId === "developers") return 440;
    if (panelId === "resources") return 135;
    if (panelId) return 280;
    return 54;
  };

  return (
    <header
      className={`sticky top-0 z-[100] w-full relative font-montserrat transition-all duration-300 ease-in-out ${
        isScrolled
          ? "bg-white/85 backdrop-blur-xl backdrop-saturate-150 shadow-[0_4px_25px_rgba(0,0,0,0.08)] border-b border-zinc-200/80"
          : "bg-white border-b border-zinc-200/60 shadow-[0_1px_15px_rgba(0,0,0,0.04)]"
      } transition-transform duration-300 ease-in-out ${isVisible ? "translate-y-0" : "-translate-y-full"}`}
    >
      {/* ── Main Navbar Row ── */}
      <div className="w-full h-[54px] relative">
        <div className="w-full max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 h-full flex items-center justify-between">
          
          {/* Brand Logo */}
          <a 
            href="#" 
            onClick={(e) => { e.preventDefault(); onNavigate && onNavigate("home"); }}
            className="flex items-center gap-2 text-black hover:opacity-90 transition-opacity z-10 shrink-0"
          >
            <ProbesoftLogo />
          </a>

          {/* Desktop Central Dropdown Navbar (lg breakpoint >= 1024px) - Dynamic Full-Width on Dropdown */}
          <div 
            onMouseLeave={() => setActiveMenu(null)}
            className={`hidden lg:block absolute left-1/2 top-0 -translate-x-1/2 z-[100] transform-gpu transition-[width,max-width] duration-450 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-[width] ${
              activeMenu === "resources"
                ? "w-[800px] xl:w-[860px] max-w-[calc(100vw-32px)]"
                : activeMenu 
                  ? "w-[1140px] xl:w-[1300px] 2xl:w-[1380px] max-w-[calc(100vw-32px)]" 
                  : "w-[680px] xl:w-[880px] max-w-[calc(100vw-280px)]"
            }`}
          >
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" className="pointer-events-none absolute -left-[19.5px] top-0 z-10 text-black"><path d="M 20 20 L 20 0 L 0 0 C 11.046 0 20 11.046 20 20 Z" fill="currentColor" /></svg>
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" className="pointer-events-none absolute -right-[19.5px] top-0 z-10 text-black"><path d="M 0 0 L 20 0 C 8.954 0 0 8.954 0 20 Z" fill="currentColor" /></svg>

            <div className="relative flex w-full flex-col justify-start">
              {/* Top Bar - Solid Black Header (Straight bottom when dropdown is open, rounded-b-2xl when closed) */}
              <div className={`relative z-20 flex h-[54px] w-full items-center justify-center px-3 xl:px-4 bg-black transition-[border-radius] duration-300 ${activeMenu ? "rounded-b-none" : "rounded-b-2xl shadow-md"}`}>
                <nav className="flex w-full items-center justify-center gap-2 xl:gap-5 text-[12.5px] xl:text-sm font-medium text-zinc-400">
                  {navItems.map((item) => item.panelId ? (
                    <button 
                      key={item.label} 
                      onMouseEnter={() => setActiveMenu(item.panelId)}
                      onClick={() => toggleMenu(item.panelId)} 
                      className={`flex cursor-pointer items-center gap-0.5 xl:gap-1 rounded-md px-1.5 xl:px-2.5 py-1 xl:py-1 outline-none transition-colors duration-300 whitespace-nowrap shrink-0 hover:text-white ${activeMenu === item.panelId ? "bg-[#18181b] text-white font-semibold" : "text-zinc-400"}`}
                    >
                      {item.label}<ChevronDown className={`h-3.5 w-3.5 xl:h-4 xl:w-4 opacity-75 transition-transform duration-300 ${activeMenu === item.panelId ? "rotate-180" : ""}`} />
                    </button>
                  ) : (
                    <a 
                      key={item.label} 
                      href={item.href || "#"} 
                      onMouseEnter={() => setActiveMenu(null)}
                      onClick={(e) => {
                        e.preventDefault();
                        if (item.sectionId) {
                          const el = document.getElementById(item.sectionId);
                          if (el) {
                            if (window.__lenis) window.__lenis.scrollTo(el, { offset: -80 });
                            else el.scrollIntoView({ behavior: "smooth" });
                          }
                        } else if (item.page && onNavigate) {
                          onNavigate(item.page);
                        }
                      }}
                      className={`px-1.5 xl:px-2.5 py-1 xl:py-1 transition-colors duration-300 whitespace-nowrap shrink-0 hover:text-white ${currentPage === item.page ? "text-white font-semibold" : "text-zinc-400"}`}
                    >
                      {item.label}
                    </a>
                  ))}
                </nav>
              </div>

              {/* Expanding & Retracting Dropdown Menu Below Top Bar - Pure White Theme */}
              <AnimatePresence>
                {activePanel && (
                  <motion.div 
                    key="mega-menu-panel" 
                    initial={{ height: 0, opacity: 0 }} 
                    animate={{ 
                      height: activePanel.id === "services" ? 510 : activePanel.id === "industries" ? 510 : ["solutions", "developers"].includes(activePanel.id) ? 440 : activePanel.id === "resources" ? 135 : 260,
                      opacity: 1 
                    }} 
                    exit={{ height: 0, opacity: 0 }} 
                    transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }} 
                    className="overflow-hidden bg-white rounded-b-[24px] text-zinc-950 antialiased [text-rendering:optimizeLegibility] shadow-xl"
                  >
                    <motion.div
                      key={activePanel.id}
                      initial={{ opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <DropdownPanel panel={activePanel} onNavigate={onNavigate} />
                    </motion.div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* CTA Button & Flag Selector Dropdown (Desktop >= 1024px) */}
          <div className="hidden lg:flex items-center gap-3 z-10 shrink-0 ml-auto translate-x-2 xl:translate-x-4">
            {/* Flag Selector Dropdown (Hover-triggered) */}
            <div 
              className="relative py-2"
              onMouseEnter={() => setFlagDropdownOpen(true)}
              onMouseLeave={() => setFlagDropdownOpen(false)}
            >
              <button
                type="button"
                onClick={() => setFlagDropdownOpen((open) => !open)}
                className="group flex items-center gap-1.5 p-1 transition-all cursor-pointer outline-none bg-transparent hover:opacity-85"
                title={`Selected country: ${selectedCountry.name}`}
              >
                <img
                  src={`https://flagcdn.com/w80/${selectedCountry.code}.png`}
                  alt={selectedCountry.name}
                  className="w-7.5 h-5 sm:w-8.5 sm:h-5.5 object-cover rounded-[3px] shadow-2xs shrink-0 border border-zinc-200/80 group-hover:scale-105 transition-transform"
                />
                <ChevronDown className={`w-4 h-4 text-zinc-700 group-hover:text-black transition-transform duration-200 ${flagDropdownOpen ? "rotate-180" : ""}`} />
              </button>

              {/* Country Dropdown Menu */}
              <AnimatePresence>
                {flagDropdownOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 4, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 4, scale: 0.96 }}
                    transition={{ duration: 0.15 }}
                    className="absolute right-0 top-full mt-0 w-36 bg-white rounded-xl shadow-xl border border-zinc-200/80 py-1.5 z-50 overflow-hidden"
                  >
                    {TOP_BAR_FLAGS.map((country) => (
                      <button
                        key={country.code}
                        type="button"
                        onClick={() => {
                          setSelectedCountry(country);
                          setFlagDropdownOpen(false);
                        }}
                        className={`w-full flex items-center gap-2.5 px-3 py-1.5 text-xs font-medium text-left hover:bg-zinc-100 transition-colors cursor-pointer ${
                          selectedCountry.code === country.code ? "bg-orange-50/80 text-orange-600 font-semibold" : "text-zinc-700"
                        }`}
                      >
                        <img
                          src={`https://flagcdn.com/w80/${country.code}.png`}
                          alt={country.name}
                          className="w-5.5 h-3.5 object-cover rounded-[2px] shadow-2xs shrink-0"
                        />
                        <span>{country.name}</span>
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <button 
              onClick={() => onNavigate && onNavigate("contact")}
              className="btn-skew-fill btn-skew-fill-dark group !py-1.5 xl:!py-2 !px-3.5 xl:!px-4.5 text-xs xl:text-sm whitespace-nowrap cursor-pointer shadow-xs"
            >
              <span>Contact Us</span>
              <ArrowUpRight className="btn-arrow h-3.5 w-3.5 xl:h-4 xl:w-4" />
            </button>
          </div>

          {/* Mobile menu trigger (< 1024px) */}
          <div className="flex lg:hidden items-center gap-2 z-10 shrink-0">
            <button 
              onClick={() => onNavigate && onNavigate("contact")}
              className="btn-skew-fill btn-skew-fill-dark group !py-1 !px-2.5 sm:!px-3.5 text-xs whitespace-nowrap shadow-xs"
            >
              <span>Contact Us</span>
              <ArrowUpRight className="btn-arrow h-3 w-3" />
            </button>
            <button onClick={() => setMobileOpen((open) => !open)} className="grid size-9 place-items-center rounded-lg border border-zinc-200 text-zinc-900">
              {mobileOpen ? <X className="size-4" /> : <Menu className="size-4" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -10 }} 
            animate={{ opacity: 1, y: 0 }} 
            exit={{ opacity: 0, y: -10 }} 
            transition={{ duration: 0.2 }}
            className="absolute top-full left-0 right-0 z-[110] w-full max-h-[calc(100vh-60px)] overflow-y-auto bg-black text-white shadow-2xl lg:hidden border-t border-zinc-800"
          >
            <div className="grid gap-1 p-4 pb-8">
              {navItems.map((item) => {
                const panel = item.panelId ? getPanel(item.panelId) : null;
                const isOpen = mobileActiveMenu === item.panelId;

                if (!item.panelId) {
                  return (
                    <a 
                      key={item.label} 
                      href={item.href || "#"} 
                      onClick={(e) => {
                        e.preventDefault();
                        if (item.page && onNavigate) {
                          onNavigate(item.page);
                        }
                        setMobileOpen(false);
                      }}
                      className="flex items-center justify-between rounded-lg px-3.5 py-2.5 text-sm font-medium text-zinc-300 hover:bg-white/10 hover:text-white transition-colors"
                    >
                      {item.label}
                    </a>
                  );
                }

                return (
                  <div key={item.label}>
                    <button 
                      type="button" 
                      onClick={() => setMobileActiveMenu(isOpen ? null : item.panelId)} 
                      className="flex w-full items-center justify-between rounded-lg px-3.5 py-2.5 text-left text-sm font-medium text-zinc-300 hover:bg-white/10 hover:text-white transition-colors"
                    >
                      <span>{item.label}</span>
                      <ChevronDown className={`size-4 transition-transform duration-200 ${isOpen ? "rotate-180 text-white" : "text-zinc-500"}`} />
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && panel && (
                        <motion.div 
                          initial={{ height: 0, opacity: 0 }} 
                          animate={{ height: "auto", opacity: 1 }} 
                          exit={{ height: 0, opacity: 0 }} 
                          transition={{ duration: 0.2 }} 
                          className="overflow-hidden"
                        >
                          {panel.id === "services" || panel.id === "solutions" || panel.id === "developers" ? (
                            <div className="mx-3 my-1 grid gap-4 border-l border-white/15 pl-3.5 py-2">
                              {Object.values(
                                panel.id === "services"
                                  ? servicesCategoriesData
                                  : panel.id === "solutions"
                                  ? solutionsCategoriesData
                                  : developersCategoriesData
                              ).map((cat) => (
                                <div key={cat.categoryName} className="flex flex-col gap-2">
                                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#ff9d31]">{cat.categoryName}</span>
                                  {cat.columns.flatMap((c) => c.items).slice(0, 4).map((item) => (
                                    <a 
                                      key={item.name} 
                                      href="#" 
                                      onClick={(e) => {
                                        e.preventDefault();
                                        if (onNavigate) onNavigate(item.page || panel.id);
                                        setMobileOpen(false);
                                      }}
                                      className="rounded-md py-1.5 px-2 hover:bg-white/10 transition-colors"
                                    >
                                      <span className="block text-xs sm:text-sm font-medium text-zinc-200 hover:text-white">{item.name}</span>
                                      {item.subtitle && <span className="block text-[11px] text-zinc-400">{item.subtitle}</span>}
                                    </a>
                                  ))}
                                </div>
                              ))}
                            </div>
                          ) : (
                            <div className="mx-3 my-1 grid gap-2 border-l border-white/15 pl-3.5 py-2">
                              {panel.items.map((panelItem) => (
                                <a 
                                  key={panelItem.title} 
                                  href="#" 
                                  onClick={(e) => {
                                    e.preventDefault();
                                    if (onNavigate) onNavigate(panelItem.page || panel.id);
                                    setMobileOpen(false);
                                  }}
                                  className="rounded-md px-3 py-2 hover:bg-white/10 transition-colors"
                                >
                                  <span className="block text-xs sm:text-sm font-medium text-white">{panelItem.title}</span>
                                  {panelItem.description && <span className="mt-0.5 block text-[11px] leading-relaxed text-zinc-400">{panelItem.description}</span>}
                                </a>
                              ))}
                            </div>
                          )}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}

              {/* Country / Flag Selector Section at Bottom of Mobile Hamburger Menu */}
              <div className="mt-4 pt-4 border-t border-zinc-800 px-2 flex flex-col gap-2.5">
                <p className="text-[11px] font-semibold text-zinc-400 uppercase tracking-wider px-1">
                  Select Region / Country
                </p>
                <div className="grid grid-cols-2 gap-2">
                  {TOP_BAR_FLAGS.map((country) => (
                    <button
                      key={country.code}
                      type="button"
                      onClick={() => {
                        setSelectedCountry(country);
                        setMobileOpen(false);
                      }}
                      className={`flex items-center gap-2 px-3 py-2 rounded-lg border text-xs font-medium transition-all cursor-pointer ${
                        selectedCountry.code === country.code
                          ? "bg-white/15 border-orange-500 text-white font-semibold shadow-xs"
                          : "bg-zinc-900/90 border-zinc-800 text-zinc-400 hover:bg-white/10 hover:text-zinc-200"
                      }`}
                    >
                      <img
                        src={`https://flagcdn.com/w80/${country.code}.png`}
                        alt={country.name}
                        className="w-5 h-3.5 object-cover rounded-[2px] shrink-0"
                      />
                      <span className="truncate">{country.name}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
