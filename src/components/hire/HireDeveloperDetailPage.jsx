import React, { useState, useRef, useEffect } from "react";
import { motion, MotionConfig, AnimatePresence, useScroll, useSpring, useReducedMotion } from "motion/react";
import {
  Code2,
  CheckCircle2,
  ShieldCheck,
  Cpu,
  Layers,
  ArrowRight,
  ArrowUpRight,
  Sparkles,
  Plus,
  Minus,
  Check,
  Globe,
  Users,
  Terminal,
  Briefcase,
  Rocket,
  ChevronLeft,
  ChevronRight,
  CheckCircle,
  DollarSign,
  Database,
  Palette,
  Server,
  Zap,
  Cloud,
  Pause,
  Play,
  Kanban,
  GitPullRequest,
  UserCheck,
  Compass,
  RefreshCw,
  CreditCard,
  UserPlus,
  GraduationCap,
  Building2,
  Lock
} from "lucide-react";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLenis } from "../../hooks/useLenis";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const HERO_IMAGE =
  "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=2000&q=80";

const EASE = [0.16, 1, 0.3, 1];

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.3 },
};

const heroIn = (delay) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, delay, ease: EASE },
});

const YOU_DO_RESPONSIBILITIES = [
  {
    icon: Kanban,
    title: "Set sprint priorities and tickets",
    desc: "Direct product goals, backlog priorities, and daily developer assignments.",
  },
  {
    icon: GitPullRequest,
    title: "Review and merge pull requests",
    desc: "Full code repository ownership with direct PR review and merge authority.",
  },
  {
    icon: UserCheck,
    title: "Approve any hire before onboarding",
    desc: "Interview developers yourself and give final sign-off before assignment.",
  },
  {
    icon: Compass,
    title: "Own the product roadmap",
    desc: "Retain 100% strategic direction and technical architecture ownership.",
  },
  {
    icon: RefreshCw,
    title: "Fire or replace anytime — no reason needed",
    desc: "Complete flexibility to swap developers or pause engagement with zero penalty.",
  },
];

const WE_DO_RESPONSIBILITIES = [
  {
    icon: CreditCard,
    title: "Payroll, benefits, taxes & equipment",
    desc: "End-to-end management of competitive salaries, healthcare, taxes & hardware.",
    badge: "Full Ops",
  },
  {
    icon: UserPlus,
    title: "Backfill in 5 business days",
    desc: "Rapid replacement guarantee if any engineer isn't the right fit for your team.",
    badge: "5-Day Guarantee",
  },
  {
    icon: ShieldCheck,
    title: "Cover time-off with substitute engineer",
    desc: "Seamless standby coverage during planned absences to keep your velocity intact.",
    badge: "Zero Downtime",
  },
  {
    icon: GraduationCap,
    title: "Continuous training & React ecosystem",
    desc: "Ongoing skill upgrades in React 19, Next.js, performance optimization & AI tools.",
    badge: "Up to Date",
  },
  {
    icon: Building2,
    title: "Immigration, contractor legal & payment ops",
    desc: "We manage cross-border compliance, legal contracts, IP transfer & global payouts.",
    badge: "100% Compliant",
  },
];





// Interactive Code Snippet Examples
const CODE_DEMOS = [
  {
    id: "rsc",
    title: "React 19 Server Actions & RSC",
    description: "Zero-bundle-size server rendering with inline async server mutations.",
    code: `// Server Component with Direct Database Query & Action
import { db } from "@/lib/db";
import { revalidatePath } from "next/cache";

export async function UpdateProfile({ userId, formData }: ProfileProps) {
  "use server";
  
  const bio = formData.get("bio") as string;
  await db.user.update({
    where: { id: userId },
    data: { bio, updatedAt: new Date() }
  });
  
  revalidatePath("/dashboard/profile");
}

export default async function UserProfileCard({ userId }: { userId: string }) {
  const user = await db.user.findUnique({ where: { id: userId } });
  
  return (
    <div className="p-6 bg-zinc-900 border border-zinc-800 rounded-2xl">
      <h3 className="text-xl font-bold text-white">{user.name}</h3>
      <p className="text-zinc-400 mt-1">{user.email}</p>
      
      <form action={UpdateProfile.bind(null, userId)} className="mt-4 flex gap-3">
        <input name="bio" defaultValue={user.bio} className="bg-zinc-800 px-3 py-2 rounded-lg text-white w-full" />
        <button type="submit" className="bg-[#09090b] hover:bg-zinc-800 text-white font-medium px-4 py-2 rounded-lg">
          Save Bio
        </button>
      </form>
    </div>
  );
}`
  },
  {
    id: "query",
    title: "Optimistic React Query v5",
    description: "Sub-second UI update with instant rollback on API error.",
    code: `import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateTodoApi } from "@/api/todos";

export function useOptimisticTodoUpdate() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateTodoApi,
    onMutate: async (newTodo) => {
      await queryClient.cancelQueries({ queryKey: ["todos"] });
      const previousTodos = queryClient.getQueryData(["todos"]);
      
      queryClient.setQueryData(["todos"], (old: Todo[]) => 
        old.map(t => t.id === newTodo.id ? { ...t, ...newTodo } : t)
      );

      return { previousTodos };
    },
    onError: (err, newTodo, context) => {
      queryClient.setQueryData(["todos"], context?.previousTodos);
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ["todos"] });
    }
  });
}`
  },
  {
    id: "zustand",
    title: "Lightweight Zustand Global Store",
    description: "Zero-boilerplate global state with persistence & middleware.",
    code: `import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

interface CartState {
  items: Array<{ id: string; name: string; price: number; qty: number }>;
  addItem: (item: { id: string; name: string; price: number }) => void;
  removeItem: (id: string) => void;
  clearCart: () => void;
}

export const useCartStore = create<CartState>()(
  persist(
    (set) => ({
      items: [],
      addItem: (newItem) => set((state) => {
        const existing = state.items.find(i => i.id === newItem.id);
        if (existing) {
          return {
            items: state.items.map(i => i.id === newItem.id ? { ...i, qty: i.qty + 1 } : i)
          };
        }
        return { items: [...state.items, { ...newItem, qty: 1 }] };
      }),
      removeItem: (id) => set((state) => ({
        items: state.items.filter(i => i.id !== id)
      })),
      clearCart: () => set({ items: [] })
    }),
    { name: "shopping-cart-storage", storage: createJSONStorage(() => localStorage) }
  )
);`
  }
];





// FAQ Data matching screenshot
const FAQS = [
  {
    q: "How fast can they start?",
    a: "Most engineers can start within 3–5 business days. We maintain a bench of pre-vetted senior React developers ready for immediate deployment."
  },
  {
    q: "Can I interview them first?",
    a: "Yes, 100%. We send 3–5 handpicked candidate profiles with CVs, video intros, and code samples. You conduct direct 1-on-1 interviews and technical evaluations before making any hiring decision."
  },
  {
    q: "What if the developer isn't a fit?",
    a: "We offer a 1-week paid trial and a 30-day replacement guarantee. If a developer isn't working out for any reason, we backfill and replace them within 5 business days at no extra cost."
  },
  {
    q: "Who owns the code they write?",
    a: "You own 100% of all intellectual property, source code, repositories, and technical documentation from day one. Strict NDAs and IP assignment contracts are signed prior to onboarding."
  },
  {
    q: "What are the working hours?",
    a: "Developers align directly with your timezone (EST, PST, GMT, CET, IST, etc.), ensuring at least 4–5 hours of direct real-time working overlap every day for standups and Slack communications."
  },
  {
    q: "What's the minimum contract?",
    a: "Our standard engagement starts at a 3-month contract on a monthly recurring basis. You can scale your team up, down, or pause with a standard 30-day notice."
  },
  {
    q: "How do you handle vacation and sick leave?",
    a: "We manage all paid time off, holidays, and sick leaves. For planned extended leaves, we provide a trained substitute engineer so your sprint velocity never stalls."
  },
  {
    q: "Can we hire the engineer full-time on our own payroll later?",
    a: "Yes. After 6 months of contract engagement, you can transition any Probey engineer to your direct internal payroll under our transparent buy-out agreement."
  }
];

