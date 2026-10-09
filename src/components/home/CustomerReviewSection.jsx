import React, { useState, useEffect, useRef } from 'react';
import { api } from '../../api/client';

const GRADIENT = "bg-[linear-gradient(135deg,#ff9d31_22%,#e869f2_100%)]";

// Default rich reviews data matching the reference design
export const DEFAULT_REVIEWS = [
  {
    id: 'priya',
    name: 'Priya Sharma',
    role: 'VP of Engineering · HealthBridge Tech',
    rating: '5.0',
    date: '15 Jul, 2026',
    avatar: '/avatars/sarah.webp',
    onlineAvatar:
      'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80',
    video:
      'https://assets.mixkit.co/videos/preview/mixkit-business-woman-in-an-office-smiling-41710-large.mp4',
    poster:
      'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=600&auto=format&fit=crop&q=80',
    initials: 'PS',
    initialLetter: 'T',
    quote:
      'he engineering precision and architectural standard delivered exceeded all our expectations. Everything from initial scoping to automated CI/CD pipeline clearance runs effortlessly.',
  },
  {
    id: 'diana',
    name: 'Diana Johnston',
    role: 'Head of People & Talent · Apex Global Solutions',
    rating: '4.9',
    date: '29 Aug, 2026',
    avatar: '/avatars/diana.webp',
    onlineAvatar:
      'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&auto=format&fit=crop&q=80',
    video:
      'https://assets.mixkit.co/videos/preview/mixkit-young-woman-talking-on-a-video-call-with-her-laptop-40344-large.mp4',
    poster:
      'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=600&auto=format&fit=crop&q=80',
    initials: 'DJ',
    initialLetter: 'O',
    quote:
      'verall pleasurable experience. Everything from nine-step onboarding to automated offboarding clearance runs like clockwork. Our team feels confident and self-sufficient from day one.',
  },
  {
    id: 'edward',
    name: 'Edward Alexander',
    role: 'Chief Technology Officer · Quantix Dynamics',
    rating: '5.0',
    date: '02 Sep, 2026',
    avatar: '/avatars/edward.webp',
    onlineAvatar:
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    video:
      'https://assets.mixkit.co/videos/preview/mixkit-man-working-on-his-laptop-in-an-office-42630-large.mp4',
    poster:
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&auto=format&fit=crop&q=80',
    initials: 'EA',
    initialLetter: 'E',
    quote:
      'very single milestone was delivered with surgical precision. Probey completely transformed our velocity with transparent sprints and unmatched software quality.',
  },
  {
    id: 'lauren',
    name: 'Lauren Contreras',
    role: 'Director of Operations · Lumina Global',
    rating: '4.9',
    date: '18 Jun, 2026',
    avatar: '/avatars/lauren.webp',
    onlineAvatar:
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    video:
      'https://assets.mixkit.co/videos/preview/mixkit-portrait-of-a-woman-in-a-modern-office-42770-large.mp4',
    poster:
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=600&auto=format&fit=crop&q=80',
    initials: 'LC',
    initialLetter: 'P',
    quote:
      'robey shipped on time, every single sprint. The platform easily handles 4× the traffic load we planned for, and their engineers feel like an indispensable extension of our team.',
  },
  {
    id: 'rohan',
    name: 'Dr. Rohan Mehta',
    role: 'Medical Director · PulseHealth Network',
    rating: '5.0',
    date: '14 May, 2026',
    avatar: '/avatars/rohan.webp',
    onlineAvatar:
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
    video:
      'https://assets.mixkit.co/videos/preview/mixkit-doctor-explaining-a-diagnosis-41785-large.mp4',
    poster:
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=600&auto=format&fit=crop&q=80',
    initials: 'RM',
    initialLetter: 'R',
    quote:
      'eliability and strict compliance were our highest priorities. Probey delivered HIPAA-compliant architectures that run smoothly at massive concurrent throughput.',
  },
];

// Quadratic Bezier curve points:
// Starts top-left, curves smoothly out to the apex on right, and finishes bottom-left
const P0 = { x: 30, y: 25 };
const P1 = { x: 170, y: 195 };
const P2 = { x: 30, y: 365 };

function getPointOnArc(t) {
  const mt = 1 - t;
  const x = mt * mt * P0.x + 2 * mt * t * P1.x + t * t * P2.x;
  const y = mt * mt * P0.y + 2 * mt * t * P1.y + t * t * P2.y;
  return { x, y };
}

