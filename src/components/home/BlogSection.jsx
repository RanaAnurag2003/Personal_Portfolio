import React, { useState, useEffect } from 'react';
import { ArrowUpRight, ArrowRight } from 'lucide-react';
import { api } from '../../api/client';

const GRADIENT = "bg-[linear-gradient(135deg,#ff9d31_22%,#e869f2_100%)]";

export const BLOG_POSTS = [
  {
    id: 'ai-failure-modes',
    category: 'AI',
    readTime: '8 MIN READ',
    date: 'Aug 14, 2026',
    title: 'The three failure modes that kill AI-in-production projects at week 6.',
    author: 'By Priya Sharma · AI Engineering Lead · Aug 2026',
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 'engineer-rates',
    category: 'PRICING',
    readTime: '6 MIN READ',
    date: 'Dec 13, 2026',
    title: "Why we publish our engineer rates when 19 of 20 competitors don't.",
    author: 'By Shreshtha Gupta · Founder & CEO · Aug 2026',
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 'hipaa-telehealth',
    category: 'HEALTHTECH',
    readTime: '11 MIN READ',
    date: 'Jul 28, 2026',
    title: 'HIPAA-aware telehealth: what actually breaks the audit.',
    author: 'By Vikram Shah · Head of HealthTech · Jul 2026',
    image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 'cloud-architecture',
    category: 'CLOUD & DEVOPS',
    readTime: '9 MIN READ',
    date: 'Jun 19, 2026',
    title: 'Zero-downtime blue/green deployment strategy for enterprise scale.',
    author: 'By Rohan Mehta · Cloud Architect · Jun 2026',
    image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1200&q=80',
  },
];

