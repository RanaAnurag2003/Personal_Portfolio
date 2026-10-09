import React, { useState, useEffect, useRef } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { motion, AnimatePresence, useScroll, useTransform, useSpring } from "framer-motion";
import { 
  ArrowLeft, 
  ArrowUpRight,
  ChevronRight,
  Terminal,
  Link as LinkIcon,
  Mail,
  Check,
  Clock,
  BookOpen,
  Share2,
  Sparkles,
  Copy,
  ListFilter
} from "lucide-react";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { BLOG_POSTS } from "../data/blogData";
import { api } from "../api/client";
import FaqSection from "../components/home/FaqSection";
import ContactSection from "../components/home/ContactSection";

gsap.registerPlugin(ScrollTrigger);

const FacebookIcon = (props) => (
  <svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor" {...props}>
    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
  </svg>
);

const XIcon = (props) => (
  <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor" {...props}>
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

const decodeHtml = (str) => {
  if (!str) return "";
  return String(str)
    .replace(/&#8217;/g, "'")
    .replace(/&#8216;/g, "'")
    .replace(/&#8220;/g, '"')
    .replace(/&#8221;/g, '"')
    .replace(/&#8211;/g, "–")
    .replace(/&#8212;/g, "—")
    .replace(/&amp;/g, "&")
    .replace(/&#038;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&nbsp;/g, " ");
};

function renderCleanSectionText(text) {
  if (!text) return "";
  const cleaned = decodeHtml(text)
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace(/<\/?div[^>]*>/gi, "")
    .replace(/<script[\s\S]*?<\/script>/gi, "")
    .replace(/<style[\s\S]*?<\/style>/gi, "")
    .replace(/<p[^>]*>/gi, "")
    .replace(/<\/p>/gi, "\n\n")
    .replace(/<[^>]+>/g, " ")
    .replace(/[ \t]+/g, " ")
    .replace(/\n\s*\n/g, "\n\n")
    .trim();
  return cleaned;
}

const LinkedinIcon = (props) => (
  <svg viewBox="0 0 24 24" width="25" height="25" fill="currentColor" {...props}>
    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9v8.37H9.25V10.9H6.46M7.86 6.72a1.47 1.47 0 1 0 0 2.94 1.47 1.47 0 0 0 0-2.94z" />
  </svg>
);

const DIVERSE_AUTHORS_LIST = [
  { name: "Priya Sharma", role: "AI & ML Architect", avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80" },
  { name: "Ananya Iyer", role: "Mobile Engineering Lead", avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=400&q=80" },
  { name: "Rohan Mehta", role: "Principal Cloud Architect", avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80" },
  { name: "Aarav Verma", role: "Senior Web & UI Specialist", avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80" },
  { name: "Shreshtha Gupta", role: "VP of Software Engineering", avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80" },
  { name: "Yogesh Kumar", role: "Digital Growth Specialist", avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=400&q=80" }
];

function getRichAuthor(post) {
  if (!post) return DIVERSE_AUTHORS_LIST[0];

  if (typeof post.author === 'object' && post.author !== null && post.author.name && post.author.name !== "Yogesh Kumar") {
    return {
      name: post.author.name,
      role: post.author.role || "Engineering Lead",
      avatar: post.author.avatar || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80"
    };
  }

  const cat = String(post.category || "").toLowerCase();
  const title = String(post.title || "").toLowerCase();

  if (cat.includes("ai") || title.includes("ai") || title.includes("machine learning") || title.includes("data")) {
    return DIVERSE_AUTHORS_LIST[0]; // Priya Sharma
  }
  if (cat.includes("mobile") || title.includes("mobile") || title.includes("app") || title.includes("ios") || title.includes("android") || title.includes("food")) {
    return DIVERSE_AUTHORS_LIST[1]; // Ananya Iyer
  }
  if (cat.includes("cloud") || cat.includes("devops") || title.includes("cloud") || title.includes("aws") || title.includes("server")) {
    return DIVERSE_AUTHORS_LIST[2]; // Rohan Mehta
  }
  if (cat.includes("web") || title.includes("web") || title.includes("react") || title.includes("frontend") || title.includes("design")) {
    return DIVERSE_AUTHORS_LIST[3]; // Aarav Verma
  }
  if (cat.includes("strategy") || title.includes("pricing") || title.includes("rate") || title.includes("business") || title.includes("founder")) {
    return DIVERSE_AUTHORS_LIST[4]; // Shreshtha Gupta
  }
  if (cat.includes("digital marketing") || title.includes("youtube") || title.includes("seo") || title.includes("marketing")) {
    return DIVERSE_AUTHORS_LIST[5]; // Yogesh Kumar
  }

  const charCodeSum = (post.title || "").split("").reduce((acc, c) => acc + c.charCodeAt(0), 0);
  return DIVERSE_AUTHORS_LIST[charCodeSum % DIVERSE_AUTHORS_LIST.length];
}

export default function BlogDetailPage({ onNavigate }) {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [copied, setCopied] = useState(false);
  const [codeCopied, setCodeCopied] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const [scrollProgress, setScrollProgress] = useState(0);
  const [mobileTocOpen, setMobileTocOpen] = useState(false);

  const heroContainerRef = useRef(null);
  const heroCardRef = useRef(null);
  const heroShareBarRef = useRef(null);
  const articleContentRef = useRef(null);

  const [post, setPost] = useState(null);
  const [relatedPosts, setRelatedPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errorStatus, setErrorStatus] = useState(null); // null | 404 | 500

  // Fetch article payload dynamically by slug from backend API
  useEffect(() => {
    let isMounted = true;
    setLoading(true);
    setErrorStatus(null);
    setPost(null);
    setRelatedPosts([]);

    api.getBlogBySlug(slug)
      .then((data) => {
        if (isMounted && data) {
          setPost(data);
          if (data.relatedPosts && Array.isArray(data.relatedPosts) && data.relatedPosts.length > 0) {
            setRelatedPosts(data.relatedPosts);
          } else {
            api.getBlogs({ limit: 4 })
              .then((res) => {
                const list = res?.data?.blogs || res?.blogs || (Array.isArray(res) ? res : []);
                setRelatedPosts(list.filter((p) => p.slug !== data.slug).slice(0, 3));
              })
              .catch(() => {});
          }
        }
      })
      .catch((err) => {
        console.warn("API Error loading blog detail for slug:", slug, err.message);
        if (isMounted) {
          if (err.status === 404 || err.statusCode === 404 || (err.message && err.message.includes("404"))) {
            setErrorStatus(404);
          } else {
            setErrorStatus(500);
          }
        }
      })
      .finally(() => {
        if (isMounted) setLoading(false);
      });

    return () => { isMounted = false; };
  }, [slug]);

  // ── Dynamic Dynamic SEO Manager (Title, Description, Canonical, OpenGraph, Twitter, & JSON-LD) ──
  useEffect(() => {
    if (!post) return;

    const siteDomain = "https://probesoft.probeyservices.tech";
    const currentUrl = `${siteDomain}/blogs/${post.slug}`;
    const seoTitle = post.metaTitle || post.title || "Blog";
    const seoDesc = post.metaDescription || post.summary || post.subtitle || "";
    const seoImage = post.ogImage || post.coverImage || "";
    const canonical = post.canonicalUrl || currentUrl;

    // 1. Meta Title
    document.title = seoTitle.includes("Probey") ? seoTitle : `${seoTitle} | ProbeySoft`;

    // 2. Helper to set/update meta element
    const setMeta = (attr, attrValue, content) => {
      if (!content) return;
      let el = document.querySelector(`meta[${attr}="${attrValue}"]`);
      if (!el) {
        el = document.createElement("meta");
        el.setAttribute(attr, attrValue);
        document.head.appendChild(el);
      }
      el.setAttribute("content", content);
    };

    // 3. Helper to set/update link element
    const setLink = (rel, href) => {
      if (!href) return;
      let el = document.querySelector(`link[rel="${rel}"]`);
      if (!el) {
        el = document.createElement("link");
        el.setAttribute("rel", rel);
        document.head.appendChild(el);
      }
      el.setAttribute("href", href);
    };

    // Standard HTML Head Meta
    setMeta("name", "description", seoDesc);
    setMeta("name", "robots", `${post.robotsIndex !== false ? "index" : "noindex"}, ${post.robotsFollow !== false ? "follow" : "nofollow"}`);
    setLink("canonical", canonical);

    // Open Graph Metadata
    setMeta("property", "og:title", post.ogTitle || seoTitle);
    setMeta("property", "og:description", post.ogDescription || seoDesc);
    setMeta("property", "og:image", seoImage);
    setMeta("property", "og:url", currentUrl);
    setMeta("property", "og:type", "article");

    // Twitter / X Metadata
    setMeta("name", "twitter:card", "summary_large_image");
    setMeta("name", "twitter:title", post.twitterTitle || post.ogTitle || seoTitle);
    setMeta("name", "twitter:description", post.twitterDescription || post.ogDescription || seoDesc);
    setMeta("name", "twitter:image", post.twitterImage || seoImage);

    // JSON-LD Structured Data Schema
    let schemaScript = document.querySelector("#blog-jsonld-schema");
    if (!schemaScript) {
      schemaScript = document.createElement("script");
      schemaScript.setAttribute("id", "blog-jsonld-schema");
      schemaScript.setAttribute("type", "application/ld+json");
      document.head.appendChild(schemaScript);
    }

    const jsonLdData = post.schemaMarkup || {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": post.schemaType || "BlogPosting",
          "@id": `${currentUrl}/#article`,
          "isPartOf": {
            "@type": "WebPage",
            "@id": currentUrl,
            "url": currentUrl,
            "name": seoTitle
          },
          "headline": post.title,
          "description": seoDesc,
          "image": seoImage ? [seoImage] : [],
          "datePublished": post.publishDate || post.createdAt,
          "dateModified": post.updatedAt || post.publishDate || post.createdAt,
          "author": {
            "@type": "Person",
            "name": getRichAuthor(post).name,
            "jobTitle": getRichAuthor(post).role
          },
          "publisher": {
            "@type": "Organization",
            "name": "ProbeySoft",
            "url": siteDomain
          },
          "mainEntityOfPage": {
            "@type": "WebPage",
            "@id": currentUrl
          }
        },
        {
          "@type": "BreadcrumbList",
          "@id": `${currentUrl}/#breadcrumb`,
          "itemListElement": [
            {
              "@type": "ListItem",
              "position": 1,
              "name": "Home",
              "item": siteDomain
            },
            {
              "@type": "ListItem",
              "position": 2,
              "name": "Blogs",
              "item": `${siteDomain}/blogs`
            },
            {
              "@type": "ListItem",
              "position": 3,
              "name": post.title,
              "item": currentUrl
            }
          ]
        }
      ]
    };

    schemaScript.textContent = JSON.stringify(jsonLdData);

    return () => {
      if (schemaScript && schemaScript.parentNode) {
        schemaScript.parentNode.removeChild(schemaScript);
      }
    };
  }, [post]);

  // ── Lenis Momentum Smooth Scroll + GSAP ScrollTrigger Card Expansion (Matches BlogPage.jsx 1:1) ──
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 1.0,
      touchMultiplier: 1.2,
      infinite: false,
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

      // Expand hero card smoothly on scroll matching BlogPage.jsx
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

    const refreshTimer = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 100);

    return () => {
      clearTimeout(refreshTimer);
      ctx.revert();
      gsap.ticker.remove(updateLenis);
      lenis.destroy();
    };
  }, [slug]);

  const [shareInSection2, setShareInSection2] = useState(false);

  // Dynamic Reading Progress Bar, ScrollSpy & Share Bar Position Toggle (Performance Throttled)
  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          // Toggle share bar placement: ONLY show Section 2 share bar when the Hero Card's bottom share bar is COMPLETELY HIDDEN under Section 2's solid body background (#article-content)
          if (heroShareBarRef.current && articleContentRef.current) {
            const heroShareRect = heroShareBarRef.current.getBoundingClientRect();
            const articleRect = articleContentRef.current.getBoundingClientRect();

            // Solid article body background (#article-content) top edge has scrolled up to or past the top edge of the hero share bar
            const isHeroShareHidden = articleRect.top <= heroShareRect.top;
            setShareInSection2(isHeroShareHidden);
          } else {
            const currentY = window.scrollY;
            setShareInSection2(currentY > 450);
          }

          // 1. Reading Progress
          const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
          if (totalHeight > 0) {
            const newProgress = Math.min(100, Math.max(0, (currentY / totalHeight) * 100));
            setScrollProgress((prev) => (Math.abs(prev - newProgress) > 0.5 ? newProgress : prev));
          }

          // 2. ScrollSpy for TOC section highlight
          if (post.toc && post.toc.length > 0) {
            const scrollPosition = currentY + 240;
            let currentActive = "";
            for (const item of post.toc) {
              const el = document.getElementById(item.id);
              if (el) {
                const top = el.offsetTop;
                const height = el.offsetHeight;
                if (scrollPosition >= top && scrollPosition < top + height) {
                  currentActive = item.id;
                  break;
                }
              }
            }
            if (currentActive) {
              setActiveSection((prev) => (prev !== currentActive ? currentActive : prev));
            }
          }

          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, [post]);

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 3000);
  };

  const handleCopyCode = (codeText) => {
    navigator.clipboard.writeText(codeText);
    setCodeCopied(true);
    setTimeout(() => setCodeCopied(false), 3000);
  };

  const scrollToSection = (id) => {
    setMobileTocOpen(false);
    const el = document.getElementById(id);
    if (el) {
      const yOffset = -110;
      const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#f7f4ee] flex flex-col items-center justify-center font-urbanist text-[#09090b]">
        <div className="w-12 h-12 rounded-full border-4 border-[#F4784B] border-t-transparent animate-spin mb-4" />
        <p className="text-sm font-semibold uppercase tracking-wider text-zinc-600">Loading Article...</p>
      </div>
    );
  }

  if (errorStatus === 404 || (!loading && !post)) {
    return (
      <div className="min-h-screen bg-[#f7f4ee] text-[#141414] flex flex-col items-center justify-center px-6 py-24 font-urbanist text-center">
        <div className="max-w-md bg-white p-8 sm:p-12 rounded-[28px] shadow-xl border border-black/5">
          <div className="w-16 h-16 rounded-full bg-[#FFF0EA] text-[#F4784B] flex items-center justify-center mx-auto mb-6 text-2xl font-black">
            404
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#09090b] mb-3">
            Article Not Found
          </h1>
          <p className="text-sm text-zinc-600 mb-8 leading-relaxed">
            The blog article you are looking for does not exist or may have been moved.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              to="/blogs"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#09090b] text-white hover:bg-[#F4784B] px-6 py-3 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-300 shadow-sm"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Blog Hub</span>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white text-[#000000] font-montserrat selection:bg-[#F4784B] selection:text-white relative overflow-x-clip">

      {/* ── 1. STICKY HERO SECTION CONTAINER (Exact BlogPage.jsx Architecture) ── */}
      <div ref={heroContainerRef} className="relative w-full h-[calc(100vh+100px)] bg-white">
        <div 
          className="fixed top-0 left-0 w-full h-screen flex flex-col justify-center items-center pt-16 sm:pt-18 pb-4 sm:pb-6 z-10 overflow-hidden pointer-events-none"
          style={{ willChange: "transform", backfaceVisibility: "hidden" }}
        >
          
          {/* Sticky Hero Card featuring post.coverImage with Title & Top Badges Overlay */}
          <div className="w-full flex justify-center items-center pointer-events-auto my-auto border-none outline-none ring-0">
            <div 
              ref={heroCardRef}
              style={{ 
                borderRadius: "24px",
                transform: "translate3d(0, 0, 0)",
                transformStyle: "preserve-3d",
                willChange: "transform, border-radius",
                backfaceVisibility: "hidden",
                WebkitFontSmoothing: "subpixel-antialiased",
              }}
              className="relative w-[calc(100%-24px)] max-w-[1720px] mx-auto h-[calc(100vh-84px)] max-h-[760px] min-h-[460px] flex items-center justify-center origin-center transform-gpu border-none outline-none ring-0 focus:outline-none"
            >
              {/* Inner clipped card wrapper with dark background */}
              <div className="absolute inset-0 overflow-hidden rounded-[inherit] bg-zinc-900 flex items-center justify-center border-none outline-none ring-0">
                {/* Background Cover Image */}
                <img
                  src={post.coverImage}
                  alt={post.title}
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 hover:scale-105 transform-gpu"
                  style={{ backfaceVisibility: "hidden", willChange: "transform" }}
                />

                {/* Deep Black Fade Gradient (Increased bottom height to 55% for richer contrast) */}
                <div className="absolute inset-x-0 bottom-0 h-[55%] bg-gradient-to-t from-black via-black/85 via-55% to-transparent pointer-events-none" />

                {/* Content Overlay inside Card */}
                <div 
                  className="relative z-10 w-full h-full flex flex-col justify-between p-6 sm:p-10 lg:p-14 pointer-events-auto"
                  style={{
                    transform: "translate3d(0, 0, 0)",
                    backfaceVisibility: "hidden",
                    WebkitFontSmoothing: "antialiased",
                  }}
                >
                  {/* Top Bar inside Card: Back Button (Left) & Category + Read Time Pills (Right) */}
                  <div className="flex flex-wrap items-center justify-between gap-4 w-full">
                    <Link
                      to="/blogs"
                      className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white/95 hover:bg-white text-[#141414] text-xs sm:text-sm font-montserrat font-semibold transition-all shadow-md backdrop-blur-md no-underline group"
                    >
                      <span className="w-6 h-6 rounded-full bg-zinc-100 flex items-center justify-center group-hover:bg-[#F4784B] transition-colors">
                        <ArrowLeft className="w-3.5 h-3.5 text-[#141414] group-hover:text-white transition-colors" />
                      </span>
                      <span>Back to all resources</span>
                    </Link>

                    <div className="flex items-center gap-2.5 flex-wrap">
                      {/* Category Pill Badge */}
                      <span className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#FFF0EA] via-[#FDE5DC] to-[#FCD9CB] px-4 py-1.5 text-xs font-montserrat font-extrabold uppercase tracking-wider text-[#141414] backdrop-blur-md">
                        <span className="w-2 h-2 rounded-full bg-[#F4784B] shrink-0" aria-hidden="true" />
                        {post.category}
                      </span>

                      {/* Reading Time Pill Badge */}
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-white/95 px-4 py-1.5 text-xs font-montserrat font-semibold text-zinc-800 shadow-sm backdrop-blur-md">
                        <Clock className="w-3.5 h-3.5 text-zinc-500" />
                        <span>{post.readTime || "10 min read"}</span>
                      </span>
                    </div>
                  </div>

                  {/* Bottom Title inside Card */}
                  <div className="max-w-4xl pb-0 translate-y-3 sm:translate-y-5 lg:translate-y-6">
                    <h1 className="font-urbanist font-bold uppercase text-white text-2xl sm:text-3xl lg:text-[48px] leading-[50px] tracking-tight drop-shadow-md">
                      {post.title}
                    </h1>
                  </div>
                </div>
              </div>

              {/* Bottom-right white cut-out ramp containing Social Share Bar */}
              <div
                ref={heroShareBarRef}
                className="absolute -bottom-1 -right-1 z-20 flex items-center justify-end w-[38.5%] min-w-[330px] sm:min-w-[455px] max-w-[535px] h-[58px] lg:h-[74px] xl:h-[86px] overflow-hidden rounded-br-[inherit] border-none outline-none ring-0"
              >
                {/* Smooth S-Curve SVG transition */}
                <svg
                  viewBox="0 0 140 100"
                  preserveAspectRatio="none"
                  xmlns="http://www.w3.org/2000/svg"
                  shapeRendering="geometricPrecision"
                  className="h-full w-[84px] lg:w-[108px] xl:w-[126px] shrink-0 -mr-1 text-white fill-white block border-none outline-none pointer-events-none stroke-none"
                >
                  <path d="M 0 100 C 70 100, 70 0, 140 0 L 140 100 Z" fill="currentColor" stroke="none" />
                </svg>

                {/* Right White Shoulder */}
                <div className="h-full flex-1 bg-white" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── 2. ARTICLE BODY SECTION (Exact BlogPage.jsx Architecture) ── */}
      <div className="relative z-20">
        {/* Top Asymmetric S-Curve Cutout Bar with Social Share Bar */}
        <div 
          className="relative z-30 w-full pointer-events-none -mb-1 flex items-stretch justify-end h-[56px] lg:h-[72px] xl:h-[84px] border-none outline-none ring-0"
        >
          <div className="w-[38.5%] min-w-[330px] sm:min-w-[455px] max-w-[535px] h-full flex items-stretch border-none outline-none ring-0">
            {/* Smooth S-Curve SVG Transition in White (#ffffff) */}
            <svg
              viewBox="0 0 140 100"
              preserveAspectRatio="none"
              xmlns="http://www.w3.org/2000/svg"
              className="h-full w-[84px] lg:w-[108px] xl:w-[126px] shrink-0 -mr-1 text-white fill-white block border-none outline-none stroke-none"
              shapeRendering="geometricPrecision"
            >
              <path
                d="M 0 100 C 70 100, 70 0, 140 0 L 140 100 Z"
                fill="currentColor"
                stroke="none"
              />
            </svg>

            {/* Right White Shoulder containing Social Share Bar */}
            <div className="h-full flex-1 bg-white flex items-center justify-center pl-2 sm:pl-4 pr-6 sm:pr-10 pointer-events-auto -mr-2 border-none outline-none ring-0">
              <div
                className="flex items-center justify-center gap-3 sm:gap-4.5 shrink-0 -translate-x-3.5 sm:-translate-x-6 origin-center"
              >
                <span className="text-xs sm:text-base font-bold text-zinc-400 uppercase tracking-wider pr-1.5 hidden xs:inline">Share</span>
                
                <a
                  href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(window.location.href)}`}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Share on Facebook"
                  className="w-10 h-10 sm:w-11.5 sm:h-11.5 rounded-full flex items-center justify-center text-zinc-700 hover:text-[#F4784B] hover:bg-[#F4784B]/10 transition-all hover:scale-110"
                >
                  <FacebookIcon />
                </a>
                <a
                  href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(window.location.href)}&text=${encodeURIComponent(post.title)}`}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Share on X"
                  className="w-10 h-10 sm:w-11.5 sm:h-11.5 rounded-full flex items-center justify-center text-zinc-700 hover:text-[#F4784B] hover:bg-[#F4784B]/10 transition-all hover:scale-110"
                >
                  <XIcon />
                </a>
                <a
                  href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(window.location.href)}`}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Share on LinkedIn"
                  className="w-10 h-10 sm:w-11.5 sm:h-11.5 rounded-full flex items-center justify-center text-zinc-700 hover:text-[#F4784B] hover:bg-[#F4784B]/10 transition-all hover:scale-110"
                >
                  <LinkedinIcon />
                </a>
                <a
                  href={`mailto:?subject=${encodeURIComponent(post.title)}&body=${encodeURIComponent(window.location.href)}`}
                  aria-label="Share via Email"
                  className="w-10 h-10 sm:w-11.5 sm:h-11.5 rounded-full flex items-center justify-center text-zinc-700 hover:text-[#F4784B] hover:bg-[#F4784B]/10 transition-all hover:scale-110"
                >
                  <Mail className="w-5 h-5 sm:w-6 sm:h-6" />
                </a>

                <button
                  onClick={handleCopyLink}
                  aria-label="Copy Page Link"
                  className="relative px-4 py-2 rounded-full text-xs sm:text-base font-semibold text-zinc-800 hover:text-[#F4784B] hover:bg-[#F4784B]/10 transition-all hover:scale-105 flex items-center gap-2 cursor-pointer border-0 bg-transparent whitespace-nowrap"
                >
                  {copied ? (
                    <>
                      <Check className="w-5 h-5 text-emerald-600" />
                      <span className="text-emerald-600 font-semibold">Copied</span>
                    </>
                  ) : (
                    <>
                      <LinkIcon className="w-5 h-5 text-zinc-700" />
                      <span>Copy link</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>

        <div
          ref={articleContentRef}
          id="article-content"
          className="w-full bg-white text-[#141414] pt-8 sm:pt-12 pb-20 relative z-30"
        >
          <div className="w-full max-w-none px-4 sm:px-8 lg:px-12">
          {post.toc && post.toc.length > 0 && (
            <div className="lg:hidden mb-8">
              <button
                onClick={() => setMobileTocOpen(!mobileTocOpen)}
                className="w-full bg-white border border-zinc-200/80 rounded-2xl p-4 flex items-center justify-between shadow-sm cursor-pointer"
              >
                <div className="flex items-center gap-2.5 font-semibold text-sm text-[#141414]">
                  <ListFilter className="w-4 h-4 text-[#F4784B]" />
                  <span>Table of Contents ({post.toc.length} sections)</span>
                </div>
                <ChevronRight className={`w-5 h-5 text-zinc-400 transition-transform ${mobileTocOpen ? "rotate-90" : ""}`} />
              </button>

              <AnimatePresence>
                {mobileTocOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden bg-white border border-t-0 border-zinc-200/80 rounded-b-2xl p-4 shadow-md space-y-2 mt-[-1px]"
                  >
                    {post.toc.map((item) => (
                      <button
                        key={item.id}
                        onClick={() => scrollToSection(item.id)}
                        className={`w-full text-left text-sm py-2 px-3 rounded-xl transition-all cursor-pointer outline-none focus:outline-none focus:ring-0 ${
                          activeSection === item.id
                            ? "bg-[#FFF0EB] text-[#F4784B] font-bold"
                            : "text-zinc-600 hover:bg-zinc-50"
                        }`}
                      >
                        {item.title}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )}

          {/* ══════════════════════════════════════════════════
              3. MAIN CONTENT: STICKY TOC SIDEBAR + ARTICLE BODY
          ══════════════════════════════════════════════════ */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 mb-24 items-start relative font-sans">
            
            {/* LEFT COLUMN: Sticky Table of Contents Sidebar (lg:col-span-4) - Exact Blennd 1:1 Layout */}
            <div className="hidden lg:block lg:col-span-4 h-full relative">
              <div className="sticky top-16 lg:top-20 space-y-6 self-start max-h-[calc(100vh-80px)] overflow-y-auto no-scrollbar pr-1 pb-4">
              
                {/* Author Info Block */}
                {(() => {
                  const authorInfo = getRichAuthor(post);
                  return (
                    <div className="flex items-center gap-3 pt-0.5">
                      <img
                        src={authorInfo.avatar}
                        alt={authorInfo.name}
                        className="w-12 h-12 rounded-lg object-cover shrink-0 shadow-sm border border-zinc-200/80"
                      />
                      <div>
                        <div className="text-sm sm:text-[15px] font-semibold text-[#141414] tracking-tight leading-snug">
                          {authorInfo.name}
                        </div>
                        <div className="text-xs text-zinc-500 font-normal mt-0.5">
                          {authorInfo.role}
                        </div>
                      </div>
                    </div>
                  );
                })()}

                {/* Thin Horizontal Divider Line */}
                <div className="w-full h-px bg-zinc-200/80 my-6" />

                {/* In This Article Section */}
                <div>
                  <h3 className="text-sm sm:text-[15px] font-urbanist font-bold uppercase text-[#141414] tracking-normal mb-3.5">
                    In this article
                  </h3>

                  {post.toc && post.toc.length > 0 && (
                    <nav className="flex flex-col space-y-2.5">
                      {post.toc.map((item) => {
                        const isActive = activeSection === item.id;
                        return (
                          <button
                            key={item.id}
                            onClick={() => scrollToSection(item.id)}
                            className={`text-left text-xs sm:text-[13px] leading-[1.4] tracking-tight transition-colors duration-200 cursor-pointer block outline-none border-none bg-transparent font-montserrat ${
                              isActive
                                ? "text-[#141414] font-semibold"
                                : "text-zinc-500 hover:text-[#141414] font-normal"
                            }`}
                          >
                            {item.title}
                          </button>
                        );
                      })}
                    </nav>
                  )}
                </div>

                {/* Thin Horizontal Divider Line */}
                <div className="w-full h-px bg-zinc-200/80 my-5" />

                {/* Social Share Icons Block in Sidebar */}
                <div>
                  <h3 className="text-xs font-montserrat font-bold text-zinc-400 uppercase tracking-wider mb-3.5">
                    Share this article
                  </h3>
                  <div className="flex items-center gap-2.5 flex-wrap">
                    <a
                      href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(window.location.href)}`}
                      target="_blank"
                      rel="noreferrer"
                      aria-label="Share on Facebook"
                      className="w-10 h-10 rounded-full flex items-center justify-center text-zinc-700 hover:text-[#F4784B] hover:bg-[#F4784B]/10 transition-all hover:scale-110"
                    >
                      <FacebookIcon />
                    </a>
                    <a
                      href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(window.location.href)}&text=${encodeURIComponent(post.title)}`}
                      target="_blank"
                      rel="noreferrer"
                      aria-label="Share on X"
                      className="w-10 h-10 rounded-full flex items-center justify-center text-zinc-700 hover:text-[#F4784B] hover:bg-[#F4784B]/10 transition-all hover:scale-110"
                    >
                      <XIcon />
                    </a>
                    <a
                      href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(window.location.href)}`}
                      target="_blank"
                      rel="noreferrer"
                      aria-label="Share on LinkedIn"
                      className="w-10 h-10 rounded-full flex items-center justify-center text-zinc-700 hover:text-[#F4784B] hover:bg-[#F4784B]/10 transition-all hover:scale-110"
                    >
                      <LinkedinIcon />
                    </a>
                    <a
                      href={`mailto:?subject=${encodeURIComponent(post.title)}&body=${encodeURIComponent(window.location.href)}`}
                      aria-label="Share via Email"
                      className="w-10 h-10 rounded-full flex items-center justify-center text-zinc-700 hover:text-[#F4784B] hover:bg-[#F4784B]/10 transition-all hover:scale-110"
                    >
                      <Mail className="w-5 h-5" />
                    </a>

                    <button
                      onClick={handleCopyLink}
                      aria-label="Copy Page Link"
                      className="relative px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-semibold text-zinc-800 hover:text-[#F4784B] hover:bg-[#F4784B]/10 transition-all hover:scale-105 flex items-center gap-1.5 cursor-pointer border-0 bg-transparent whitespace-nowrap font-montserrat"
                    >
                      {copied ? (
                        <>
                          <Check className="w-4 h-4 text-emerald-600" />
                          <span className="text-emerald-600 font-semibold">Copied</span>
                        </>
                      ) : (
                        <>
                          <LinkIcon className="w-4 h-4 text-zinc-700" />
                          <span>Copy link</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

              </div>
            </div>

            {/* RIGHT COLUMN: Rich Article Content (lg:col-span-8) - Exact Blennd 1:1 Layout */}
            <div className="lg:col-span-8">
              <motion.div 
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="transition-all duration-500"
              >
                
                {/* Executive Summary / Lead Intro Paragraph */}
                <p className="text-base sm:text-lg lg:text-[19px] font-montserrat font-normal text-zinc-800 leading-[1.65] tracking-tight mb-7">
                  {renderCleanSectionText(post.content?.intro || post.summary || "")}
                </p>

                {/* Subtle Horizontal Divider */}
                <div className="w-full h-px bg-zinc-200/80 my-7 sm:my-9" />

                {/* Article Content Sections */}
                {(post.content?.sections || []).map((section, idx) => (
                  <motion.div 
                    key={section.id} 
                    id={section.id} 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-40px" }}
                    transition={{ duration: 0.5, delay: idx * 0.05, ease: "easeOut" }}
                    className="scroll-mt-28 mb-9"
                  >
                    
                    {/* Section Heading */}
                    <h2 className="text-xl sm:text-2xl lg:text-[25px] font-urbanist font-bold uppercase tracking-tight text-[#141414] leading-snug mt-9 mb-3.5">
                      {decodeHtml(section.heading)}
                    </h2>

                    {/* Section Paragraph Text */}
                    <p className="text-sm sm:text-base font-montserrat font-normal text-zinc-700 leading-[1.7] tracking-normal mb-5 whitespace-pre-line">
                      {renderCleanSectionText(section.text)}
                    </p>

                    {/* Highlight Blockquote Card */}
                    {section.quote && (
                      <motion.div 
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.4 }}
                        className="my-8 p-6 sm:p-8 bg-gradient-to-r from-white via-[#FFF2EC] to-[#FCD9CC] rounded-2xl border border-[#F8C6B6]/60"
                      >
                        <p className="text-[17px] sm:text-[18px] font-montserrat font-medium text-[#141414] italic leading-relaxed m-0">
                          "{section.quote}"
                        </p>
                      </motion.div>
                    )}

                    {/* Bulleted List */}
                    {section.listItems && (
                      <ul className="my-6 space-y-3.5 pl-1 font-montserrat">
                        {section.listItems.map((item, i) => (
                          <li key={i} className="flex items-start gap-3.5 text-sm sm:text-base text-[#242424] leading-[1.7]">
                            <span className="w-2 h-2 rounded-full bg-[#F4784B] shrink-0 mt-2" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    )}

                    {/* Diagnostic Matrix Checklist Table */}
                    {section.checklist && (
                      <div className="my-8 overflow-hidden rounded-2xl border border-zinc-200/80 bg-white font-montserrat">
                        <div className="overflow-x-auto">
                          <table className="w-full border-collapse text-left text-sm sm:text-base text-[#141414]">
                            <thead>
                              <tr className="bg-zinc-50/90 border-b border-zinc-200">
                                <th className="py-4 px-6 font-bold text-[#141414]">Metric / Audit Factor</th>
                                <th className="py-4 px-6 font-bold text-[#141414]">Target Benchmark</th>
                                <th className="py-4 px-6 font-bold text-[#141414]">Status</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-zinc-100">
                              {section.checklist.map((chk, i) => (
                                <tr key={i} className="hover:bg-[#FFFBF7]/60 transition-colors">
                                  <td className="py-4 px-6 font-semibold text-[#141414]">{chk.label}</td>
                                  <td className="py-4 px-6 font-medium text-zinc-700">{chk.target}</td>
                                  <td className="py-4 px-6">
                                    <span className={`inline-block px-3.5 py-1 rounded-full text-xs font-bold ${
                                      chk.status === "Critical"
                                        ? "bg-rose-100 text-rose-800 border border-rose-200"
                                        : chk.status === "Optimal" || chk.status === "Pass"
                                        ? "bg-emerald-100 text-emerald-800 border border-emerald-200"
                                        : "bg-amber-100 text-amber-800 border border-amber-200"
                                    }`}>
                                      {chk.status}
                                    </span>
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </div>
                    )}

                    {/* Interactive Terminal Code Box */}
                    {section.codeSnippet && (
                      <div className="my-8 bg-[#0c0c0e] text-white rounded-2xl overflow-hidden border border-zinc-800 font-mono">
                        <div className="flex items-center justify-between px-5 py-3 bg-zinc-900/90 border-b border-zinc-800 text-xs text-zinc-400">
                          <div className="flex items-center gap-2">
                            <Terminal className="w-4 h-4 text-[#F4784B]" />
                            <span>optimization-script.jsx</span>
                          </div>
                          <button
                            onClick={() => handleCopyCode(section.codeSnippet)}
                            className="flex items-center gap-1.5 px-3 py-1 rounded-md bg-zinc-800 hover:bg-zinc-700 text-zinc-300 transition-colors cursor-pointer text-xs font-medium"
                          >
                            {codeCopied ? (
                              <>
                                <Check className="w-3.5 h-3.5 text-emerald-400" />
                                <span className="text-emerald-400 font-semibold">Copied</span>
                              </>
                            ) : (
                              <>
                                <Copy className="w-3.5 h-3.5" />
                                <span>Copy Code</span>
                              </>
                            )}
                          </button>
                        </div>
                        <pre className="p-5 sm:p-6 overflow-x-auto text-xs sm:text-sm text-amber-200/90 leading-relaxed">
                          <code>{section.codeSnippet}</code>
                        </pre>
                      </div>
                    )}

                    {section.textAfterCode && (
                      <p className="text-sm sm:text-base font-montserrat font-normal text-[#242424] leading-[1.8] mb-6">
                        {section.textAfterCode}
                      </p>
                    )}
                  </motion.div>
                ))}

              </motion.div>
            </div>

          </div>
        </div>
      </div>
    </div>

      {/* ── Signature S-Curve Transition into Black ("Explore More" Section) ── */}
      <div className="w-full relative z-30 pointer-events-none -mt-16 lg:-mt-24 -mb-1.5 flex items-stretch justify-start h-[56px] lg:h-[72px] xl:h-[84px]">
        <div className="w-[38.5%] max-w-[525px] h-full flex items-stretch">
          {/* Left Black Shoulder */}
          <div className="h-full flex-1 bg-black" />

          {/* Smooth Black S-Curve SVG Transition into Explore More Section */}
          <svg
            viewBox="0 0 140 100"
            preserveAspectRatio="none"
            xmlns="http://www.w3.org/2000/svg"
            className="h-full w-[84px] lg:w-[108px] xl:w-[126px] shrink-0 -ml-px text-black fill-black block border-none outline-none transform scale-x-[-1]"
            shapeRendering="geometricPrecision"
          >
            <path
              d="M 0 100 C 70 100, 70 0, 140 0 L 140 100 Z"
              fill="currentColor"
              stroke="none"
            />
          </svg>
        </div>
      </div>

      {/* ══════════════════════════════════════════════════
          4. "EXPLORE MORE" RELATED RESOURCES GRID (Black Background)
      ══════════════════════════════════════════════════ */}
      <div className="w-full bg-black text-white py-16 sm:py-20 lg:py-24 relative z-30 font-montserrat">
        <div className="w-full max-w-none px-4 sm:px-8 lg:px-12">
          {/* Top Header Row: Category Tag & Section Title (Left) + Subtitle & Link (Right) */}
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4 lg:gap-10 pb-6 sm:pb-8 lg:pb-10 border-b border-zinc-800 mb-8 sm:mb-10 lg:mb-12">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span
                  className="w-2 h-2 rounded-full bg-[#ff9d31] inline-block animate-pulse"
                  aria-hidden="true"
                />
                <p className="font-montserrat text-[#ff9d31] text-[14px] leading-[20px] font-semibold uppercase tracking-[0.15em]">
                  KEEP READING
                </p>
              </div>
              <h2 className="mt-1 sm:mt-2 uppercase pb-1 font-urbanist font-bold max-w-2xl text-2xl sm:text-3xl lg:text-[38px] leading-[44px] tracking-normal text-white">
                EXPLORE MORE{' '}
                <span className="brand-gradient-text">
                  RESOURCES
                </span>
                .
              </h2>
            </div>

            {/* Right Subtitle & Link */}
            <div className="flex flex-col justify-between gap-4 lg:items-end">
              <Link
                to="/blogs"
                className="btn-skew-fill btn-skew-fill-white group inline-flex !py-2.5 sm:!py-3 !px-5 text-xs sm:text-sm font-montserrat font-semibold transition-all duration-300 no-underline cursor-pointer"
              >
                <span>View all resources</span>
                <ArrowUpRight className="btn-arrow w-4 h-4 stroke-[2.5]" />
              </Link>
            </div>
          </div>

          {/* 3-Column Card Grid matching BlogPage.jsx 1:1 */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {relatedPosts.map((rel, idx) => (
              <motion.div
                key={rel.id}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.6, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
              >
                <div
                  onClick={() => {
                    navigate(`/blogs/${rel.slug}`);
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                  className="group flex flex-col h-full no-underline cursor-pointer"
                >
                  {/* Media Box Wrapper (Outer relative wrapper with hover lift) */}
                  <div className="relative w-full mb-4 transition-all duration-700 ease-out group-hover:-translate-y-2.5">
                    {/* Inner Image Container */}
                    <div className="relative w-full h-[240px] sm:h-[280px] rounded-[24px] sm:rounded-[28px] overflow-hidden bg-zinc-900 flex items-center justify-center">
                      {/* Muting overlay */}
                      <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors duration-700 z-[1] pointer-events-none" />

                      {/* Cover Image — smooth zoom on hover */}
                      <img
                        src={rel.coverImage}
                        alt={rel.title}
                        className="absolute inset-0 w-full h-full object-cover opacity-90 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700 ease-out z-[2]"
                      />
                    </div>

                    {/* Bottom-Right Cutout Notch with READ ARTICLE Button */}
                    <div className="absolute -bottom-[2px] -right-[2px] z-20 bg-black rounded-br-[24px] sm:rounded-br-[28px] rounded-tl-[24px] pt-3.5 pr-5 pb-4 pl-5 sm:pt-4 sm:pr-5.5 sm:pb-4.5 sm:pl-5.5 text-left translate-y-full opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] pointer-events-none group-hover:pointer-events-auto border-0 shadow-none outline-none">
                      {/* Left Inverted Corner SVG */}
                      <svg
                        width="28"
                        height="28"
                        viewBox="0 0 28 28"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        className="pointer-events-none absolute right-[calc(100%-1px)] bottom-0 text-black block border-none outline-none"
                        shapeRendering="geometricPrecision"
                      >
                        <path
                          d="M 28 28 L 0 28 C 15.464 28 28 15.464 28 0 Z"
                          fill="currentColor"
                        />
                      </svg>

                      {/* READ ARTICLE Pill Button inside Bottom-Right Notch */}
                      <div className="inline-flex items-center gap-2.5 pl-4 sm:pl-5 pr-1.5 py-1.5 sm:py-2 rounded-full bg-white text-black font-urbanist font-bold uppercase text-xs sm:text-sm tracking-wide shadow-sm transition-all duration-700">
                        <span>Read Article</span>
                        <span className="w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-[#F4784B] text-white flex items-center justify-center shrink-0">
                          <ArrowUpRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 stroke-[2.5]" />
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Card Title & Meta Info Below Media Box */}
                  <div>
                    <h3 className="text-lg sm:text-xl lg:text-[22px] font-urbanist font-bold uppercase text-white leading-snug group-hover:brand-gradient-text transition-colors duration-700 mb-1.5 tracking-tight">
                      {rel.title}
                    </h3>

                    <p className="text-sm sm:text-base text-zinc-400 leading-relaxed line-clamp-2 font-montserrat font-normal">
                      {rel.summary || rel.subtitle}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* ── 5. GLOBAL FAQ & CONTACT SECTIONS ── */}
      <div className="relative z-20 bg-white">
        <FaqSection category="General" onNavigate={onNavigate} topCutoutColor="black" />
        <ContactSection onNavigate={onNavigate} />
      </div>

    </div>
  );
}