function ReactDevFAQRow({ q, a, isOpen, onToggle, onHover }) {
  const reduce = !!useReducedMotion();

  return (
    <div
      onMouseEnter={onHover}
      className={`faq-row-container border-b border-black/10 transition-colors duration-300 rounded-xl px-3.5 sm:px-5 ${
        isOpen ? "bg-white/90 shadow-sm" : "hover:bg-black/5"
      }`}
    >
      <button
        type="button"
        onClick={onToggle}
        className="group w-full py-4 sm:py-5 flex items-center justify-between text-left cursor-pointer focus:outline-none select-none"
        aria-expanded={isOpen}
      >
        <div className="flex items-center min-w-0 pr-3 sm:pr-4">
          <span className="font-urbanist text-sm sm:text-[15px] lg:text-[16px] font-bold tracking-[0.02em] leading-snug text-[#09090b] transition-colors duration-200">
            {q}
          </span>
        </div>

        <div className="shrink-0 flex items-center justify-center ml-2">
          <motion.div
            animate={{ rotate: isOpen ? 45 : 0 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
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
            transition={reduce ? { duration: 0 } : { duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden"
          >
            <div className="pb-4 sm:pb-5 pr-2 sm:pr-4">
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

function ReactDevFAQList() {
  const [openId, setOpenId] = useState(() => FAQS[0]?.q ?? null);

  const handleToggle = (question) => {
    setOpenId((prev) => (prev === question ? null : question));
  };

  const canHoverRef = useRef(null);
  const handleHover = (question) => {
    if (canHoverRef.current === null) {
      canHoverRef.current =
        typeof window !== "undefined" &&
        window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    }
    if (canHoverRef.current) setOpenId(question);
  };

  const half = Math.ceil(FAQS.length / 2);
  const leftColumn = FAQS.slice(0, half);
  const rightColumn = FAQS.slice(half);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-8 sm:gap-x-12 lg:gap-x-16 gap-y-0 items-start min-h-[250px]">
      <div className="space-y-0">
        {leftColumn.map((item) => (
          <ReactDevFAQRow
            key={item.q}
            q={item.q}
            a={item.a}
            isOpen={openId === item.q}
            onToggle={() => handleToggle(item.q)}
            onHover={() => handleHover(item.q)}
          />
        ))}
      </div>

      <div className="space-y-0">
        {rightColumn.map((item) => (
          <ReactDevFAQRow
            key={item.q}
            q={item.q}
            a={item.a}
            isOpen={openId === item.q}
            onToggle={() => handleToggle(item.q)}
            onHover={() => handleHover(item.q)}
          />
        ))}
      </div>
    </div>
  );
}

const VETTING_GATES = [
  {
    number: "01",
    label: "RESUME & EXPERIENCE",
    passRate: "Top 45% Pass",
    title: "Screening & Background Verification",
    description: "We audit past production projects, team contributions, communication fluency, and background references.",
    details: [
      "Verifying 4+ years of hands-on React production experience",
      "English proficiency & real-time Slack/Zoom communication test",
      "Reference check with former CTOs and Engineering Leads"
    ]
  },
  {
    number: "02",
    label: "TECHNICAL SCREENING",
    passRate: "Top 25% Pass",
    title: "React Core & JS Internals Deep Dive",
    description: "Assessing knowledge of JS engines, event loops, closure memory traps, Fiber reconciler, hooks lifecycle, and state architecture.",
    details: [
      "Virtual DOM reconciliation & batch rendering mechanics",
      "Custom hook abstractions, memory leak detection, cleanup effects",
      "State management patterns (Zustand, Redux Toolkit, React Query)"
    ]
  },
  {
    number: "03",
    label: "CODING & ARCHITECTURE",
    passRate: "Top 15% Pass",
    title: "Real-world Architecture Challenge",
    description: "Candidates build a production-grade feature with SSR, edge routing, caching, strict TypeScript, and modular design.",
    details: [
      "Next.js App Router / Server Actions & RSC implementation",
      "Performance optimization (Lighthouse, Core Web Vitals, code-splitting)",
      "Clean code principles & accessible design system integration"
    ]
  },
  {
    number: "04",
    label: "LIVE PAIRING",
    passRate: "Top 10% Pass",
    title: "Live System Design & Pair Programming",
    description: "90-minute live session with a Senior Principal Architect solving async state synchronization, debugging, and API integration.",
    details: [
      "Live refactoring of legacy component structures",
      "Real-time API error handling, retry policies, and fallback states",
      "System architecture & component tree state flow design"
    ]
  },
  {
    number: "05",
    label: "FINAL INTERVIEW",
    passRate: "Top 8% Pass",
    title: "Executive & Culture Alignment",
    description: "Final evaluation of problem-solving adaptability, sprint ownership, remote work discipline, and product mindset.",
    details: [
      "Timezone overlap & proactive daily communication commitment",
      "Agile/Scrum workflow alignment & ticket estimation accuracy",
      "Final sign-off by Probey VP of Engineering"
    ]
  }
];

const SKILLS_DATA = [
  {
    id: 'frameworks',
    category: 'FRAMEWORKS',
    title: 'Frameworks & Routers',
    icon: Code2,
    description: 'Building edge-ready, server-rendered React applications with modern app directory routing.',
    techs: ['React 18', 'Next.js 14 App Router', 'Remix', 'TanStack Start', 'RSC'],
    theme: 'dark',
    accentColor: 'from-amber-500/20 to-orange-500/5',
    badgeClass: 'bg-amber-500/15 text-amber-400',
    image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'state-data',
    category: 'STATE & DATA',
    title: 'State & Data Flow',
    icon: Database,
    description: 'Asynchronous server state caching, reactive stores, and real-time data sync harnesses.',
    techs: ['TanStack Query', 'Zustand', 'Redux Toolkit', 'Jotai', 'tRPC'],
    theme: 'light',
    accentColor: 'from-[#e3d7c0]/40 to-[#eae1ce]/20',
    badgeClass: 'bg-[#e2d5bd] text-[#8c5a12]',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'styling',
    category: 'STYLING',
    title: 'Design Systems & UI',
    icon: Palette,
    description: 'Pixel-perfect, accessible component interfaces with modern CSS engines and utility primitives.',
    techs: ['Tailwind CSS', 'Radix UI', 'shadcn/ui', 'CSS Modules', 'Styled'],
    theme: 'dark',
    accentColor: 'from-rose-500/20 to-purple-500/5',
    badgeClass: 'bg-rose-500/15 text-rose-300',
    image: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'testing',
    category: 'TESTING',
    title: 'Testing & QA Harness',
    icon: ShieldCheck,
    description: 'Bulletproof test coverage, component isolation stories, and automated E2E browser verification.',
    techs: ['Vitest', 'Jest', 'RTL', 'Playwright', 'Cypress', 'Storybook'],
    theme: 'light',
    accentColor: 'from-[#e5dbc7]/40 to-[#eee5d3]/20',
    badgeClass: 'bg-[#e0d3ba] text-[#7a4e0f]',
    image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'backend',
    category: 'BACKEND INTEGRATION',
    title: 'Backend & Edge APIs',
    icon: Server,
    description: 'High-throughput microservices connection, WebSockets, serverless edge, and streaming SSE.',
    techs: ['REST', 'GraphQL', 'WebSockets', 'SSE', 'Edge Functions'],
    theme: 'dark',
    accentColor: 'from-emerald-500/20 to-teal-500/5',
    badgeClass: 'bg-emerald-500/15 text-emerald-300',
    image: 'https://images.unsplash.com/photo-1618401471353-b98afee0b2eb?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'performance',
    category: 'PERFORMANCE',
    title: 'Performance & Vitals',
    icon: Zap,
    description: 'Optimizing Core Web Vitals, dynamic bundle splitting, SSG pre-rendering, and streaming SSR.',
    techs: ['Core Web Vitals', 'Bundle Analysis', 'ISR/SSG', 'Suspense'],
    theme: 'light',
    accentColor: 'from-[#e8dfcd]/40 to-[#f2ea99]/10',
    badgeClass: 'bg-[#ded0b6] text-[#805313]',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'deployment',
    category: 'DEPLOYMENT',
    title: 'Cloud & DevOps',
    icon: Cloud,
    description: 'Automated CI/CD workflows, edge network deployments, Docker containers, and cloud scaling.',
    techs: ['Vercel', 'Cloudflare', 'AWS Amplify', 'Netlify', 'Docker'],
    theme: 'dark',
    accentColor: 'from-amber-600/20 to-yellow-500/5',
    badgeClass: 'bg-amber-400/15 text-amber-300',
    image: 'https://images.unsplash.com/photo-1667372393119-3d4c48d07fc9?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'adjacent',
    category: 'ADJACENT SKILLS',
    title: 'Adjacent Skills',
    icon: Layers,
    description: 'Strict TypeScript architecture, native mobile React Native, and WCAG 2.2 accessibility standard.',
    techs: ['TypeScript Strict', 'Node.js APIs', 'React Native', 'WCAG 2.2'],
    theme: 'light',
    accentColor: 'from-[#eae2d3]/50 to-[#f5ede0]/30',
    badgeClass: 'bg-[#dfd3bc] text-[#734a0e]',
    image: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=800&q=80',
  },
];

import { api } from "../../api/client";

export default function HireDeveloperDetailPage({ onNavigate, slug }) {
  const [pageData, setPageData] = useState(null);

  useEffect(() => {
    const fetchDynamicPageData = async () => {
      const activeSlug = slug || "react-js";
      try {
        const data = await api.getDeveloperPageBySlug(activeSlug);
        const payload = data?.data !== undefined ? data.data : data;
        if (payload) {
          setPageData(payload);
          if (payload.seo?.metaTitle) {
            document.title = payload.seo.metaTitle;
          }
        }
      } catch (err) {
        console.warn("Using static master template fallback:", err);
      }
    };
    fetchDynamicPageData();
  }, [slug]);

  // Sticky Hero Expansion & Smooth Scroll Refs
  const heroContainerRef = useRef(null);
  const heroWrapperRef = useRef(null);
  const heroCardRef = useRef(null);

  // Lenis Momentum Smooth Scroll + GSAP ScrollTrigger Hero Card Expansion (Identical to About Page)
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.0,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 1.0,
      touchMultiplier: 1.2,
    });

    function updateLenis(time) {
      lenis.raf(time * 1000);
    }

    gsap.ticker.add(updateLenis);
    gsap.ticker.lagSmoothing(0);

    lenis.on("scroll", ScrollTrigger.update);

    const ctx = gsap.context(() => {
      if (!heroContainerRef.current || !heroCardRef.current) return;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: heroContainerRef.current,
          start: "top top",
          end: "+=100",
          scrub: 0.1,
          invalidateOnRefresh: true,
        },
      });

      tl.fromTo(
        heroCardRef.current,
        {
          scaleX: 0.975,
          scaleY: 0.98,
          borderRadius: "24px",
        },
        {
          scaleX: 1,
          scaleY: 1,
          borderRadius: "28px",
          ease: "power1.out",
          force3D: true,
        }
      );
    });

    ScrollTrigger.refresh();

    return () => {
      ctx.revert();
      gsap.ticker.remove(updateLenis);
      lenis.destroy();
    };
  }, []);

  // Skills Horizontal Scroll State
  const skillsScrollRef = useRef(null);
  const [isSkillsPaused, setIsSkillsPaused] = useState(false);
  const [isSkillsDragging, setIsSkillsDragging] = useState(false);
  const [skillsStartX, setSkillsStartX] = useState(0);
  const [skillsScrollLeft, setSkillsScrollLeft] = useState(0);
  const skillsAnimFrameId = useRef(null);

  const activeSkillsData = pageData?.skills?.items?.length > 0 ? pageData.skills.items : SKILLS_DATA;
  const displaySkillsCards = [
    ...activeSkillsData,
    ...activeSkillsData,
    ...activeSkillsData,
    ...activeSkillsData,
    ...activeSkillsData,
  ];

  const activeVettingGates = pageData?.vettingGates?.items?.length > 0 ? pageData.vettingGates.items : VETTING_GATES;
  const activeYouDo = pageData?.responsibilities?.youDo?.length > 0 ? pageData.responsibilities.youDo : YOU_DO_RESPONSIBILITIES;
  const activeWeDo = pageData?.responsibilities?.weDo?.length > 0 ? pageData.responsibilities.weDo : WE_DO_RESPONSIBILITIES;

  useEffect(() => {
    const container = skillsScrollRef.current;
    if (!container) return;

    const scrollSpeed = 0.8; // Smooth 60fps continuous horizontal scroll

    const step = () => {
      if (!isSkillsPaused && !isSkillsDragging && container) {
        container.scrollLeft += scrollSpeed;
        const singleSetWidth = container.scrollWidth / 5;
        if (container.scrollLeft >= singleSetWidth * 3) {
          container.scrollLeft -= singleSetWidth;
        } else if (container.scrollLeft <= 0) {
          container.scrollLeft += singleSetWidth * 2;
        }
      }
      skillsAnimFrameId.current = requestAnimationFrame(step);
    };

    skillsAnimFrameId.current = requestAnimationFrame(step);

    return () => {
      if (skillsAnimFrameId.current) {
        cancelAnimationFrame(skillsAnimFrameId.current);
      }
    };
  }, [isSkillsPaused, isSkillsDragging]);

  const handleSkillsScrollLeft = () => {
    if (skillsScrollRef.current) {
      skillsScrollRef.current.scrollBy({ left: -400, behavior: 'smooth' });
    }
  };

  const handleSkillsScrollRight = () => {
    if (skillsScrollRef.current) {
      skillsScrollRef.current.scrollBy({ left: 400, behavior: 'smooth' });
    }
  };

  const handleSkillsMouseDown = (e) => {
    setIsSkillsDragging(true);
    setSkillsStartX(e.pageX - skillsScrollRef.current.offsetLeft);
    setSkillsScrollLeft(skillsScrollRef.current.scrollLeft);
  };

  const handleSkillsMouseLeave = () => {
    setIsSkillsDragging(false);
    setIsSkillsPaused(false);
  };

  const handleSkillsMouseUp = () => {
    setIsSkillsDragging(false);
  };

  const handleSkillsMouseMove = (e) => {
    if (!isSkillsDragging) return;
    e.preventDefault();
    const x = e.pageX - skillsScrollRef.current.offsetLeft;
    const walk = (x - skillsStartX) * 1.8;
    skillsScrollRef.current.scrollLeft = skillsScrollLeft - walk;
  };

  // Active Vetting Gate State & Rail Scroll Hooks (Exact About Page Pattern)
  const vettingRailRef = useRef(null);
  const [activeVettingGate, setActiveVettingGate] = useState(0);

  const { scrollYProgress: vettingScrollYProgress } = useScroll({
    target: vettingRailRef,
    offset: ["start 60%", "end 60%"],
  });
  const vettingFill = useSpring(vettingScrollYProgress, { stiffness: 120, damping: 30, mass: 0.3 });

  useEffect(() => {
    const items = activeVettingGates.map((g) => document.getElementById(`gate-${g.number}`)).filter(Boolean);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const index = VETTING_GATES.findIndex((g) => `gate-${g.number}` === entry.target.id);
          if (index >= 0) setActiveVettingGate(index);
        });
      },
      { rootMargin: "-45% 0px -45% 0px" }
    );
    items.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const jumpToGate = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  // Active Code Demo Tab State
  const [activeCodeTab, setActiveCodeTab] = useState("rsc");

  // FAQ Accordion State
  const [openFaq, setOpenFaq] = useState(null);

  const toggleFaq = (index) => {
    setOpenFaq(openFaq === index ? null : index);
  };



  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-white text-zinc-900 font-montserrat selection:bg-[#ff9d31] selection:text-black overflow-x-clip antialiased">
        
        {/* ═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═� */}
        {/* ── 1. STICKY HERO SECTION (GSAP Scroll Expansion Container) ── */}
        {/* ═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═� */}
        <div ref={heroContainerRef} className="relative w-full h-[calc(100vh+100px)] bg-white">
          <div
            ref={heroWrapperRef}
            className="fixed top-0 left-0 w-full h-screen flex flex-col items-center justify-start overflow-hidden z-10 pointer-events-none"
            style={{ willChange: "transform", backfaceVisibility: "hidden" }}
          >
            <div
              ref={heroCardRef}
              className="relative flex items-center justify-center origin-center pointer-events-auto w-[calc(100%-24px)] h-[calc(100vh-84px)] mt-[68px]"
              style={{
                borderRadius: "24px",
                transform: "translate3d(0, 0, 0)",
                transformStyle: "preserve-3d",
                willChange: "transform, border-radius",
                backfaceVisibility: "hidden",
                WebkitFontSmoothing: "subpixel-antialiased",
              }}
            >
              {/* Inner clipped card wrapper with dark background */}
              <div className="absolute inset-0 overflow-hidden rounded-[inherit] bg-zinc-900 flex items-center justify-center">
                {/* Background photograph */}
                <motion.img
                  src={pageData?.heroImage || HERO_IMAGE}
                  alt="Hire Developers"
                  initial={{ scale: 1.15, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ scale: { duration: 2.2, ease: EASE }, opacity: { duration: 0.8 } }}
                  className="absolute inset-0 h-full w-full object-cover object-[center_20%] pointer-events-none"
                />

                {/* Gradient Overlay for legibility */}
                <motion.div
                  initial={{ opacity: 0, y: "35%" }}
                  animate={{ opacity: 1, y: "0%" }}
                  transition={{ duration: 1.4, delay: 0.15, ease: EASE }}
                  className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/70 to-black/30 pointer-events-none"
                />

                {/* Copy Content */}
                <div
                  className="relative z-10 w-full mx-auto max-w-8xl px-4 sm:px-8 lg:px-14 pointer-events-auto"
                  style={{
                    transform: "translate3d(0, 0, 0)",
                    backfaceVisibility: "hidden",
                    WebkitFontSmoothing: "antialiased",
                  }}
                >
                  <div className="max-w-5xl py-12 sm:py-20 lg:py-28">
                    
                    {/* Tag / Badge */}
                    <motion.span
                      {...heroIn(0.45)}
                      className="w-fit inline-flex items-center gap-2 rounded-full bg-white/95 px-4 py-1.5 text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.12em] text-[#09090b] shadow-sm backdrop-blur-sm"
                    >
                      <span className="h-2 w-2 rounded-full bg-[#ff9d31] animate-pulse" aria-hidden="true" />
                      {pageData?.badge ? pageData.badge.toUpperCase() : "45 REACT DEVS ON BENCH ”¢ SHORTLIST IN 5 BUSINESS DAYS"}
                    </motion.span>

                    {/* Headline */}
                    <motion.h1
                      {...heroIn(0.58)}
                      className="mt-5 font-urbanist font-bold uppercase tracking-wide text-white text-2xl sm:text-3xl lg:text-[48px] leading-tight lg:leading-[50px] whitespace-normal"
                    >
                      {pageData?.title ? (
                        pageData.title.includes(" ") ? (
                          <>
                            {pageData.title.substring(0, pageData.title.lastIndexOf(" "))}{" "}
                            <span className="brand-gradient-text font-urbanist">
                              {pageData.title.substring(pageData.title.lastIndexOf(" ") + 1)}
                            </span>
                          </>
                        ) : (
                          pageData.title
                        )
                      ) : (
                        <>
                          Hire React.js{" "}
                          <span className="brand-gradient-text font-urbanist">
                            Developers.
                          </span>
                        </>
                      )}
                    </motion.h1>

                    {/* Subtitle */}
                    <motion.p
                      {...heroIn(0.71)}
                      className="mt-5 max-w-xl text-sm sm:text-base lg:text-lg leading-relaxed text-zinc-200 font-normal font-montserrat"
                    >
                      {pageData?.subtitle || "Vetted React engineers available on monthly contracts, working in your time zone"}
                    </motion.p>

                    {/* CTAs */}
                    <motion.div
                      {...heroIn(0.84)}
                      className="mt-8 sm:mt-10 flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto"
                    >
                      <a
                        href="#booking-section"
                        className="btn-skew-fill btn-skew-fill-dark group !py-3 !px-7 text-xs sm:text-sm font-semibold cursor-pointer shadow-lg w-full sm:w-auto no-underline"
                      >
                        <span>Get matched with a developer</span>
                        <ArrowRight className="btn-arrow h-4 w-4" />
                      </a>

                      <a
                        href="#hiring-workflow"
                        className="btn-skew-fill btn-skew-fill-white group !py-3 !px-7 text-xs sm:text-sm font-semibold cursor-pointer shadow-lg w-full sm:w-auto no-underline"
                      >
                        <span>See how vetting works</span>
                        <ArrowUpRight className="btn-arrow h-4 w-4" />
                      </a>
                    </motion.div>

                  </div>
                </div>
              </div>

              {/* Bottom-right white cut-out S-shaped ramp SVG */}
              <div
                className="pointer-events-none absolute bottom-[-2px] right-[-2px] z-20 hidden sm:flex w-[38%] max-w-[520px] h-[56px] lg:h-[72px] xl:h-[84px]"
                aria-hidden="true"
              >
                <svg
                  viewBox="0 0 140 100"
                  preserveAspectRatio="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-full w-[78px] lg:w-[100px] xl:w-[118px] shrink-0 -mr-px text-white"
                >
                  <path d="M 0 100 C 70 100, 70 0, 140 0 L 140 100 Z" fill="currentColor" />
                </svg>
                <div className="h-full flex-1 bg-white" />
              </div>
            </div>
          </div>
        </div>

        {/* ── ALL SUBSEQUENT SECTIONS WRAPPED IN RELATIVE Z-20 BG-WHITE SO THEY OVERLAP AND COVER THE FIXED HERO CARD ON SCROLL ── */}
        <div className="relative z-20">
          {/* Top Asymmetric S-Curve Cutout Bar (Matching Hero bottom-right cutout transition) */}
          <div className="w-full relative z-30 pointer-events-none -mb-px flex items-stretch justify-end h-[56px] lg:h-[72px] xl:h-[84px]">
            <div className="w-[38.5%] max-w-[525px] h-full flex items-stretch">
              <svg
                viewBox="0 0 140 100"
                preserveAspectRatio="none"
                xmlns="http://www.w3.org/2000/svg"
                className="h-full w-[84px] lg:w-[108px] xl:w-[126px] shrink-0 -mr-px text-white fill-white block border-none outline-none"
                shapeRendering="geometricPrecision"
              >
                <path
                  d="M 0 100 C 70 100, 70 0, 140 0 L 140 100 Z"
                  fill="currentColor"
                  stroke="none"
                />
              </svg>

              <div className="h-full flex-1 bg-white" />
            </div>
          </div>

          <div className="bg-white">
            {/* ═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═� */}
            {/* ── PUBLISHED RATES TABLE SECTION ── */}
            {/* ═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═� */}
            <section
              id="published-rates"
              className="relative w-full bg-white px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24 xl:px-6"
            >
          <div className="relative mx-auto max-w-8xl">
            
            {/* Header SEPARATE and OUTSIDE above table container */}
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8 px-2 sm:px-4">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <span className="w-2 h-2 rounded-full bg-[#ff9d31] inline-block animate-pulse" aria-hidden="true" />
                  <p className="font-montserrat text-[#ff9d31] text-[14px] leading-[20px] font-semibold uppercase tracking-[0.15em]">
                    AVAILABILITY &amp; RATES
                  </p>
                </div>
                <h2 className="font-urbanist font-bold uppercase text-2xl sm:text-3xl lg:text-[38px] leading-[1.15] tracking-normal text-zinc-950">
                  Published rates.{" "}
                  <span className="brand-gradient-text">
                    In writing.
                  </span>
                </h2>
              </div>
              <p className="ty-body max-w-sm text-xs sm:text-sm text-zinc-600 font-normal leading-relaxed">
                Only 1 in 20 dev shops publishes rates. Here's what everyone else keeps behind a sales call.
              </p>
            </div>

            {/* Styled Card Container with White/Cream Background (No Border & No Shadow) */}
            <div className="relative group">
              <div className="relative isolate w-full overflow-hidden rounded-3xl p-6 sm:p-10 lg:p-12 text-zinc-900 bg-[#fcfaf5] border-0 shadow-none transition-all duration-500">

                {/* Card Top Bar */}
                <div className="flex items-center justify-end gap-4 mb-8">
                  <div className="text-[11px] font-mono font-bold tracking-widest text-[#d97706] uppercase hidden sm:block">
                    — BUILD WHAT'S NEXT
                  </div>
                </div>

                {/* Table */}
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-separate border-spacing-y-3 min-w-[700px]">
                    <thead>
                      <tr className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#d97706]">
                        <th className="py-3 px-5">TIER</th>
                        <th className="py-3 px-5">EXPERIENCE</th>
                        <th className="py-3 px-5">HOURLY (USD)</th>
                        <th className="py-3 px-5">MONTHLY (FULL-TIME)</th>
                        <th className="py-3 px-5">AVAILABILITY</th>
                        <th className="py-3 px-5">MIN. ENGAGEMENT</th>
                      </tr>
                    </thead>
                    <tbody className="text-sm sm:text-base">
                      {/* Row 1: Junior */}
                      <tr className="bg-white border-0 transition-all duration-200 hover:bg-amber-50/50 rounded-2xl">
                        <td className="py-4 px-5 font-bold text-zinc-900 text-lg font-urbanist rounded-l-2xl">Junior</td>
                        <td className="py-4 px-5 font-medium text-zinc-600">1-3 years</td>
                        <td className="py-4 px-5 font-extrabold brand-gradient-text text-lg">$18–$28</td>
                        <td className="py-4 px-5 font-bold text-zinc-900">$2,200<span className="text-xs text-zinc-500 font-normal">/mo</span></td>
                        <td className="py-4 px-5 font-semibold text-emerald-600 text-xs sm:text-sm">
                          <span className="inline-flex items-center gap-1.5">
                            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                            12 available now
                          </span>
                        </td>
                        <td className="py-4 px-5 font-medium text-zinc-700 rounded-r-2xl">3 months</td>
                      </tr>

                      {/* Row 2: Mid-level */}
                      <tr className="bg-white border-0 transition-all duration-200 hover:bg-amber-50/50 rounded-2xl">
                        <td className="py-4 px-5 font-bold text-zinc-900 text-lg font-urbanist rounded-l-2xl">Mid-level</td>
                        <td className="py-4 px-5 font-medium text-zinc-600">3-6 years</td>
                        <td className="py-4 px-5 font-extrabold brand-gradient-text text-lg">$32–$48</td>
                        <td className="py-4 px-5 font-bold text-zinc-900">$3,800<span className="text-xs text-zinc-500 font-normal">/mo</span></td>
                        <td className="py-4 px-5 font-semibold text-emerald-600 text-xs sm:text-sm">
                          <span className="inline-flex items-center gap-1.5">
                            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                            18 available now
                          </span>
                        </td>
                        <td className="py-4 px-5 font-medium text-zinc-700 rounded-r-2xl">3 months</td>
                      </tr>

                      {/* Row 3: Senior (Featured Block) */}
                      <tr className="bg-gradient-to-r from-amber-500/20 via-orange-500/15 to-amber-200/30 backdrop-blur-md border-0 rounded-2xl transition-all duration-300 shadow-none">
                        <td className="py-4 px-5 rounded-l-2xl">
                          <div className="font-bold text-zinc-950 text-lg font-urbanist">Senior</div>
                          <span className="inline-block mt-1 px-2.5 py-0.5 rounded brand-gradient text-white text-[9.5px] font-extrabold uppercase tracking-wider shadow-xs">
                            MOST REQUESTED
                          </span>
                        </td>
                        <td className="py-4 px-5 font-medium text-zinc-800">6-10 years</td>
                        <td className="py-4 px-5 font-extrabold brand-gradient-text text-xl">$55–$75</td>
                        <td className="py-4 px-5 font-bold text-zinc-950 text-lg">$5,500<span className="text-xs text-zinc-600 font-normal">/mo</span></td>
                        <td className="py-4 px-5 font-semibold text-emerald-700 text-xs sm:text-sm">
                          <span className="inline-flex items-center gap-1.5">
                            <span className="w-2 h-2 rounded-full bg-emerald-600 animate-pulse" />
                            9 available now
                          </span>
                        </td>
                        <td className="py-4 px-5 font-medium text-zinc-800 rounded-r-2xl">3 months</td>
                      </tr>

                      {/* Row 4: Lead / Architect */}
                      <tr className="bg-white border-0 transition-all duration-200 hover:bg-amber-50/50 rounded-2xl">
                        <td className="py-4 px-5 font-bold text-zinc-900 text-lg font-urbanist rounded-l-2xl">Lead / Architect</td>
                        <td className="py-4 px-5 font-medium text-zinc-600">10+ years</td>
                        <td className="py-4 px-5 font-extrabold brand-gradient-text text-lg">$78–$95</td>
                        <td className="py-4 px-5 font-bold text-zinc-900">$7,200<span className="text-xs text-zinc-500 font-normal">/mo</span></td>
                        <td className="py-4 px-5 font-semibold text-emerald-600 text-xs sm:text-sm">
                          <span className="inline-flex items-center gap-1.5">
                            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                            4 available now
                          </span>
                        </td>
                        <td className="py-4 px-5 font-medium text-zinc-700 rounded-r-2xl">3 months</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                {/* Disclaimer footer note */}
                <div className="mt-8 text-[11px] sm:text-xs text-zinc-500 leading-relaxed max-w-3xl">
                  Rates in USD, exclusive of taxes. GBP/EUR/AUD/CAD/AED contracting available at published FX rates. All engineers full-time employees of Probey Services — no marketplace, no 1099s, no chain-of-vendors.
                </div>

              </div>
            </div>

          </div>
        </section>

        {/* ═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═� */}
        {/* ── SKILLS & EXPERTISE SECTION (Interactive Horizontal Card Scroll) ── */}
        {/* ═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═� */}
        <section
          id="skills-expertise"
          className="relative w-full bg-[#f8f5ee] py-16 sm:py-20 lg:py-24 overflow-hidden"
        >
          <div className="relative mx-auto max-w-8xl px-4 sm:px-6 lg:px-8 xl:px-6 mb-10 sm:mb-14">
            
            {/* Header with Heading on left and Paragraph on right */}
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
              <div className="max-w-2xl">
                <div className="flex items-center gap-2 mb-2">
                  <span className="w-2 h-2 rounded-full bg-[#ff9d31] inline-block animate-pulse" aria-hidden="true" />
                  <p className="font-montserrat text-[#ff9d31] text-[14px] leading-[20px] font-semibold uppercase tracking-[0.15em]">
                    SKILLS &amp; EXPERTISE
                  </p>
                </div>
                <h2 className="font-urbanist font-bold uppercase text-2xl sm:text-3xl lg:text-[38px] leading-[1.15] tracking-normal text-zinc-950">
                  What our React developers bring{" "}
                  <span className="brand-gradient-text">
                    to your team.
                  </span>
                </h2>
              </div>

              <p className="ty-body max-w-sm text-xs sm:text-sm text-zinc-600 font-normal leading-relaxed">
                Our React engineers possess deep domain expertise across modern frontend ecosystems, state management, testing harnesses, and cloud deployments.
              </p>
            </div>
          </div>

          {/* Horizontal Cards Scroll Track Container */}
          <div className="relative w-full">
            {/* Scrollable Track */}
            <div
              ref={skillsScrollRef}
              onMouseEnter={() => setIsSkillsPaused(true)}
              onMouseLeave={handleSkillsMouseLeave}
              onMouseDown={handleSkillsMouseDown}
              onMouseUp={handleSkillsMouseUp}
              onMouseMove={handleSkillsMouseMove}
              className="flex gap-5 sm:gap-6 overflow-x-auto no-scrollbar scrollbar-none py-4 px-4 sm:px-8 cursor-grab active:cursor-grabbing select-none"
              style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            >
              {displaySkillsCards.map((card, idx) => {
                const IconComponent = card.icon || Layers;

                return (
                  <div
                    key={`${card.id}-${idx}`}
                    className="group relative flex-shrink-0 w-[88vw] sm:w-[520px] lg:w-[660px] h-[330px] sm:h-[360px] rounded-[32px] overflow-hidden flex flex-row transition-all duration-500 transform hover:-translate-y-2 bg-[#eee7da] text-zinc-900 border-0 shadow-none cursor-pointer"
                  >
                    {/* Layer 1 (z-0): Full Background Image */}
                    <div className="absolute inset-0 w-full h-full z-0 overflow-hidden">
                      <img
                        src={card.image}
                        alt={card.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                      />

                      {/* Lightened dark overlay smoothly fades in on hover for optimal image clarity & contrast */}
                      <div className="absolute inset-0 bg-gradient-to-r from-black/55 via-black/35 to-black/15 opacity-0 group-hover:opacity-100 transition-opacity duration-700 ease-in-out pointer-events-none z-1" />
                    </div>

                    {/* Layer 2 (z-10): Cream S-Curve Mask Panel (Sweeps smoothly to the left in S-curve shape on hover!) */}
                    <div className="absolute inset-0 w-full h-full z-10 pointer-events-none transform group-hover:-translate-x-[105%] transition-transform duration-700 ease-in-out">
                      <svg
                        viewBox="0 0 100 100"
                        preserveAspectRatio="none"
                        className="w-full h-full text-[#eee7da] fill-current"
                      >
                        <path d="M 0 0 L 60 0 C 80 25, 40 75, 70 100 L 0 100 Z" />
                      </svg>
                    </div>

                    {/* Layer 3 (z-20): Left Data Content (Text stays on top and smoothly turns white on hover) */}
                    <div className="relative z-20 w-[58%] sm:w-[60%] group-hover:w-full p-6 sm:p-7 flex flex-col justify-between h-full bg-transparent transition-all duration-700 ease-in-out">
                      {/* Top Header: Badge & Category Icon */}
                      <div className="flex items-center justify-between">
                        <span
                          className="inline-flex items-center px-3.5 py-1.5 rounded-full text-[11px] sm:text-xs font-mono font-semibold tracking-wider bg-[#f5efe6] text-[#8c5a12] group-hover:bg-white/20 group-hover:text-amber-300 group-hover:backdrop-blur-md transition-all duration-500"
                        >
                          {card.category}
                        </span>

                        <div
                          className="p-2.5 rounded-2xl bg-[#f5efe6] text-amber-800 group-hover:bg-white/20 group-hover:text-amber-300 group-hover:backdrop-blur-md transition-all duration-500"
                        >
                          <IconComponent className="w-4 h-4 sm:w-5 sm:h-5" />
                        </div>
                      </div>

                      {/* Middle Content: Title & Description */}
                      <div className="my-2 max-w-xl">
                        <h3 className="font-urbanist font-bold text-zinc-950 group-hover:text-white text-xl sm:text-2xl lg:text-[26px] tracking-tight mb-2 leading-tight transition-colors duration-500">
                          {card.title}
                        </h3>
                        <p className="text-[#5c5446] group-hover:text-zinc-200 text-xs sm:text-sm leading-relaxed font-normal transition-colors duration-500">
                          {card.description}
                        </p>
                      </div>

                      {/* Bottom Tech Pills */}
                      <div className="pt-3">
                        <div className="flex flex-wrap gap-1.5">
                          {card.techs.map((tech, tIdx) => (
                            <span
                              key={tIdx}
                              className="text-[11px] font-medium px-3 py-1.5 rounded-xl bg-[#f4efe6] text-[#2c2419] group-hover:bg-white/20 group-hover:text-white group-hover:backdrop-blur-md transition-all duration-500"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Navigation Arrow Controls Below Cards (Right Aligned) */}
            <div className="mx-auto max-w-8xl px-4 sm:px-6 lg:px-8 xl:px-6 flex items-center justify-end gap-3 mt-6 sm:mt-8">
              <button
                onClick={handleSkillsScrollLeft}
                className="flex items-center justify-center w-12 h-12 rounded-full bg-white hover:bg-[#f5efe6] text-zinc-800 border border-[#e4dbca] transition-all duration-200 active:scale-95 cursor-pointer shadow-sm"
                aria-label="Previous card"
              >
                <ChevronLeft className="w-5 h-5 text-zinc-700" />
              </button>

              <button
                onClick={handleSkillsScrollRight}
                className="flex items-center justify-center w-12 h-12 rounded-full bg-white hover:bg-[#f5efe6] text-zinc-800 border border-[#e4dbca] transition-all duration-200 active:scale-95 cursor-pointer shadow-sm"
                aria-label="Next card"
              >
                <ChevronRight className="w-5 h-5 text-zinc-700" />
              </button>
            </div>
          </div>
        </section>

        {/* ═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═� */}
        {/* ── 5-GATE VETTING PROCESS SECTION (Exact About Page Timeline Pattern) ── */}
        {/* ═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═� */}
        <section
          id="vetting-process"
          className="relative w-full overflow-x-clip bg-white py-16 sm:py-20 lg:py-24 text-zinc-950"
        >
          <div className="mx-auto max-w-8xl px-4 sm:px-8 lg:px-14">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 xl:gap-20">
              
              {/* ── Left: Pinned Sticky Heading + Gate Navigation ── */}
              <div className="lg:col-span-5">
                <div className="lg:sticky lg:top-28 xl:top-32">
                  <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{ duration: 0.7, ease: EASE }}
                  >
                    <div className="flex items-center gap-2 mb-2">
                      <span className="h-2 w-2 rounded-full bg-[#ff9d31] animate-pulse" aria-hidden="true" />
                      <p className="font-montserrat text-[#ff9d31] text-[14px] leading-[20px] font-semibold uppercase tracking-[0.15em]">
                        VETTING PROCESS
                      </p>
                    </div>

                    <h2 className="font-urbanist font-bold uppercase text-2xl sm:text-3xl lg:text-[38px] leading-[1.15] tracking-normal text-zinc-950">
                      Every React developer passes{" "}
                      <span className="brand-gradient-text">
                        five gates.
                      </span>{" "}
                      Only 8% make it through.
                    </h2>
                  </motion.div>

                  {/* Gate Index: tracks the gate in view; click to jump */}
                  <nav aria-label="Vetting gates timeline" className="mt-6 sm:mt-8 hidden lg:block">
                    <ol className="flex flex-col gap-0.5">
                      {activeVettingGates.map((gate, i) => {
                        const isActive = i === activeVettingGate;
                        return (
                          <li key={gate.number}>
                            <button
                              type="button"
                              onClick={() => jumpToGate(`gate-${gate.number}`)}
                              aria-current={isActive ? "step" : undefined}
                              className="group flex w-full items-center gap-3.5 py-1.5 text-left cursor-pointer"
                            >
                              <span
                                className={`h-px transition-all duration-500 ${
                                  isActive
                                    ? "w-8 bg-[#ff9d31]"
                                    : "w-4 bg-black/20 group-hover:w-6 group-hover:bg-black/40"
                                }`}
                              />
                              <span
                                className={`font-urbanist font-bold tabular-nums transition-all duration-500 ${
                                  isActive
                                    ? "text-xl bg-gradient-to-r from-[#ff9d31] via-[#f7754d] to-[#e869f2] bg-clip-text text-transparent scale-105"
                                    : "text-sm text-zinc-400 group-hover:text-zinc-700"
                                }`}
                              >
                                {gate.number}
                              </span>
                              <span
                                className={`text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.14em] transition-colors duration-500 ${
                                  isActive ? "text-zinc-950 font-bold" : "text-zinc-400"
                                }`}
                              >
                                {gate.label}
                              </span>
                            </button>
                          </li>
                        );
                      })}
                    </ol>
                  </nav>
                </div>
              </div>

            {/* ── Right: Timeline Rail & 5 Vetting Gate Milestones ── */}
              <div className="lg:col-span-7">
                <ol ref={vettingRailRef} className="relative ml-2 sm:ml-3">
                  {/* Timeline Rail */}
                  <div
                    className="absolute left-0 top-3 bottom-3 w-px -translate-x-1/2 bg-black/10"
                    aria-hidden="true"
                  />
                  <motion.div
                    style={{ scaleY: vettingFill }}
                    className="absolute left-0 top-3 bottom-3 w-[2px] -translate-x-1/2 origin-top bg-gradient-to-b from-[#ff9d31] via-[#f7754d] to-[#e869f2]"
                    aria-hidden="true"
                  />

                  {activeVettingGates.map((gate, i) => (
                    <motion.li
                      key={gate.number}
                      id={`gate-${gate.number}`}
                      initial={{ opacity: 0, y: 32 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.35 }}
                      transition={{ duration: 0.7, ease: EASE }}
                      className="group relative pl-8 sm:pl-12 pb-16 sm:pb-24 last:pb-48 sm:last:pb-64 lg:last:pb-80"
                    >
                      {/* Rail Dot */}
                      <span
                        className="absolute left-0 top-3 flex h-6 w-6 -translate-x-1/2 items-center justify-center rounded-full bg-white"
                        aria-hidden="true"
                      >
                        <motion.span
                          initial={{ scale: 0 }}
                          whileInView={{ scale: 1 }}
                          viewport={{ once: true, amount: 1 }}
                          transition={{ duration: 0.5, ease: EASE }}
                          className={`h-3 w-3 rounded-full transition-shadow duration-500 ${
                            i <= activeVettingGate
                              ? "bg-[#ff9d31] shadow-[0_0_0_5px_rgba(244,120,75,0.15)]"
                              : "bg-zinc-300"
                          }`}
                        />
                      </span>

                      {/* Number (Outlined text stroke from About page) + Kicker */}
                      <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                        <span className="font-urbanist font-bold tabular-nums text-4xl sm:text-5xl lg:text-[56px] leading-none text-transparent [-webkit-text-stroke:1.5px_#ff9d31] transition-colors duration-300 group-hover:text-[#ff9d31]">
                          {gate.number}
                        </span>
                        <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.16em] text-[#ff9d31] bg-amber-500/10 px-2.5 py-0.5 rounded-full">
                          {gate.passRate}
                        </span>
                      </div>

                      {/* Title & Description */}
                      <h3 className="mt-4 max-w-xl font-urbanist font-bold text-xl sm:text-2xl lg:text-[26px] leading-snug text-zinc-950">
                        {gate.title}
                      </h3>

                      <p className="mt-3 max-w-xl text-sm sm:text-base text-zinc-600 leading-relaxed font-normal">
                        {gate.description}
                      </p>
                    </motion.li>
                  ))}
                </ol>
              </div>

            </div>
          </div>
        </section>

        {/* ═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═� */}
        {/* ── TIMELINE SECTION (FROM FIRST CALL TO FIRST COMMIT) ── */}
        {/* ═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═� */}
        <section
          id="hiring-timeline"
          className="relative w-full bg-[#f8f5ee] px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24 xl:px-6 border-t border-[#ede7d9]"
        >
          <div className="relative mx-auto max-w-8xl">
            
            {/* Heading on Top */}
            <div className="mb-10 sm:mb-14">
              <div className="flex items-center gap-2 mb-2">
                <span className="w-2 h-2 rounded-full bg-[#ff9d31] inline-block animate-pulse" aria-hidden="true" />
                <p className="font-montserrat text-[#ff9d31] text-[14px] leading-[20px] font-semibold uppercase tracking-[0.15em]">
                  TIMELINE
                </p>
              </div>
              <h2 className="font-urbanist font-bold uppercase text-2xl sm:text-3xl lg:text-[38px] leading-[1.15] tracking-normal text-zinc-950">
                From first call to{" "}
                <span className="brand-gradient-text">
                  first commit.
                </span>
              </h2>
            </div>

            {/* All 4 Step Cards Displayed HORIZONTALLY Side-by-Side in a Row (Ultra Smooth Bottom-Right White Liquid Hover) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6 w-full items-stretch">
              
              {/* Step 1: DAY 1 */}
              <div className="group relative flex flex-col justify-between overflow-hidden rounded-3xl bg-[#eee7da]/90 p-7 sm:p-8 lg:p-9 pt-14 sm:pt-16 lg:pt-16 min-h-[320px] sm:min-h-[360px] lg:min-h-[400px] transition-all duration-500 hover:-translate-y-1.5 cursor-pointer">
                {/* Image Reveal Layer Expanding from Bottom-Right on Hover */}
                <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden opacity-0 group-hover:opacity-100 [clip-path:circle(0%_at_100%_100%)] group-hover:[clip-path:circle(150%_at_100%_100%)] transition-all duration-[1000ms] ease-in-out">
                  <img
                    src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=1000&q=80"
                    alt="30-min requirements call"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000 ease-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/55 to-black/35" />
                </div>

                {/* Top-Left Curve Cut Corner Badge */}
                <div className="absolute top-0 left-0 z-10 bg-[#f8f5ee] text-[#d97706] px-5 py-2.5 rounded-tl-3xl rounded-br-2xl border-r border-b border-[#ede7d9]/60">
                  <span className="text-xs sm:text-sm font-mono font-extrabold tracking-widest uppercase block">
                    DAY 1
                  </span>
                </div>

                <div className="relative z-10 my-auto py-2">
                  <h3 className="text-lg sm:text-xl font-urbanist font-bold text-zinc-950 group-hover:text-white transition-colors duration-[1000ms] leading-tight mb-2">
                    30-min requirements call
                  </h3>
                  <p className="text-zinc-600 group-hover:text-zinc-200 transition-colors duration-[1000ms] text-xs sm:text-sm leading-relaxed font-normal">
                    Stack, seniority, timezone, budget, start date, exclusion criteria.
                  </p>
                </div>
              </div>

              {/* Step 2: DAY 2-5 */}
              <div className="group relative flex flex-col justify-between overflow-hidden rounded-3xl bg-[#eee7da]/90 p-7 sm:p-8 lg:p-9 pt-14 sm:pt-16 lg:pt-16 min-h-[320px] sm:min-h-[360px] lg:min-h-[400px] transition-all duration-500 hover:-translate-y-1.5 cursor-pointer">
                {/* Image Reveal Layer Expanding from Bottom-Right on Hover */}
                <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden opacity-0 group-hover:opacity-100 [clip-path:circle(0%_at_100%_100%)] group-hover:[clip-path:circle(150%_at_100%_100%)] transition-all duration-[1000ms] ease-in-out">
                  <img
                    src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1000&q=80"
                    alt="Shortlist delivered"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000 ease-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/55 to-black/35" />
                </div>

                {/* Top-Left Curve Cut Corner Badge */}
                <div className="absolute top-0 left-0 z-10 bg-[#f8f5ee] text-[#d97706] px-5 py-2.5 rounded-tl-3xl rounded-br-2xl border-r border-b border-[#ede7d9]/60">
                  <span className="text-xs sm:text-sm font-mono font-extrabold tracking-widest uppercase block">
                    DAY 2-5
                  </span>
                </div>

                <div className="relative z-10 my-auto py-2">
                  <h3 className="text-lg sm:text-xl font-urbanist font-bold text-zinc-950 group-hover:text-white transition-colors duration-[1000ms] leading-tight mb-2">
                    Shortlist delivered
                  </h3>
                  <p className="text-zinc-600 group-hover:text-zinc-200 transition-colors duration-[1000ms] text-xs sm:text-sm leading-relaxed font-normal">
                    3-5 candidates with CVs, video intros, code samples, published rates.
                  </p>
                </div>
              </div>

              {/* Step 3: DAY 6-8 */}
              <div className="group relative flex flex-col justify-between overflow-hidden rounded-3xl bg-[#eee7da]/90 p-7 sm:p-8 lg:p-9 pt-14 sm:pt-16 lg:pt-16 min-h-[320px] sm:min-h-[360px] lg:min-h-[400px] transition-all duration-500 hover:-translate-y-1.5 cursor-pointer">
                {/* Image Reveal Layer Expanding from Bottom-Right on Hover */}
                <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden opacity-0 group-hover:opacity-100 [clip-path:circle(0%_at_100%_100%)] group-hover:[clip-path:circle(150%_at_100%_100%)] transition-all duration-[1000ms] ease-in-out">
                  <img
                    src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1000&q=80"
                    alt="Your interviews"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000 ease-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/55 to-black/35" />
                </div>

                {/* Top-Left Curve Cut Corner Badge */}
                <div className="absolute top-0 left-0 z-10 bg-[#f8f5ee] text-[#d97706] px-5 py-2.5 rounded-tl-3xl rounded-br-2xl border-r border-b border-[#ede7d9]/60">
                  <span className="text-xs sm:text-sm font-mono font-extrabold tracking-widest uppercase block">
                    DAY 6-8
                  </span>
                </div>

                <div className="relative z-10 my-auto py-2">
                  <h3 className="text-lg sm:text-xl font-urbanist font-bold text-zinc-950 group-hover:text-white transition-colors duration-[1000ms] leading-tight mb-2">
                    Your interviews
                  </h3>
                  <p className="text-zinc-600 group-hover:text-zinc-200 transition-colors duration-[1000ms] text-xs sm:text-sm leading-relaxed font-normal">
                    You interview your shortlist directly. We coordinate scheduling. Optional paid trial week starts here.
                  </p>
                </div>
              </div>

              {/* Step 4: DAY 9-10 (Dark Highlighted Card) */}
              <div className="group relative flex flex-col justify-between overflow-hidden rounded-3xl bg-[#09090b] text-white p-7 sm:p-8 lg:p-9 pt-14 sm:pt-16 lg:pt-16 min-h-[320px] sm:min-h-[360px] lg:min-h-[400px] transition-all duration-500 hover:-translate-y-1.5 cursor-pointer">
                {/* Image Reveal Layer Expanding from Bottom-Right on Hover */}
                <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden opacity-0 group-hover:opacity-100 [clip-path:circle(0%_at_100%_100%)] group-hover:[clip-path:circle(150%_at_100%_100%)] transition-all duration-[1000ms] ease-in-out">
                  <img
                    src="https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1000&q=80"
                    alt="Onboarding + first commit"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000 ease-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/55 to-black/35" />
                </div>

                {/* Top-Left Curve Cut Corner Badge */}
                <div className="absolute top-0 left-0 z-10 bg-[#f8f5ee] text-[#d97706] px-5 py-2.5 rounded-tl-3xl rounded-br-2xl border-none">
                  <span className="text-xs sm:text-sm font-mono font-extrabold tracking-widest uppercase block">
                    DAY 9-10
                  </span>
                </div>

                <div className="relative z-10 my-auto py-2">
                  <h3 className="text-lg sm:text-xl font-urbanist font-bold text-white leading-tight mb-2">
                    Onboarding + first commit
                  </h3>
                  <p className="text-zinc-300 group-hover:text-zinc-200 transition-colors duration-[1000ms] text-xs sm:text-sm leading-relaxed font-normal">
                    Contract signed. Access provisioned. Standup #1 attended. First PR opened.
                  </p>
                </div>
              </div>

            </div>

          </div>
        </section>

        {/* ═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═� */}
        {/* ── DIVISION OF RESPONSIBILITY SECTION ── */}
        {/* ═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═� */}
        <section
          id="division-of-responsibility"
          className="relative w-full bg-white px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24 border-t border-zinc-100 overflow-hidden"
        >
          <div className="relative mx-auto max-w-7xl">
            
            {/* Left-Aligned Header */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="mb-8 sm:mb-10 lg:mb-12 max-w-3xl"
            >
              <div className="flex items-center gap-2 mb-2">
                <span className="w-2 h-2 rounded-full bg-[#ff9d31] inline-block animate-pulse" aria-hidden="true" />
                <p className="font-montserrat text-[#ff9d31] text-[14px] leading-[20px] font-semibold uppercase tracking-[0.15em]">
                  DIVISION OF RESPONSIBILITY
                </p>
              </div>
              <h2 className="font-urbanist font-bold uppercase text-2xl sm:text-3xl lg:text-[38px] leading-[44px] tracking-normal text-zinc-950">
                You manage the work.{" "}
                <span className="brand-gradient-text">
                  We handle everything else.
                </span>
              </h2>
            </motion.div>

            {/* Two Side-by-Side Horizontal Cards (Compact Heading Block Normally, Smooth Height Expansion on Hover) */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6 items-start">
              
              {/* Card 1: YOU DO */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="group relative flex flex-col overflow-hidden rounded-3xl bg-black text-white p-6 sm:p-8 min-h-[240px] sm:min-h-[270px] lg:min-h-[300px] transition-all duration-700 ease-in-out hover:-translate-y-1.5 cursor-pointer shadow-none border-0"
              >
                {/* Background Image Layer (Vivid & Brighter Image) */}
                <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
                  <img
                    src="/images/you_do_relatable.webp"
                    alt="YOU DO - Client Directed"
                    className="w-full h-full object-cover opacity-95 group-hover:opacity-100 filter brightness-105 contrast-105 group-hover:scale-105 transition-all duration-700 ease-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/35 to-black/20 transition-opacity duration-700" />
                </div>

                {/* Uiverse -45deg Skewed Sweep Hover Background Layer (Light Dark Overlay for clear image visibility) */}
                <div className="pointer-events-none absolute -inset-[40%] -skew-x-[45deg] scale-x-0 group-hover:scale-x-100 transition-transform duration-700 ease-out origin-center z-0 bg-black/40" />

                {/* Card Main Heading (Centered in Normal State) */}
                <div className="relative z-10 flex flex-col items-center justify-center my-auto py-10 sm:py-14 lg:py-16 group-hover:py-2 transition-all duration-700 ease-in-out">
                  <h3 className="font-urbanist font-extrabold text-3xl sm:text-4xl lg:text-5xl text-white uppercase tracking-wider transition-colors duration-700 drop-shadow-md">
                    YOU DO
                  </h3>
                  <span className="text-[11px] font-mono text-zinc-300 mt-2 group-hover:opacity-0 transition-all duration-500">
                    Hover to view responsibilities →
                  </span>
                </div>

                {/* Expandable Body Container (Expands Smoothly from 0 to Auto Height on Hover) */}
                <div className="grid grid-rows-[0fr] group-hover:grid-rows-[1fr] transition-[grid-template-rows] duration-700 ease-in-out relative z-10 w-full">
                  <div className="overflow-hidden">
                    <div className="pt-5 border-t border-white/20 transition-colors duration-700 space-y-3.5 my-2 opacity-0 group-hover:opacity-100 transition-opacity duration-700 delay-100">
                      {activeYouDo.map((item, idx) => {
                        const Icon = typeof item.icon === 'function' || typeof item.icon === 'object' ? item.icon : Layers;
                        return (
                        <div key={idx} className="flex items-center gap-3">
                          <div className="w-6 h-6 rounded-md bg-[#ffb800]/20 text-[#ffb800] transition-colors duration-700 flex items-center justify-center shrink-0 backdrop-blur-xs">
                            <Icon className="w-3.5 h-3.5" />
                          </div>
                          <h4 className="font-bold text-white transition-colors duration-700 text-xs sm:text-sm leading-snug">
                            {item.title}
                          </h4>
                        </div>
                      )})}

                      {/* Card Footer Guarantee */}
                      <div className="mt-5 pt-3.5 border-t border-white/20 transition-colors duration-700 flex items-center gap-2 text-[11px] sm:text-xs font-semibold text-zinc-200">
                        <Lock className="w-3.5 h-3.5 text-[#ffb800] shrink-0" />
                        <span className="truncate">100% IP ownership & direct team authority.</span>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>


              {/* Card 2: WE DO */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="group relative flex flex-col overflow-hidden rounded-3xl bg-black text-white p-6 sm:p-8 min-h-[240px] sm:min-h-[270px] lg:min-h-[300px] transition-all duration-700 ease-in-out hover:-translate-y-1.5 cursor-pointer shadow-none border-0"
              >
                {/* Background Image Layer (Vivid & Brighter Image) */}
                <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
                  <img
                    src="/images/we_do_relatable.webp"
                    alt="WE DO - 100% Managed"
                    className="w-full h-full object-cover opacity-95 group-hover:opacity-100 filter brightness-105 contrast-105 group-hover:scale-105 transition-all duration-700 ease-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/35 to-black/20 transition-opacity duration-700" />
                </div>

                {/* Uiverse -45deg Skewed Sweep Hover Background Layer (Light Dark Overlay for clear image visibility) */}
                <div className="pointer-events-none absolute -inset-[40%] -skew-x-[45deg] scale-x-0 group-hover:scale-x-100 transition-transform duration-700 ease-out origin-center z-0 bg-black/40" />

                {/* Card Main Heading (Centered in Normal State) */}
                <div className="relative z-10 flex flex-col items-center justify-center my-auto py-10 sm:py-14 lg:py-16 group-hover:py-2 transition-all duration-700 ease-in-out">
                  <h3 className="font-urbanist font-extrabold text-3xl sm:text-4xl lg:text-5xl text-white uppercase tracking-wider transition-colors duration-700 drop-shadow-md">
                    WE DO
                  </h3>
                  <span className="text-[11px] font-mono text-zinc-300 mt-2 group-hover:opacity-0 transition-all duration-500">
                    Hover to view responsibilities →
                  </span>
                </div>

                {/* Expandable Body Container (Expands Smoothly from 0 to Auto Height on Hover) */}
                <div className="grid grid-rows-[0fr] group-hover:grid-rows-[1fr] transition-[grid-template-rows] duration-700 ease-in-out relative z-10 w-full">
                  <div className="overflow-hidden">
                    <div className="pt-5 border-t border-white/20 transition-colors duration-700 space-y-3.5 my-2 opacity-0 group-hover:opacity-100 transition-opacity duration-700 delay-100">
                      {activeWeDo.map((item, idx) => {
                        const Icon = typeof item.icon === 'function' || typeof item.icon === 'object' ? item.icon : Layers;
                        return (
                        <div key={idx} className="flex items-center gap-3">
                          <div className="w-6 h-6 rounded-md bg-[#ffb800]/20 text-[#ffb800] transition-colors duration-700 flex items-center justify-center shrink-0 backdrop-blur-xs">
                            <Icon className="w-3.5 h-3.5" />
                          </div>
                          <h4 className="font-bold text-white transition-colors duration-700 text-xs sm:text-sm leading-snug">
                            {item.title}
                          </h4>
                        </div>
                      )})}

                      {/* Card Footer Guarantee */}
                      <div className="mt-5 pt-3.5 border-t border-white/20 transition-colors duration-700 flex items-center gap-2 text-[11px] sm:text-xs font-semibold text-zinc-200">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#ffb800] shrink-0" />
                        <span className="truncate">Zero overhead. Payroll, legal & hardware managed.</span>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>

            </div>

          </div>
        </section>

        {/* ═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═� */}
        {/* ── HIRING REACT DEVELOPERS FAQ SECTION (HOMEPAGE FAQ DESIGN) ── */}
        {/* ═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═� */}
        <section id="faq" className="relative overflow-hidden w-full bg-[#f8f5ee] pt-16 sm:pt-20 lg:pt-24 pb-20 sm:pb-28 md:pb-32 lg:pb-40">
          <div className="max-w-8xl mx-auto px-4 sm:px-8 lg:px-14 relative z-10">
            {/* ── Top Header Row ── */}
            <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4 lg:gap-10 pb-6 sm:pb-8 lg:pb-10 border-b border-black/10 mb-8 sm:mb-10 lg:mb-12">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <span className="w-2 h-2 rounded-full bg-[#ff9d31] inline-block animate-pulse" aria-hidden="true" />
                  <p className="font-montserrat text-[#ff9d31] text-[14px] leading-[20px] font-semibold uppercase tracking-[0.15em]">
                    FREQUENTLY ASKED
                  </p>
                </div>

                <h2 className="mt-2 uppercase pb-1 font-urbanist font-bold max-w-2xl text-2xl sm:text-3xl lg:text-[38px] leading-[1.15] tracking-normal text-[#09090b]">
                  Hiring React.js developers —{" "}
                  <span className="brand-gradient-text">FAQ.</span>
                </h2>
              </div>

              <div className="shrink-0 lg:pb-2">
                <a
                  href="#react-hero"
                  className="btn-skew-fill btn-skew-fill-dark group !py-2.5 !px-5 text-xs font-semibold cursor-pointer shadow-sm w-full sm:w-auto shrink-0 no-underline inline-flex items-center justify-center gap-2"
                >
                  <span>See all FAQs</span>
                  <ArrowUpRight className="btn-arrow w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            {/* ── FAQ Two-Column Accordion Layout ── */}
            <ReactDevFAQList />

            {/* ── Integrated Bottom CTA ── */}
            <div className="card-gradient mx-auto mt-10 sm:mt-14 md:mt-16 mb-3 sm:mb-4 md:mb-5 lg:mb-6 flex max-w-3xl flex-col sm:flex-row items-center justify-between gap-4 rounded-2xl border border-black/10 p-4 sm:p-6 md:px-8 md:py-5">
              <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.06em] text-center sm:text-left font-urbanist text-[#1c2a5e]">
                Still have questions? We're here to help.
              </p>
              <a
                href="#react-hero"
                className="btn-skew-fill btn-skew-fill-dark group !py-2.5 !px-5 text-xs font-semibold cursor-pointer shadow-sm w-full sm:w-auto shrink-0 no-underline inline-flex items-center justify-center gap-2"
              >
                <span>Get in touch</span>
                <ArrowUpRight className="btn-arrow w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </section>

        {/* ═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═� */}
        {/* ── BOTTOM CTA SECTION (MATCHING BLOG PAGE FLOATING CARD DESIGN) ── */}
        {/* ═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═�═� */}
        <section id="get-matched-cta" className="w-full bg-white pt-16 sm:pt-20 lg:pt-24 pb-20 sm:pb-28 relative z-30">
          <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 relative z-50">
            <div className="bg-[#000000] text-white rounded-[28px] sm:rounded-[36px] p-10 sm:p-16 lg:p-20 text-center relative overflow-hidden">
              <div className="max-w-4xl mx-auto relative z-10">
                <div className="flex items-center justify-center gap-2 mb-3">
                  <span className="w-2 h-2 rounded-full bg-[#ff9d31] inline-block animate-pulse" aria-hidden="true" />
                  <p className="font-montserrat text-[#ff9d31] text-[14px] leading-[20px] font-semibold uppercase tracking-[0.15em]">
                    COLLABORATE WITH PROBEY
                  </p>
                </div>
                <h2 className="text-2xl sm:text-4xl lg:text-[48px] font-urbanist font-bold uppercase tracking-normal text-white leading-tight mb-6 sm:mb-8">
                  Get matched with a React developer this week.
                </h2>
                <p className="text-xs sm:text-sm lg:text-base text-zinc-300 max-w-xl mx-auto mb-8 sm:mb-10 font-normal font-montserrat leading-relaxed">
                  Free consultation · Shortlist in 5 business days · No fee until you hire
                </p>
                <a
                  href="#react-hero"
                  className="btn-skew-fill btn-skew-fill-white group !py-3.5 !px-8 text-sm sm:text-base font-semibold cursor-pointer shadow-lg w-full sm:w-auto inline-flex items-center justify-center gap-2 no-underline"
                >
                  <span>Get my shortlist</span>
                  <ArrowRight className="btn-arrow h-4 w-4" />
                </a>
              </div>

              {/* ── Realistic Mountain Ranges Line Sketch (Exact Blog Page Background) ── */}
              <img
                src="/images/mountain_range_sketch.webp"
                alt=""
                className="absolute inset-0 w-full h-full object-cover object-bottom pointer-events-none z-0 opacity-30 mix-blend-screen"
                aria-hidden="true"
              />
            </div>
          </div>
        </section>

          </div>
        </div>
      </div>
    </MotionConfig>
  );
}