const DIVERSE_AUTHORS = [
  { name: "Priya Sharma", role: "AI & Machine Learning Lead", avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80" },
  { name: "Shreshtha Gupta", role: "Founder & CEO", avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=400&q=80" },
  { name: "Aarav Verma", role: "Principal Web Architect", avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=400&q=80" },
  { name: "Rohan Mehta", role: "Cloud Architect & DevOps Lead", avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80" },
  { name: "Ananya Iyer", role: "Mobile Engineering Lead", avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80" },
  { name: "Yogesh Kumar", role: "Digital Marketing Specialist", avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=400&q=80" },
];

// The API returns author as an object ({ name, role, raw }); the built-in
// fallback posts use a ready-made string. Always hand React a string.
function authorLabel(author) {
  if (!author) return "";
  if (typeof author === "string") return author;
  if (typeof author === "object") {
    if (author.name) return `By ${author.name}${author.role ? ` · ${author.role}` : ""}`;
    if (typeof author.raw === "string") return author.raw;
  }
  return "";
}

function formatAuthorLine(post, idx) {
  if (!post) return "By Probey Team · Engineering";
  const cat = (post.category || "").toLowerCase();
  const title = (post.title || "").toLowerCase();

  if (cat.includes("ai") || title.includes("ai")) return "By Priya Sharma · AI Engineering Lead";
  if (cat.includes("mobile") || title.includes("mobile") || title.includes("app")) return "By Ananya Iyer · Mobile Engineering Lead";
  if (cat.includes("cloud") || cat.includes("devops") || title.includes("cloud")) return "By Rohan Mehta · Cloud Architect";
  if (cat.includes("web") || title.includes("seo") || title.includes("website")) return "By Aarav Verma · Principal Web Architect";
  if (title.includes("rate") || title.includes("company") || title.includes("founder")) return "By Shreshtha Gupta · Founder & CEO";

  const fallbackAuthor = DIVERSE_AUTHORS[idx % DIVERSE_AUTHORS.length];
  return `By ${fallbackAuthor.name} · ${fallbackAuthor.role}`;
}

export default function BlogSection({ onNavigate, sectionData }) {
  const d = sectionData || {};
  const [posts, setPosts] = useState(BLOG_POSTS);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let isMounted = true;
    api.getHomepageBlogs()
      .then((data) => {
        if (isMounted && Array.isArray(data)) {
          if (data.length >= 4) {
            setPosts(data.slice(0, 4));
          } else if (data.length > 0) {
            // Fill remaining slots up to 4 cards using default fallback posts
            const merged = [...data, ...BLOG_POSTS.slice(data.length, 4)];
            setPosts(merged.slice(0, 4));
          }
          setError(null);
        }
      })
      .catch((err) => {
        console.warn("[BlogSection API Notice]: Using default fallback 4 cards.", err.message);
        if (isMounted) setError(err.message);
      })
      .finally(() => {
        if (isMounted) setLoading(false);
      });
    return () => { isMounted = false; };
  }, []);
  return (
    <section
      id="blog"
      className="relative overflow-hidden w-full bg-[#f7f4ee] pt-16 sm:pt-20 lg:pt-24 pb-16 sm:pb-20 lg:pb-24 font-montserrat"
      aria-label="Insights and Blog"
    >
      {/* ── Top Inverted Curve Cut (Matching Navbar Center Tab Dimensions & Curvature) ── */}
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

        {/* Central White Cutout Body */}
        <div
          className="w-full h-[54px] bg-white"
          style={{
            borderBottomLeftRadius: "16px",
            borderBottomRightRadius: "16px",
          }}
        />
      </div>

      <div className="mx-auto max-w-8xl px-4 sm:px-8 lg:px-14">
        {/* Top Header Row: Category Tag & Section Title (Left) + Subtitle & Link (Right) */}
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4 lg:gap-10 mb-8 sm:mb-10 lg:mb-12">
          {/* Left Title */}
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span
                className="w-2 h-2 rounded-full bg-[#ff9d31] inline-block animate-pulse"
                aria-hidden="true"
              />
              <p className="font-montserrat text-[#ff9d31] text-[10px] sm:text-xs xl:text-sm font-semibold uppercase tracking-[0.15em]">
                INSIGHTS
              </p>
            </div>
            <h2 className="mt-2 pb-1 font-urbanist font-medium max-w-2xl text-2xl sm:text-3xl lg:text-[38px] leading-[1.15] tracking-normal text-[var(--theme-black,#1c1d20)]">
              Latest Thinking From The{" "}
              <span className="brand-gradient-text">
                Engineering Team
              </span>
              .
            </h2>
          </div>

          {/* Right Subtitle & Link */}
          <div className="flex flex-col lg:items-end gap-3 max-w-md pt-0.5">
            <p className="font-montserrat text-xs sm:text-sm text-zinc-600 font-normal leading-relaxed">
              Direct from our engineering and design desks. No ghostwritten SEO
              filler — only practical patterns, architecture decisions, and hard
              lessons learned.
            </p>
            <a
              href="#blog"
              onClick={(e) => {
                if (onNavigate) {
                  e.preventDefault();
                  onNavigate('blog');
                }
              }}
              className="btn-skew-fill group shrink-0"
            >
              <span>Explore all articles</span>
              <ArrowUpRight className="btn-arrow w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* ── Articles Grid (Guaranteed 4 Columns) ── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 lg:gap-6">
          {posts.map((post, idx) => (
            <div
              key={post.id || post._id || idx}
              onClick={(e) => {
                if (onNavigate) {
                  onNavigate('blog');
                } else if (post.slug) {
                  window.location.assign(`/blog/${post.slug}`);
                }
              }}
              className="group flex flex-col cursor-pointer"
            >
              {/* Card Image Container with Top-Right Cutout Notch */}
              <div className="relative h-[300px] sm:h-[340px] md:h-[360px] lg:h-[380px] xl:h-[400px] w-full overflow-hidden rounded-[20px] sm:rounded-[24px]">
                {/* Full Card Background Image */}
                <div className="absolute inset-0 z-0 overflow-hidden">
                  <img
                    src={post.image || post.coverImage}
                    alt={post.title}
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    loading="lazy"
                  />
                  {/* Subtle dark gradient for depth and badge readability */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
                </div>

                {/* ── Top-Right Cutout Notch with Category Name (Cream Theme - Appears on Hover & Fixed Width matching CLOUD & DEVOPS) ── */}
                <div className="absolute top-0 right-0 z-20 w-[165px] sm:w-[180px] bg-[#f7f4ee] rounded-bl-[20px] py-2 sm:py-2.5 px-3 flex items-center justify-center text-center -translate-y-full opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] pointer-events-none group-hover:pointer-events-auto shadow-xs">
                  {/* Left Inverted Corner SVG */}
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 20 20"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="pointer-events-none absolute -left-[19.5px] top-0 z-10 text-[#f7f4ee]"
                  >
                    <path
                      d="M 20 0 L 20 20 C 20 8.954 11.046 0 0 0 Z"
                      fill="currentColor"
                    />
                  </svg>

                  {/* Bottom-Right Inverted Corner SVG */}
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 20 20"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="pointer-events-none absolute right-0 -bottom-[19.5px] z-10 text-[#f7f4ee]"
                  >
                    <path
                      d="M 20 0 L 20 20 C 20 8.954 11.046 0 0 0 Z"
                      fill="currentColor"
                    />
                  </svg>

                  {/* Category Name inside Notch */}
                  <h4 className="font-urbanist font-extrabold uppercase text-[11px] sm:text-[12.5px] tracking-wider text-zinc-900 group-hover:text-[#ff9d31] transition-colors whitespace-nowrap overflow-hidden text-ellipsis">
                    {post.category}
                  </h4>
                </div>

                {/* Bottom Bar: Read Time Pill Badge (Left) & Floating Arrow Button (Right) - Appears smoothly on hover */}
                <div className="absolute bottom-3 left-3 right-3 sm:bottom-3.5 sm:left-3.5 sm:right-3.5 z-10 flex items-center justify-between pointer-events-none opacity-0 translate-y-3 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]">
                  {/* Read Time Pill Badge */}
                  <span className="inline-flex items-center px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-full bg-black/65 backdrop-blur-md text-white border border-white/15 text-[10px] sm:text-[10.5px] font-bold uppercase tracking-wider">
                    {post.readTime}
                  </span>

                  {/* Floating Circle Arrow (↗) at Bottom-Right */}
                  <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-[#ff9d31] text-zinc-900 flex items-center justify-center transition-all duration-700 ease-out group-hover:rotate-45 group-hover:scale-105 shadow-md pointer-events-auto">
                    <ArrowUpRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-zinc-900 stroke-[2.3]" />
                  </div>
                </div>
              </div>

              {/* Heading/Title and Author info directly below card image */}
              <div className="mt-3 px-0.5 text-left flex flex-col flex-1">
                <h3 className="font-urbanist font-semibold text-sm sm:text-base lg:text-[15px] xl:text-base text-[var(--theme-black,#1c1d20)] leading-snug group-hover:text-[#ff9d31] transition-colors line-clamp-2">
                  {post.title}
                </h3>
                <p className="mt-1.5 text-[11px] sm:text-xs text-zinc-500 font-medium line-clamp-1">
                  {authorLabel(post.author) || formatAuthorLine(post, idx)}
                </p>
              </div>
            </div>
          ))}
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
    </section>
  );
}