// Normalized parametric slot positions along the arc
const slotTMap = {
  '-2': 0.03,
  '-1': 0.18,
  '0': 0.5,
  '1': 0.82,
  '2': 0.97,
};

// Reusable Star Icon with brand amber accent
function StarIcon({ className = 'w-3.5 h-3.5' }) {
  return (
    <svg
      className={className}
      fill="currentColor"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path
        d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"
      />
    </svg>
  );
}

export default function CustomerReviews({
  reviews: defaultPropReviews = DEFAULT_REVIEWS,
  tag = 'CUSTOMER STORIES',
  title = 'What Our Clients Say',
  initialIndex = 0,
  autoplay = true,
  autoplayDelay = 4000,
  className = '',
}) {
  const [reviews, setReviews] = useState(defaultPropReviews);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeIndex, setActiveIndex] = useState(initialIndex);
  const [animatingQuote, setAnimatingQuote] = useState(false);
  const isHoveredRef = useRef(false);
  const touchStartXRef = useRef(null);
  const touchEndXRef = useRef(null);
  const sectionRef = useRef(null);

  useEffect(() => {
    let isMounted = true;
    api.getTestimonials()
      .then((data) => {
        if (isMounted && Array.isArray(data) && data.length > 0) {
          setReviews(data);
          setError(null);
        }
      })
      .catch((err) => {
        console.error("[CustomerReviewSection API Failure]: Failed to load testimonials from API backend. Using default fallback.", err);
        if (isMounted) setError(err.message);
      })
      .finally(() => {
        if (isMounted) setLoading(false);
      });
    return () => { isMounted = false; };
  }, []);

  const total = reviews.length;

  const scrollToNextSection = () => {
    const nextSec =
      sectionRef.current?.nextElementSibling || document.getElementById('faq');
    if (nextSec) {
      nextSec.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelect = (idx) => {
    const normalized = Math.max(0, Math.min(total - 1, idx));
    if (normalized === activeIndex) return;
    setAnimatingQuote(true);
    setActiveIndex(normalized);
    setTimeout(() => {
      setAnimatingQuote(false);
    }, 320);
  };

  const prev = () => {
    if (activeIndex > 0) {
      handleSelect(activeIndex - 1);
    }
  };

  const next = () => {
    if (activeIndex < total - 1) {
      handleSelect(activeIndex + 1);
    } else {
      scrollToNextSection();
    }
  };

  const arcStageRef = useRef(null);
  const arcColumnRef = useRef(null);
  const lastWheelTimeRef = useRef(0);

  // Wheel scroll over the LEFT arc column only: step through the reviews one by
  // one. Once the list runs out in that direction we stop calling preventDefault,
  // so the page simply carries on to the next section. Scrolling anywhere else in
  // the section — the right-hand quote in particular — is never intercepted.
  useEffect(() => {
    const el = arcColumnRef.current;
    if (!el) return;

    const onWheel = (e) => {
      // Only take over the wheel while the arc sits fully inside the viewport,
      // otherwise scrolling into the section would stall at its edge.
      const rect = el.getBoundingClientRect();
      const fullyVisible = rect.top >= 0 && rect.bottom <= window.innerHeight;
      if (!fullyVisible) return;

      const forward = e.deltaY > 0;
      const atEnd = forward ? activeIndex >= total - 1 : activeIndex <= 0;

      // Reviews exhausted — release the wheel and let the page scroll on.
      if (e.deltaY === 0 || atEnd) return;

      e.preventDefault();

      const now = Date.now();
      if (now - lastWheelTimeRef.current < 350) return;
      lastWheelTimeRef.current = now;

      handleSelect(activeIndex + (forward ? 1 : -1));
    };

    el.addEventListener('wheel', onWheel, { passive: false });
    return () => el.removeEventListener('wheel', onWheel);
  }, [activeIndex, total]);

  // Autoplay support
  useEffect(() => {
    if (!autoplay) return;
    const timer = setInterval(() => {
      if (!isHoveredRef.current) {
        if (activeIndex < total - 1) {
          handleSelect(activeIndex + 1);
        } else {
          handleSelect(0);
        }
      }
    }, autoplayDelay);
    return () => clearInterval(timer);
  }, [autoplay, autoplayDelay, activeIndex, total]);

  // Touch swipe support for mobile
  const handleTouchStart = (e) => {
    touchStartXRef.current = e.targetTouches[0].clientX;
  };

  const handleTouchMove = (e) => {
    touchEndXRef.current = e.targetTouches[0].clientX;
  };

  const handleTouchEnd = () => {
    if (!touchStartXRef.current || !touchEndXRef.current) return;
    const distance = touchStartXRef.current - touchEndXRef.current;
    const isLeftSwipe = distance > 40;
    const isRightSwipe = distance < -40;
    if (isLeftSwipe) {
      if (activeIndex < total - 1) {
        handleSelect(activeIndex + 1);
      } else {
        scrollToNextSection();
      }
    } else if (isRightSwipe) {
      if (activeIndex > 0) {
        handleSelect(activeIndex - 1);
      }
    }
    touchStartXRef.current = null;
    touchEndXRef.current = null;
  };

  const activeReview = reviews[activeIndex] || reviews[0];

  return (
    <section
      ref={sectionRef}
      id="reviews"
      className={`w-full bg-white pt-16 sm:pt-20 lg:pt-24 pb-12 sm:pb-16 lg:pb-20 select-none font-montserrat overflow-hidden ${className}`}
      onMouseEnter={() => {
        isHoveredRef.current = true;
      }}
      onMouseLeave={() => {
        isHoveredRef.current = false;
      }}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      aria-label="Customer Reviews"
    >
      <div className="mx-auto max-w-8xl px-4 sm:px-8 lg:px-14">
        {/* Top Header Row: Category Tag & Section Title (Left) + Subtitle & Prev/Next Controls (Right) */}
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4 lg:gap-10 pb-6 sm:pb-8 lg:pb-10 border-b border-zinc-200/80 mb-8 sm:mb-10 lg:mb-12">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span
                className="w-2 h-2 rounded-full bg-[#ff9d31] inline-block animate-pulse"
                aria-hidden="true"
              />
              <p className="font-montserrat text-[#ff9d31] text-[10px] sm:text-xs xl:text-sm font-semibold uppercase tracking-[0.15em]">
                {tag}
              </p>
            </div>
            <h2 className="mt-1 sm:mt-2 pb-1 font-urbanist font-medium max-w-2xl text-2xl sm:text-3xl lg:text-[38px] leading-[1.15] tracking-normal text-[var(--theme-black,#1c1d20)]">
              Real Results From{" "}
              <span className="brand-gradient-text">
                Real Partnerships
              </span>
              .
            </h2>
          </div>

          {/* Right Subtitle */}
          <div className="flex flex-col justify-between gap-4 lg:items-end pt-0.5">
            <p className="font-montserrat max-w-sm lg:text-right text-xs sm:text-sm text-zinc-600 font-normal leading-relaxed">
              Validated feedback from enterprise leaders, founders, and CTOs who build with Probey.
            </p>
          </div>
        </div>

        {/* Mobile Horizontal Avatar Selector Strip (Shown on mobile < sm) */}
        <div className="sm:hidden mb-6 flex items-center justify-center gap-3 overflow-x-auto py-2 px-1">
          {reviews.map((rev, i) => {
            const isSelected = i === activeIndex;
            return (
              <button
                key={rev.id}
                type="button"
                onClick={() => handleSelect(i)}
                aria-label={`Show review from ${rev.name}`}
                className={`relative rounded-full transition-all duration-300 focus:outline-none ${
                  isSelected
                    ? 'w-13 h-13 ring-2 ring-[#ff9d31] ring-offset-2 shadow-[0_4px_16px_rgba(255,157,49,0.4)] scale-105'
                    : 'w-10 h-10 border border-zinc-200 opacity-60 hover:opacity-100'
                }`}
              >
                <img
                  src={rev.avatar || rev.onlineAvatar}
                  alt={rev.name}
                  className={`w-full h-full object-cover rounded-full transition-all duration-300 ${
                    isSelected ? 'filter-none' : 'grayscale'
                  }`}
                  onError={(e) => {
                    if (rev.onlineAvatar && e.currentTarget.src !== rev.onlineAvatar) {
                      e.currentTarget.src = rev.onlineAvatar;
                    } else {
                      e.currentTarget.style.display = 'none';
                    }
                  }}
                />
                <div className="absolute inset-0 rounded-full flex items-center justify-center font-bold text-[10px] text-zinc-600 bg-zinc-100 -z-10">
                  {rev.initials}
                </div>
              </button>
            );
          })}
        </div>

        {/* Main 2-Column Grid (Tablet & Desktop Arc + Content with Video) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 xl:gap-14 2xl:gap-16 items-center">
          {/* LEFT COLUMN: Dotted Arc with Fluid Reviewers Gliding (Visible sm and up) */}
          <div
            ref={arcColumnRef}
            className="hidden sm:flex lg:col-span-4 relative w-full justify-center lg:justify-start overscroll-contain"
          >
            <div
              ref={arcStageRef}
              className="relative w-full max-w-[320px] sm:max-w-[360px] md:max-w-[380px] lg:max-w-[400px] xl:max-w-[440px] h-[340px] sm:h-[370px] lg:h-[400px] xl:h-[430px]"
            >
              {/* Dotted Curved SVG Track Line */}
              <svg
                viewBox="0 0 420 390"
                className="absolute inset-0 w-full h-full pointer-events-none overflow-visible"
                aria-hidden="true"
              >
                <path
                  d="M 30 25 Q 170 195 30 365"
                  stroke="#cbd5e1"
                  strokeWidth="1.5"
                  strokeDasharray="3 4"
                  strokeLinecap="round"
                  fill="none"
                />
              </svg>

              {/* Reviewers smoothly animated along the arc with persistent keys */}
              {reviews.map((review, reviewIdx) => {
                // Circular offset relative to activeIndex in range [-2, 2]
                let offset = reviewIdx - activeIndex;
                while (offset > Math.floor(total / 2)) offset -= total;
                while (offset < -Math.floor(total / 2)) offset += total;

                const isActive = offset === 0;
                const isOuter = Math.abs(offset) === 1;
                const isHidden = Math.abs(offset) >= 2;

                const clampedSlot = Math.max(-2, Math.min(2, offset));
                const t = slotTMap[String(clampedSlot)];
                const { x, y } = getPointOnArc(t);

                return (
                  <div
                    key={review.id}
                    onClick={() => handleSelect(reviewIdx)}
                    className={`absolute left-0 top-0 flex items-center group cursor-pointer ${
                      isHidden ? 'pointer-events-none' : ''
                    }`}
                    style={{
                      transform: `translate3d(${x}px, ${y}px, 0) translateY(-50%)`,
                      transition:
                        'transform 650ms cubic-bezier(0.25, 1, 0.33, 1), opacity 450ms ease',
                      opacity: isActive ? 1 : isOuter ? 0.65 : 0,
                      zIndex: isActive ? 30 : isOuter ? 20 : 10,
                    }}
                    role="button"
                    tabIndex={isHidden ? -1 : 0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        handleSelect(reviewIdx);
                      }
                    }}
                    aria-label={`Select review by ${review.name}`}
                    aria-current={isActive ? 'true' : 'false'}
                  >
                    {/* Avatar with amber ring bloom and size scaling */}
                    <div
                      className={`relative shrink-0 rounded-full ${
                        isActive
                          ? 'w-12 h-12 sm:w-14 sm:h-14 xl:w-16 xl:h-16 ring-2 ring-[#ff9d31] ring-offset-2 shadow-[0_4px_18px_rgba(255,157,49,0.35)]'
                          : 'w-8 h-8 sm:w-9 sm:h-9 xl:w-10 xl:h-10 border border-zinc-200 shadow-2xs group-hover:scale-105'
                      }`}
                      style={{
                        marginLeft: isActive ? '-28px' : '-18px',
                        transition:
                          'width 600ms cubic-bezier(0.25, 1, 0.33, 1), height 600ms cubic-bezier(0.25, 1, 0.33, 1), margin-left 600ms cubic-bezier(0.25, 1, 0.33, 1), box-shadow 500ms ease',
                      }}
                    >
                      <img
                        src={review.avatar || review.onlineAvatar}
                        alt={review.name}
                        className={`w-full h-full object-cover rounded-full transition-all duration-500 ${
                          isActive
                            ? 'filter-none'
                            : 'grayscale opacity-75 group-hover:opacity-90'
                        }`}
                        onError={(e) => {
                          if (
                            review.onlineAvatar &&
                            e.currentTarget.src !== review.onlineAvatar
                          ) {
                            e.currentTarget.src = review.onlineAvatar;
                          } else {
                            e.currentTarget.style.display = 'none';
                          }
                        }}
                      />
                      {/* Initials Fallback */}
                      <div className="absolute inset-0 rounded-full flex items-center justify-center font-bold text-xs text-zinc-600 bg-zinc-100 -z-10">
                        {review.initials}
                      </div>
                    </div>

                    {/* Reviewer Name & Star Rating */}
                    <div className="ml-2.5 sm:ml-4 whitespace-nowrap select-none font-urbanist">
                      <div
                        className={`transition-all duration-500 font-bold ${
                          isActive
                            ? 'text-sm sm:text-[15px] lg:text-base xl:text-lg text-zinc-900 leading-tight'
                            : 'text-xs xl:text-sm text-zinc-400 leading-tight group-hover:text-zinc-700'
                        }`}
                      >
                        {review.name}
                      </div>

                      <div
                        className={`flex items-center gap-1.5 mt-0.5 text-xs xl:text-sm transition-all duration-500 ${
                          isActive ? 'text-zinc-600' : 'text-zinc-400'
                        }`}
                      >
                        <StarIcon
                          className={`transition-all duration-500 ${
                            isActive
                              ? 'w-3 h-3 sm:w-3.5 sm:h-3.5 xl:w-4 xl:h-4 text-[#ff9d31]'
                              : 'w-2.5 h-2.5 sm:w-3 sm:h-3 text-[#ff9d31]/60'
                          }`}
                        />
                        <span
                          className={`transition-all duration-500 font-semibold ${
                            isActive
                              ? 'text-zinc-800'
                              : 'text-zinc-400 text-[11px] xl:text-xs'
                          }`}
                        >
                          {review.rating}
                        </span>

                        {/* Date smoothly unfolds when active */}
                        <span
                          className={`text-zinc-400 text-[11px] sm:text-xs xl:text-sm overflow-hidden transition-all duration-500 inline-block whitespace-nowrap ${
                            isActive
                              ? 'max-w-[150px] opacity-100 ml-0.5'
                              : 'max-w-0 opacity-0'
                          }`}
                        >
                          on {review.date}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* RIGHT COLUMN: Review Quote + Right-side Video Player + Attribution */}
          <div className="lg:col-span-8 flex flex-col justify-center pl-0 font-urbanist w-full">
            <div
              className={`w-full transition-all duration-350 ease-out ${
                animatingQuote
                  ? 'opacity-0 translate-y-2'
                  : 'opacity-100 translate-y-0'
              }`}
            >
              {/* Row: Review Quote on Left + Video Player on Right */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 xl:gap-16 items-center">
                {/* Left: Amber Quotation Mark + Urbanist Quote */}
                <div className="md:col-span-7 xl:col-span-7 flex flex-col justify-center my-auto lg:-ml-4 xl:-ml-8">
                  {/* Brand Accent Quotation Icon */}
                  <div className="mb-2 sm:mb-3" aria-hidden="true">
                    <svg
                      className="w-7 h-7 sm:w-8 sm:h-8 text-[#ff9d31]/30 fill-current"
                      viewBox="0 0 24 24"
                    >
                      <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                    </svg>
                  </div>

                  {/* Main Testimonial Urbanist Quote with Brand Accent Bold Initial */}
                  <blockquote className="text-zinc-700 text-sm sm:text-base lg:text-base xl:text-[17px] leading-[1.6] sm:leading-[1.65] w-full font-medium tracking-tight font-urbanist">
                    <span
                      className="text-[#ff9d31] font-bold text-lg sm:text-xl lg:text-2xl mr-1 inline-block font-urbanist"
                      aria-hidden="true"
                    >
                      {activeReview.initialLetter}
                    </span>
                    {activeReview.quote}
                  </blockquote>
                </div>

                {/* Right: Client Video Testimonial Player Card */}
                <div className="md:col-span-5 xl:col-span-5 flex justify-center md:justify-end">
                  <div className="relative group w-full max-w-[280px] sm:max-w-[300px] md:max-w-none h-[220px] sm:h-[250px] md:h-[270px] lg:h-[280px] xl:h-[300px] rounded-2xl sm:rounded-3xl overflow-hidden shadow-[0_12px_36px_rgba(28,29,32,0.12)] border border-zinc-200/90 bg-neutral-950">
                    <video
                      key={activeReview.video}
                      src={activeReview.video}
                      poster={activeReview.poster}
                      autoPlay
                      muted
                      loop
                      playsInline
                      className="w-full h-full object-cover will-change-transform transition-transform duration-700 group-hover:scale-105"
                    />

                    {/* Gradient Overlay for Text Readability */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-black/25 pointer-events-none" />

                    {/* Top Badge: Video Review */}
                    <div className="absolute top-3 left-3 z-10 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/20 text-white text-[10px] sm:text-[11px] font-semibold shadow-xs">
                      <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                      <span>Video Review</span>
                    </div>

                    {/* Bottom Info Overlay */}
                    <div className="absolute inset-x-0 bottom-0 p-3.5 z-10 flex items-center justify-between text-white">
                      <div className="min-w-0 pr-2">
                        <p className="text-xs sm:text-sm font-bold truncate drop-shadow-sm font-urbanist">
                          {activeReview.name}
                        </p>
                        <p className="text-[10px] sm:text-[11px] text-zinc-300 truncate font-urbanist">
                          {activeReview.role.split('·')[0]}
                        </p>
                      </div>

                      {/* Play Action Icon */}
                      <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-white/20 backdrop-blur-md border border-white/30 flex items-center justify-center text-white shrink-0 group-hover:bg-[#ff9d31] transition-colors shadow-xs">
                        <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                          <path d="M8 5v14l11-7z" />
                        </svg>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Bottom Attribution Section */}
              <div className="mt-6 sm:mt-8 xl:mt-10 pt-4 sm:pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 sm:gap-6 border-t border-zinc-200/80 w-full">
                <div>
                  <h4 className="font-bold text-zinc-900 text-sm sm:text-base xl:text-lg font-urbanist">
                    {activeReview.name}
                  </h4>
                  <p className="text-[11px] sm:text-xs xl:text-sm text-zinc-500 mt-0.5 font-medium font-urbanist">
                    {activeReview.role}
                  </p>
                </div>

                {/* Right side: 5 Amber Stars + Rating AND Arrow Navigation Buttons */}
                <div className="flex items-center justify-between sm:justify-end gap-4 sm:gap-6">
                  {/* 5 Amber Stars + Rating */}
                  <div className="flex items-center gap-1.5">
                    <div className="flex items-center gap-0.5 text-[#ff9d31]">
                      {[...Array(5)].map((_, i) => (
                        <StarIcon
                          key={i}
                          className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#ff9d31]"
                        />
                      ))}
                    </div>
                    <span className="font-bold text-xs sm:text-sm xl:text-base text-zinc-800 ml-1 font-urbanist">
                      {activeReview.rating} / 5.0
                    </span>
                  </div>

                  {/* Prev / Next Circular Navigation Buttons */}
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={prev}
                      aria-label="Previous review"
                      className="flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full border border-zinc-300 bg-white text-zinc-700 shadow-xs transition-all duration-200 hover:border-zinc-900 hover:bg-zinc-900 hover:text-white cursor-pointer active:scale-95"
                    >
                      <svg
                        className="w-4 h-4"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M15.75 19.5L8.25 12l7.5-7.5"
                        />
                      </svg>
                    </button>
                    <button
                      type="button"
                      onClick={next}
                      aria-label="Next review"
                      className="flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full border border-zinc-300 bg-white text-zinc-700 shadow-xs transition-all duration-200 hover:border-zinc-900 hover:bg-zinc-900 hover:text-white cursor-pointer active:scale-95"
                    >
                      <svg
                        className="w-4 h-4"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M8.25 4.5l7.5 7.5-7.5 7.5"
                        />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>

              {/* Pagination Dots (Mobile / Tablet quick indicator) */}
              <div className="flex sm:hidden items-center justify-center gap-2 mt-6">
                {reviews.map((_, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => handleSelect(i)}
                    aria-label={`Go to slide ${i + 1}`}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      i === activeIndex
                        ? 'w-6 bg-[#ff9d31]'
                        : 'w-1.5 bg-zinc-300 hover:bg-zinc-400'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
