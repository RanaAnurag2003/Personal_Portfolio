import React, { useRef, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { motion, useScroll, useTransform, useSpring } from "motion/react";
import { ArrowUpRight, ArrowLeft, ArrowDown, ExternalLink, Play, Eye } from "lucide-react";
import { BuzzworthyLineAnim, BuzzworthySectionTag, BuzzworthyCircleLink } from "../components/common/BuzzworthyElements";
import ContactSection from "../components/home/ContactSection";

// Project Catalog Data for Dynamic Case Studies
const CASE_STUDIES = {
  vforias: {
    id: "vforias",
    title: "VFORIAS",
    subtitle: "UPSC Learning App with Mind Maps, Tables & Video",
    date: "JUL 2025",
    services: [
      "React Native App Development",
      "Offline-First Data (SQLite)",
      "HLS Video Streaming",
      "Laravel API Integration",
      "AI Audio Dubbing Pipeline",
      "Play Store & App Store Release",
    ],
    theProject:
      "V for IAS Notes is a learning companion for UPSC aspirants that turns the huge syllabus into mind maps, 500+ research-based tables, previous-year questions and expert video lectures. I built the Android and iOS app end to end, from the study screens to offline downloads and video playback.",
    results: [
      { value: "50", suffix: "K+", label: "Downloads on Google Play" },
      { value: "4.0", suffix: "★", label: "Average rating from 121 reviews" },
    ],
    challengeHeadline: "A HUGE SYLLABUS, ONE CALM APP",
    challengeText:
      "UPSC content is massive: subjects, sub-topics, tables, quizzes and hours of video. The challenge was keeping thousands of items fast to browse, readable on small screens and usable without internet, so aspirants can study anywhere.",
    visualStyleHeadline: "STRUCTURED, NOT CLUTTERED",
    visualStyleText:
      "Clear hierarchy from subject to topic to note, wide comparison tables that scroll smoothly, and mind maps that open the whole picture at a glance. Every screen is designed for long study sessions without fatigue.",
    detailsHeadline: "BUILT FOR REAL STUDENTS",
    detailsText:
      "Offline-first storage with SQLite, adaptive HLS video that picks the right resolution for the network, subject-wise PYQ tests with explanations, and a server pipeline that dubs lectures into regional languages.",
    awards: [
      { title: "50K+ Downloads", category: "Live on Google Play & App Store", year: "2026" },
      { title: "4.0★ Rating", category: "121 Google Play reviews", year: "2026" },
    ],
    liveUrl: "https://play.google.com/store/apps/details?id=com.vforias",
    links: [
      { label: "PLAY STORE", url: "https://play.google.com/store/apps/details?id=com.vforias" },
      { label: "APP STORE", url: "https://apps.apple.com/in/app/v-for-ias/id6756027818" },
    ],
    figTags: ["REACT NATIVE", "SQLITE", "MIND MAPS", "PLAY STORE & APP STORE"],
    figs: ["FIG 01 // HOME & CINEMATIC VIDEOS", "FIG 02 // UPSC PYQ PRACTICE", "FIG 03 // MIND MAP NAVIGATION", "FIG 04 // TABLE NOTES & QUIZZES"],
    pages: [["PAGE 01 // STUDY FLOW", "MOBILE"], ["PAGE 02 // CONTENT LIBRARY", "OFFLINE"]],
    nextProject: { id: "urbanshelter", title: "URBAN SHELTER", category: "Video-First Property Platform", image: "/project/urbanshelter.jpg", link: "/project/urbanshelter" },
  },
  urbanshelter: {
    id: "urbanshelter",
    title: "URBAN SHELTER",
    subtitle: "India's Video-Only Property Platform",
    date: "JAN 2026",
    services: [
      "React Native (Expo) iOS & Android App",
      "React Web Platform",
      "HLS Video Tours via BunnyCDN",
      "Map & Location-Based Search",
      "Saved Searches, Filters & Likes",
      "Google & Apple Sign-In",
      "Razorpay Payments & Subscriptions",
      "Co-Worker (Agent) Program & Earnings",
      "Property Enquiries via WhatsApp",
      "Push Notifications",
      "PDF Invoices & Wallet",
      "Node.js, MongoDB & BullMQ Backend",
      "OTA Updates & Store Releases",
    ],
    theProject:
      "UrbanShelter lets people buy, rent and sell homes across India through real walkthrough videos instead of static photos. I built the Android and iOS app and the web experience: video listings, map search, saved filters and the seller flow.",
    results: [
      { value: "100", suffix: "%", label: "Listings shown as video walkthroughs" },
      { value: "3", suffix: "", label: "Platforms shipped: Android, iOS & web" },
    ],
    challengeHeadline: "SEE THE HOME BEFORE YOU VISIT",
    challengeText:
      "Every listing is a video, so the app had to stream many tours smoothly on mobile data, keep feeds fast, and still make search by area, price and map feel instant.",
    visualStyleHeadline: "CLEAN, EDITORIAL, PREMIUM",
    visualStyleText:
      "A minimal black-and-white interface with serif headings lets the property videos do the talking. Curated collections like Ready Residences and Signature Views make browsing feel like a magazine.",
    detailsHeadline: "MAP, VIDEO & LEADS",
    detailsText:
      "Map view with price pins, saved searches and filters, Google and Apple sign-in, one-tap call and WhatsApp enquiries, Razorpay subscriptions, a co-worker program with earnings and rankings, a guided Share Your Home flow for sellers, and over-the-air updates for quick fixes.",
    awards: [
      { title: "Live on Google Play & App Store", category: "Android & iOS apps", year: "2026" },
      { title: "Live on the Web", category: "urbanshelter.in", year: "2026" },
    ],
    liveUrl: "https://urbanshelter.in/",
    links: [
      { label: "PLAY STORE", url: "https://play.google.com/store/apps/details?id=in.urbanshelter.app" },
      { label: "WEBSITE", url: "https://urbanshelter.in/" },
    ],
    figTags: ["IOS & ANDROID", "MAP SEARCH", "SELLER FLOW", "LIVE ON WEB"],
    figs: ["FIG 01 // VIDEO LISTINGS & MAP", "FIG 02 // MAP SEARCH & SAVED", "FIG 03 // SHARE YOUR HOME", "FIG 04 // BROWSE, MAP & DETAILS"],
    pages: [["PAGE 01 // DISCOVERY FLOW", "MOBILE"], ["PAGE 02 // SEARCH & SELL", "VIDEO"]],
    nextProject: { id: "perfumepalace", title: "PERFUME PALACE", category: "Luxury Fragrance Store", image: "/project/perfumepalace.jpg", link: "/project/perfumepalace" },
  },
  perfumepalace: {
    id: "perfumepalace",
    title: "PERFUME PALACE",
    subtitle: "Luxury Fragrance Shopping App",
    date: "MAY 2026",
    services: [
      "React Native App Development",
      "Shopify Storefront Integration",
      "Razorpay Checkout",
      "Push Notifications (FCM)",
      "Cart, Orders & Profiles",
      "Play Store & App Store Release",
    ],
    theProject:
      "Perfume Palace is a mobile store for authentic designer and niche fragrances. I built the Android and iOS app on top of the client's Shopify catalogue, with in-app Razorpay payments and push notifications for new arrivals.",
    results: [
      { value: "1", suffix: "K+", label: "Downloads on Google Play" },
      { value: "4.2", suffix: "★", label: "Average rating on Google Play" },
    ],
    challengeHeadline: "A LUXURY STORE IN YOUR POCKET",
    challengeText:
      "The app had to feel premium while staying in sync with a live Shopify store: products, prices, stock and orders, plus a smooth checkout that works with Indian payment methods.",
    visualStyleHeadline: "GOLD, GLASS & WHITE SPACE",
    visualStyleText:
      "Large product imagery, warm gold accents and calm typography give every bottle room to shine. Shop by category or by fragrance notes like woody, citrus or oriental.",
    detailsHeadline: "FROM DISCOVERY TO DELIVERY",
    detailsText:
      "Floating cart, savings banners, saved addresses, order history and rich push notifications that show the product image right in the alert.",
    awards: [
      { title: "1K+ Downloads", category: "Live on Google Play & App Store", year: "2026" },
      { title: "4.2★ Rating", category: "Google Play reviews", year: "2026" },
      { title: "iOS & Android", category: "One React Native codebase", year: "2026" },
    ],
    liveUrl: "https://play.google.com/store/apps/details?id=app.perfumepalace",
    links: [
      { label: "PLAY STORE", url: "https://play.google.com/store/apps/details?id=app.perfumepalace" },
      { label: "APP STORE", url: "https://apps.apple.com/in/app/perfume-palace/id6807450966" },
    ],
    figTags: ["REACT NATIVE", "SHOPIFY", "FCM PUSH", "PLAY STORE & APP STORE"],
    figs: ["FIG 01 // HOME & CATEGORIES", "FIG 02 // CART & PROFILE", "FIG 03 // NEW-ARRIVAL ALERTS", "FIG 04 // SHOP BY NOTES"],
    pages: [["PAGE 01 // SHOPPING FLOW", "SHOPIFY"], ["PAGE 02 // CART & ALERTS", "RAZORPAY"]],
    nextProject: { id: "squeako", title: "SQUEAKO", category: "Team Chat & Video Calls", image: "/project/squeako.jpg", link: "/project/squeako" },
  },
  squeako: {
    id: "squeako",
    title: "SQUEAKO",
    subtitle: "Real-Time Chat, Calls, Meetings & Tasks for Teams",
    date: "SEP 2025",
    services: [
      "React Native iOS & Android App",
      "Real-Time Messaging (Socket.IO)",
      "Video & Audio Calls (Agora)",
      "Native Call Screen (CallKeep)",
      "Group Chats & Reactions",
      "Photo & File Sharing",
      "Meetings & Recurring Schedules",
      "Task Management",
      "Multi-Workspace Support",
      "Profile & Status (Available, Busy, DND)",
      "Push Notifications",
      "Play Store & App Store Release",
    ],
    theProject:
      "Squeako is an all-in-one space for teams to chat one-on-one, run group conversations, make video and audio calls, schedule recurring meetings and manage tasks. I built the Android and iOS app on a real-time Socket.IO backend with Agora-powered calling.",
    results: [
      { value: "4.5", suffix: "★", label: "Average rating on Google Play" },
      { value: "50", suffix: "+", label: "Downloads on Google Play" },
    ],
    challengeHeadline: "INSTANT, EVERY TIME",
    challengeText:
      "Chat only works if it feels instant. Messages, reactions, files, incoming calls and meeting reminders had to arrive in real time across devices, and stay separated per workspace for teams working with many clients.",
    visualStyleHeadline: "FRIENDLY & FOCUSED",
    visualStyleText:
      "A bright blue and white interface keeps conversations easy to scan, with quick actions for calls, files and meetings always one tap away.",
    detailsHeadline: "MORE THAN MESSAGING",
    detailsText:
      "HD video and audio calls with a native incoming-call screen, group chats, recurring daily, weekly or monthly meetings with reminders, upcoming-meetings view with quick join, task handling and Available, Busy or DND status.",
    awards: [
      { title: "4.5★ Rating", category: "Live on Google Play & App Store", year: "2026" },
      { title: "Video & Audio Calls", category: "iOS & Android", year: "2026" },
    ],
    liveUrl: "https://play.google.com/store/apps/details?id=com.squeako.mobileappchat",
    links: [
      { label: "PLAY STORE", url: "https://play.google.com/store/apps/details?id=com.squeako.mobileappchat" },
      { label: "APP STORE", url: "https://apps.apple.com/in/app/squeako/id6755061813" },
    ],
    figTags: ["REACT NATIVE", "SOCKET.IO", "VIDEO & AUDIO CALLS", "PLAY STORE & APP STORE"],
    figs: ["FIG 01 // CHAT & TASKS", "FIG 02 // STAY CONNECTED", "FIG 03 // TASK HANDLING", "FIG 04 // TEAM COMMUNICATION"],
    pages: [["PAGE 01 // MESSAGING FLOW", "REAL-TIME"], ["PAGE 02 // MEETINGS & TASKS", "SOCKET.IO"]],
    nextProject: { id: "goodbelly", title: "GOODBELLY", category: "Healthy Food Ordering", image: "/project/goodbelly.jpg", link: "/project/goodbelly" },
  },
  goodbelly: {
    id: "goodbelly",
    title: "GOODBELLY",
    subtitle: "Healthy Food Ordering & Nutrition Consults",
    date: "OCT 2025",
    services: [
      "React Native (Expo) App",
      "React Web App",
      "Food Ordering & Tracking",
      "Dietitian Consultations",
      "PayU Payments",
      "Android & iOS Release",
    ],
    theProject:
      "GoodBelly brings verified healthy restaurants and qualified dietitians into one place. Users order nutritious meals, track deliveries and book nutrition consultations. I worked on the Android and iOS app and the web experience.",
    results: [
      { value: "5.0", suffix: "★", label: "Average rating on Google Play" },
      { value: "100", suffix: "+", label: "Downloads on Google Play" },
    ],
    challengeHeadline: "HEALTHY FOOD, ZERO FRICTION",
    challengeText:
      "Healthy eating needs to be as easy as ordering junk food. The app had to combine kitchens, meal goals, ingredients, delivery tracking and expert consultations without feeling crowded.",
    visualStyleHeadline: "FRESH & EARTHY",
    visualStyleText:
      "Sage green, natural textures and real food photography give GoodBelly a warm, trustworthy feel. Meals are grouped by goal: pre-workout, post-workout, lunch, snacks and healthier cheat meals.",
    detailsHeadline: "SMART FILTERS",
    detailsText:
      "Veg Mode, browse by kitchen or by ingredient, saved favourites, real-time order tracking and in-app booking with dietitians.",
    awards: [
      { title: "5.0★ Rating", category: "Live on Google Play & App Store", year: "2026" },
      { title: "iOS, Android & Web", category: "goodbelly.in", year: "2026" },
    ],
    liveUrl: "https://www.goodbelly.in/",
    links: [
      { label: "PLAY STORE", url: "https://play.google.com/store/apps/details?id=com.goodbelly.app" },
      { label: "APP STORE", url: "https://apps.apple.com/in/app/goodbelly/id6763503209" },
      { label: "WEBSITE", url: "https://www.goodbelly.in/" },
    ],
    figTags: ["IOS & ANDROID APP", "REACT WEB", "EXPO", "LIVE ON WEB"],
    figs: ["FIG 01 // VEG MODE", "FIG 02 // PRODUCTS BY INGREDIENT", "FIG 03 // EXPLORE HEALTHY MEALS", "FIG 04 // WEB & APP"],
    pages: [["PAGE 01 // ORDERING FLOW", "WEB"], ["PAGE 02 // CONSULT AN EXPERT", "APP"]],
    nextProject: { id: "advio", title: "ADVIO", category: "Home-Chef Marketplace", image: "/project/advio.jpg", link: "/project/advio" },
  },
  advio: {
    id: "advio",
    title: "ADVIO",
    subtitle: "Community Marketplace for Home Chefs",
    date: "2026",
    services: [
      "React Web Platform (Tailwind CSS)",
      "React Native (Expo) Mobile App",
      "4 Role Dashboards: Customer, Home Chef, Cloud Kitchen, Advisor",
      "Kitchen Menus, Availability & Delivery Slots",
      "Cart, Checkout & PhonePe Payments",
      "Order Tracking & Shiprocket Delivery",
      "Subscriptions & Custom Plans",
      "Advisor Leads, Customers & Portfolio",
      "Ratings, Reviews & Referrals",
      "Events, Blogs & Community",
      "Real-Time Updates (Socket.IO)",
      "Push & Web Notifications",
      "Node.js, Prisma (MariaDB) & BullMQ Backend",
    ],
    theProject:
      "Advio Connect is India's community for ambitious homemakers. It connects people looking for authentic home-made food with home chefs, cloud kitchens and trusted service providers nearby. I built the web platform and its React Native mobile app.",
    results: [
      { value: "2.5", suffix: "K+", label: "Kitchens on the platform" },
      { value: "50", suffix: "K+", label: "Customers on the platform" },
    ],
    challengeHeadline: "FOUR AUDIENCES, ONE PLATFORM",
    challengeText:
      "Advio serves customers, home cooks, cloud kitchens and advisors at once. Each needed a clear path, from ordering food to starting a kitchen, without the site feeling complicated.",
    visualStyleHeadline: "WARM & VIBRANT",
    visualStyleText:
      "Purple-to-pink gradients, friendly rounded cards and real photos of home chefs create a welcoming, community feel.",
    detailsHeadline: "BUILT ON TRUST",
    detailsText:
      "Location-based kitchens near you, delivery slots and live order tracking with Shiprocket, subscriptions and custom plans, ratings and referrals, an advisor dashboard for leads and customers, and secure PhonePe checkout.",
    awards: [
      { title: "Live on the Web", category: "advio.co.in", year: "2026" },
      { title: "PhonePe Checkout", category: "Secure payments", year: "2026" },
    ],
    liveUrl: "https://advio.co.in/",
    links: [
      { label: "WEBSITE", url: "https://advio.co.in/" },
    ],
    figTags: ["REACT", "TAILWIND CSS", "MOBILE WEB", "LIVE ON WEB"],
    figs: ["FIG 01 // PLATFORM STATS", "FIG 02 // BUILT ON TRUST", "FIG 03 // MOBILE HOME", "FIG 04 // HOMEPAGE"],
    pages: [["PAGE 01 // YOUR JOURNEY", "WEB"], ["PAGE 02 // TRUST & TRANSPARENCY", "RESPONSIVE"]],
    nextProject: { id: "filesign", title: "FILESIGN", category: "Document Scanner & e-Sign", image: "/project/filesign.jpg", link: "/project/filesign" },
  },
  filesign: {
    id: "filesign",
    title: "FILESIGN",
    subtitle: "Document Scanner, e-Signature & Stamps",
    date: "NOV 2025",
    services: [
      "Android (Kotlin) & iOS Apps",
      "Spring Boot Backend",
      "PDF Scanning & Editing",
      "Digital Signatures",
      "Custom Stamp Creator",
      "Cloud Storage (Cloudinary)",
    ],
    theProject:
      "FileSign turns a phone into a portable scanner and signing station. Users scan documents to PDF, sign with a finger or stylus, apply custom company stamps and share them securely.",
    results: [
      { value: "4", suffix: "", label: "Core tools: scan, sign, stamp & edit" },
      { value: "2", suffix: "", label: "Platforms: Android & iOS" },
    ],
    challengeHeadline: "OFFICIAL PAPERWORK, ON THE GO",
    challengeText:
      "Signing a document usually means printing, signing and scanning again. FileSign had to make that one smooth flow on a phone, with results that look professional and official.",
    visualStyleHeadline: "PROFESSIONAL & TRUSTWORTHY",
    visualStyleText:
      "A deep navy palette and simple card dashboard keep documents organised by status: drafts, completed, received and sent.",
    detailsHeadline: "SIGN, STAMP, SHARE",
    detailsText:
      "Type, draw, upload or photograph a signature; design round or rectangular stamps with your company name; annotate PDFs with text and dates before sharing.",
    awards: [
      { title: "Live on Google Play & App Store", category: "Android & iOS apps", year: "2026" },
      { title: "Scan · Sign · Stamp", category: "All-in-one documents", year: "2026" },
    ],
    liveUrl: "https://play.google.com/store/apps/details?id=com.probey.filesign",
    links: [
      { label: "PLAY STORE", url: "https://play.google.com/store/apps/details?id=com.probey.filesign" },
      { label: "APP STORE", url: "https://apps.apple.com/in/app/filesign/id6759828394" },
    ],
    figTags: ["KOTLIN", "E-SIGN", "SPRING BOOT", "PLAY STORE & APP STORE"],
    figs: ["FIG 01 // DASHBOARD & STAMPS", "FIG 02 // SIGNATURE CREATOR", "FIG 03 // SPLASH", "FIG 04 // STAMP & SIGN FLOW"],
    pages: [["PAGE 01 // DOCUMENT FLOW", "PDF"], ["PAGE 02 // SIGN & STAMP", "E-SIGN"]],
    nextProject: { id: "vforias", title: "VFORIAS", category: "UPSC Learning App", image: "/project/vforias.jpg", link: "/project/vforias" },
  },
};

export default function ProjectDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  // Load project based on URL param, fallback to Slingshot
  const projectKey = id && CASE_STUDIES[id] ? id : "vforias";
  const project = CASE_STUDIES[projectKey];
  const media = (name) => `/project/${project.id}/${name}.jpg`;

  // Parallax scroll hooks
  const containerRef = useRef(null);
  const galleryRef = useRef(null);
  const parallaxScreenRef = useRef(null);

  // Parallax for gallery columns
  const { scrollYProgress: galleryProgress } = useScroll({
    target: galleryRef,
    offset: ["start end", "end start"],
  });
  const leftColY = useTransform(galleryProgress, [0, 1], ["0%", "-8%"]);
  const rightColY = useTransform(galleryProgress, [0, 1], ["6%", "-14%"]);

  // Parallax for floating mobile screens
  const { scrollYProgress: mobileProgress } = useScroll({
    target: parallaxScreenRef,
    offset: ["start end", "end start"],
  });
  const mobile1Y = useTransform(mobileProgress, [0, 1], ["15%", "-25%"]);
  const mobile2Y = useTransform(mobileProgress, [0, 1], ["30%", "-15%"]);

  // Smooth spring physics for parallax
  const smoothLeftY = useSpring(leftColY, { stiffness: 90, damping: 20 });
  const smoothRightY = useSpring(rightColY, { stiffness: 90, damping: 20 });
  const smoothMobile1Y = useSpring(mobile1Y, { stiffness: 80, damping: 22 });
  const smoothMobile2Y = useSpring(mobile2Y, { stiffness: 80, damping: 22 });

  return (
    <div
      ref={containerRef}
      className="relative w-full bg-[#09090b] text-white selection:bg-white selection:text-black overflow-hidden font-sans"
    >
      {/* ═══════════════════════════════════════════════════════════════════════════
          01. BREADCRUMBS & TOP BAR (#breadcrumb)
          Matches exact Buzzworthy Breadcrumb: Buzzworthy / Work / Project + Date + Control
          ═══════════════════════════════════════════════════════════════════════════ */}
      <nav
        aria-label="Breadcrumb"
        className="w-full max-w-[1360px] 2xl:max-w-[1440px] mx-auto pt-[88px] sm:pt-[100px] lg:pt-8 px-4 sm:px-8 lg:pl-[200px] min-[1700px]:pl-8 flex items-center justify-between text-[11px] sm:text-xs font-mono uppercase tracking-[0.2em] text-zinc-400 select-none"
      >
        {/* Left: Breadcrumbs with Hexagonal Separator Glyphs */}
        <div className="flex items-center gap-2.5 sm:gap-3 flex-wrap">
          <Link
            to="/"
            className="hover:text-white transition-colors duration-200 cursor-pointer text-zinc-400"
          >
            ABHISHEK
          </Link>
          <svg width="8" height="9" viewBox="0 0 10 11" fill="none" className="shrink-0 text-zinc-600">
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M10 8.12543L5 11L-2.25534e-07 8.12543L2.3356e-07 2.87401L5 2.18537e-07L10 2.87401L10 8.12543Z"
              fill="currentColor"
            />
          </svg>
          <Link
            to="/#work"
            className="hover:text-white transition-colors duration-200 cursor-pointer text-zinc-400"
          >
            WORK
          </Link>
          <svg width="8" height="9" viewBox="0 0 10 11" fill="none" className="shrink-0 text-zinc-600">
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M10 8.12543L5 11L-2.25534e-07 8.12543L2.3356e-07 2.87401L5 2.18537e-07L10 2.87401L10 8.12543Z"
              fill="currentColor"
            />
          </svg>
          <span className="text-white font-bold flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#ef4444]" />
            {project.title}
          </span>
        </div>

        {/* Center: Monospace Project Date */}
        <div className="hidden md:flex items-center gap-2 text-zinc-400 font-mono tracking-[0.25em]">
          <span>{project.date}</span>
        </div>

        {/* Right: Spacer for fixed BuzzworthyTVFrame Menu button */}
        <div className="w-11 h-11 shrink-0" aria-hidden="true" />
      </nav>

      {/* ═══════════════════════════════════════════════════════════════════════════
          02. HERO SECTION (#hero)
          Exact Buzzworthy Hero: Giant bs-240 Headline + Masked Split Entry + Scroll Prompt
          ═══════════════════════════════════════════════════════════════════════════ */}
      <section
        id="hero"
        className="w-full max-w-[1360px] 2xl:max-w-[1440px] mx-auto min-h-[58vh] sm:min-h-[82vh] flex flex-col justify-between items-center px-4 sm:px-8 pt-6 sm:pt-20 pb-8 sm:pb-10 select-none"
      >
        {/* Invisible spacer for vertical balance */}
        <div className="w-full flex justify-between items-center text-xs font-mono uppercase tracking-[0.2em] text-zinc-500">
          <span className="hidden sm:inline">PROJECT ARCHIVE // {project.id}</span>
          <span className="w-full sm:w-auto text-center sm:text-right text-[11px] sm:text-xs leading-relaxed text-zinc-400 sm:text-zinc-500">{project.subtitle}</span>
        </div>

        {/* Monumental Condensed Headline with Masked Split Reveal */}
        <div className="w-full overflow-hidden my-auto py-4 text-center">
          <motion.h1
            initial={{ y: "115%", opacity: 0 }}
            animate={{ y: "0%", opacity: 1 }}
            transition={{
              duration: 1.1,
              ease: [0.19, 1, 0.22, 1],
              delay: 0.1,
            }}
            className="font-buzzworthy text-[15vw] sm:text-[14vw] md:text-[13vw] lg:text-[12.5vw] uppercase text-white leading-[0.88] tracking-tight will-change-transform"
          >
            {project.title}
          </motion.h1>
        </div>

        {/* Bottom Hero Metadata & Scroll Prompt */}
        <div className="w-full flex items-center justify-between text-xs font-mono uppercase tracking-[0.25em] text-zinc-400">
          <span className="text-[11px] sm:text-xs">{project.date}</span>
          <a
            href="#workIntro"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector("#workIntro")?.scrollIntoView({ behavior: "smooth" });
            }}
            className="flex items-center gap-2 hover:text-white transition-colors group cursor-pointer"
          >
            <span className="underline-offset-4 group-hover:underline">SCROLL FOR DETAILS</span>
            <motion.span
              animate={{ y: [0, 4, 0] }}
              transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
            >
              <ArrowDown className="w-3.5 h-3.5 stroke-[2.5]" />
            </motion.span>
          </a>
          <span className="hidden sm:block">CASE STUDY</span>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════════════
          03. ANIMATED LINE DIVIDER 1
          ═══════════════════════════════════════════════════════════════════════════ */}
      <div className="w-full max-w-[1360px] 2xl:max-w-[1440px] mx-auto px-4 sm:px-8">
        <BuzzworthyLineAnim />
      </div>

      {/* ═══════════════════════════════════════════════════════════════════════════
          04. WORK INTRO SECTION (#workIntro)
          Asymmetrical 2-Column: Left = Services list, Right = The Project + Results (30%, 279%)
          ═══════════════════════════════════════════════════════════════════════════ */}
      <section
        id="workIntro"
        className="w-full max-w-[1360px] 2xl:max-w-[1440px] mx-auto px-4 sm:px-8 py-8 sm:py-16"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column (4 cols): Services List */}
          <aside className="lg:col-span-4 flex flex-col items-start select-none">
            <BuzzworthySectionTag label="SERVICES" className="mb-6 sm:mb-8" />
            <ul className="flex flex-col gap-3 sm:gap-4 w-full">
              {project.services.map((service, idx) => (
                <li
                  key={idx}
                  className="group flex items-center justify-between py-2 border-b border-white/10 text-sm sm:text-base text-zinc-300 hover:text-white transition-colors duration-200"
                >
                  <span className="font-display font-normal">{service}</span>
                  <span className="w-1.5 h-1.5 rounded-full bg-zinc-600 group-hover:bg-[#ef4444] transition-colors" />
                </li>
              ))}
            </ul>
          </aside>

          {/* Right Column (8 cols): The Project Editorial Statement & Results */}
          <div className="lg:col-span-8 flex flex-col justify-between">
            {/* The Project Headline & Narrative */}
            <div>
              <BuzzworthySectionTag label="THE PROJECT" className="mb-4 sm:mb-6" />
              <p className="font-display text-lg leading-relaxed sm:text-3xl md:text-4xl text-white font-light sm:leading-[1.25] tracking-tight">
                {project.theProject}
              </p>
            </div>

            {/* Results Counters */}
            <div className="mt-14 sm:mt-20 pt-8 border-t border-white/10">
              <BuzzworthySectionTag label="RESULTS" className="mb-6 sm:mb-8" />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 sm:gap-12">
                {project.results.map((result, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: idx * 0.15, ease: [0.19, 1, 0.22, 1] }}
                    className="flex flex-col"
                  >
                    <div className="flex items-baseline gap-1 font-buzzworthy text-6xl sm:text-7xl lg:text-8xl text-white leading-none">
                      <span>{result.value}</span>
                      <small className="text-3xl sm:text-4xl text-[#ef4444] font-mono">{result.suffix}</small>
                    </div>
                    <span className="mt-3 font-mono text-xs uppercase tracking-widest text-zinc-400 max-w-xs leading-relaxed">
                      {result.label}
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════════════
          05. ANIMATED LINE DIVIDER 2
          ═══════════════════════════════════════════════════════════════════════════ */}
      <div className="w-full max-w-[1360px] 2xl:max-w-[1440px] mx-auto px-4 sm:px-8">
        <BuzzworthyLineAnim />
      </div>

      {/* ═══════════════════════════════════════════════════════════════════════════
          06. ASYMMETRICAL PROJECT GALLERY (#project-gallery)
          Staggered 2-column image stream with differential vertical parallax scroll
          ═══════════════════════════════════════════════════════════════════════════ */}
      <section
        id="project-gallery"
        ref={galleryRef}
        className="w-full max-w-[1360px] 2xl:max-w-[1440px] mx-auto px-4 sm:px-8 py-8 sm:py-20 relative select-none"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 items-start">
          {/* Left Column (6 cols): Parallax Stream 1 */}
          <motion.div style={{ y: smoothLeftY }} className="lg:col-span-6 flex flex-col gap-8 sm:gap-16">
            {/* Gallery Image 1: Studio Set Cinematography */}
            <div className="group relative rounded-2xl sm:rounded-3xl overflow-hidden border border-white/10 bg-[#121216] shadow-[0_20px_50px_rgba(0,0,0,0.6)]">
              <div className="aspect-[4/3] w-full overflow-hidden">
                <img
                  src={media("g1")}
                  alt={`${project.title} screen 1`}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-[cubic-bezier(0.19,1,0.22,1)]"
                />
              </div>
              <div className="p-4 sm:p-5 flex items-center justify-between text-xs font-mono uppercase tracking-widest text-zinc-400 border-t border-white/10 bg-[#0d0d11]">
                <span>{project.figs[0]}</span>
                <span className="text-zinc-600">{project.figTags[0]}</span>
              </div>
            </div>

            {/* Gallery Image 2: Audio Mixing Console & Waveform */}
            <div className="group relative rounded-2xl sm:rounded-3xl overflow-hidden border border-white/10 bg-[#121216] shadow-[0_20px_50px_rgba(0,0,0,0.6)]">
              <div className="aspect-[4/3] w-full overflow-hidden">
                <img
                  src={media("g2")}
                  alt={`${project.title} screen 2`}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-[cubic-bezier(0.19,1,0.22,1)]"
                />
              </div>
              <div className="p-4 sm:p-5 flex items-center justify-between text-xs font-mono uppercase tracking-widest text-zinc-400 border-t border-white/10 bg-[#0d0d11]">
                <span>{project.figs[1]}</span>
                <span className="text-zinc-600">{project.figTags[1]}</span>
              </div>
            </div>
          </motion.div>

          {/* Right Column (6 cols): Parallax Stream 2 (Offset downward) */}
          <motion.div style={{ y: smoothRightY }} className="lg:col-span-6 flex flex-col gap-8 sm:gap-16 lg:mt-24">
            {/* Gallery Image 3: Director with Viewfinder */}
            <div className="group relative rounded-2xl sm:rounded-3xl overflow-hidden border border-white/10 bg-[#121216] shadow-[0_20px_50px_rgba(0,0,0,0.6)]">
              <div className="aspect-[3/4] w-full overflow-hidden">
                <img
                  src={media("g3")}
                  alt={`${project.title} screen 3`}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-[cubic-bezier(0.19,1,0.22,1)]"
                />
              </div>
              <div className="p-4 sm:p-5 flex items-center justify-between text-xs font-mono uppercase tracking-widest text-zinc-400 border-t border-white/10 bg-[#0d0d11]">
                <span>{project.figs[2]}</span>
                <span className="text-zinc-600">{project.figTags[2]}</span>
              </div>
            </div>

            {/* Gallery Image 4: High-Tech Web Application UI */}
            <div className="group relative rounded-2xl sm:rounded-3xl overflow-hidden border border-white/10 bg-[#121216] shadow-[0_20px_50px_rgba(0,0,0,0.6)]">
              <div className="aspect-[16/9] w-full overflow-hidden">
                <img
                  src={media("g4")}
                  alt={`${project.title} overview`}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-[cubic-bezier(0.19,1,0.22,1)]"
                />
              </div>
              <div className="p-4 sm:p-5 flex items-center justify-between text-xs font-mono uppercase tracking-widest text-zinc-400 border-t border-white/10 bg-[#0d0d11]">
                <span>{project.figs[3]}</span>
                <span className="text-[#ef4444]">{project.figTags[3]}</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* ── Editorial Challenge Callout Box (FUSING TECH WITH HUMANITY) ── */}
        <div className="mt-12 sm:mt-32 max-w-5xl mx-auto border-t border-white/10 pt-12 sm:pt-16">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: [0.19, 1, 0.22, 1] }}
            className="font-buzzworthy text-4xl sm:text-6xl md:text-7xl lg:text-8xl uppercase text-white leading-[0.92] tracking-tight mb-8 sm:mb-12"
          >
            {project.challengeHeadline}
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-10 items-start">
            <div className="md:col-span-4">
              <BuzzworthySectionTag label="CHALLENGE" />
            </div>
            <div className="md:col-span-8">
              <p className="font-display text-base sm:text-lg lg:text-xl text-zinc-300 font-light leading-relaxed">
                {project.challengeText}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════════════
          07. PARALLAX SCREEN & FLOATING MOBILE SHOWCASES (screen-double-mobile)
          Cinematic background vista with centered MacBook bezel and staggered mobile phones
          ═══════════════════════════════════════════════════════════════════════════ */}
      <section
        ref={parallaxScreenRef}
        className="relative w-full py-12 sm:py-32 overflow-hidden my-6 sm:my-12 select-none"
      >
        {/* Full-Bleed Parallax Cinematic Background */}
        <div className="absolute inset-0 z-0 overflow-hidden">
          <img
            src={media("bg")}
            alt={`${project.title} showcase`}
            className="w-full h-full object-cover object-center opacity-30 brightness-75 scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#09090b] via-transparent to-[#09090b]" />
        </div>

        <div className="relative z-10 max-w-[1360px] 2xl:max-w-[1440px] mx-auto px-4 sm:px-8">
          {/* Main Desktop Browser Mockup Frame */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 1.0, ease: [0.19, 1, 0.22, 1] }}
            className="w-full max-w-5xl mx-auto rounded-2xl sm:rounded-3xl overflow-hidden border border-white/20 bg-[#141418] shadow-[0_30px_90px_rgba(0,0,0,0.8)] backdrop-blur-xl"
          >
            {/* Top Browser Control Bar */}
            <div className="flex items-center justify-between px-4 sm:px-6 py-3 border-b border-white/10 bg-[#0d0d11]">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-white/20" />
                <span className="w-3 h-3 rounded-full bg-white/20" />
                <span className="w-3 h-3 rounded-full bg-white/20" />
              </div>
              <div className="px-6 py-1 rounded-full bg-black/50 border border-white/10 text-[11px] font-mono tracking-widest text-zinc-400">
                {project.liveUrl.replace(/^https?:\/\//, "").replace(/\/$/, "")}
              </div>
              <div className="w-12 text-right">
                <span className="w-2 h-2 rounded-full bg-[#ef4444] inline-block" />
              </div>
            </div>

            {/* Desktop Screen Image */}
            <div className="w-full aspect-[16/9] overflow-hidden bg-black">
              <img
                src={media("screen")}
                alt={`${project.title} interface`}
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>

          {/* Floating Mobile Phone Mockups drifting at differential speeds */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center mt-12 sm:mt-16">
            {/* Mobile Phone 1 */}
            <motion.div
              style={{ y: smoothMobile1Y }}
              className="md:col-span-5 md:col-start-2 w-full max-w-[280px] sm:max-w-[320px] mx-auto rounded-[38px] p-2.5 bg-[#18181c] border border-white/20 shadow-[0_25px_60px_rgba(0,0,0,0.85)] will-change-transform"
            >
              <div className="rounded-[30px] overflow-hidden bg-black aspect-[9/16] relative border border-white/10">
                <img
                  src={media("m1")}
                  alt={`${project.title} mobile screen`}
                  className="w-full h-full object-cover"
                />
              </div>
            </motion.div>

            {/* Mobile Phone 2 (Offset Parallax) */}
            <motion.div
              style={{ y: smoothMobile2Y }}
              className="md:col-span-5 md:col-start-7 w-full max-w-[280px] sm:max-w-[320px] mx-auto rounded-[38px] p-2.5 bg-[#18181c] border border-white/20 shadow-[0_25px_60px_rgba(0,0,0,0.85)] will-change-transform"
            >
              <div className="rounded-[30px] overflow-hidden bg-black aspect-[9/16] relative border border-white/10">
                <img
                  src={media("m2")}
                  alt={`${project.title} mobile screen 2`}
                  className="w-full h-full object-cover scale-105"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════════════
          08. BIG PAGE SHOWCASE & EDITORIAL CALLOUT (big-page-wrap)
          "GUIDED BY SPACE & LIGHT" + Visual Style Narrative
          ═══════════════════════════════════════════════════════════════════════════ */}
      <section className="w-full max-w-[1360px] 2xl:max-w-[1440px] mx-auto px-4 sm:px-8 py-10 sm:py-24 select-none">
        <div className="max-w-5xl mx-auto mb-16 sm:mb-24">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: [0.19, 1, 0.22, 1] }}
            className="font-buzzworthy text-4xl sm:text-6xl md:text-7xl lg:text-8xl uppercase text-white leading-[0.92] tracking-tight mb-8 sm:mb-12"
          >
            {project.visualStyleHeadline}
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-10 items-start">
            <div className="md:col-span-4">
              <BuzzworthySectionTag label="VISUAL STYLE" />
            </div>
            <div className="md:col-span-8">
              <p className="font-display text-base sm:text-lg lg:text-xl text-zinc-300 font-light leading-relaxed">
                {project.visualStyleText}
              </p>
            </div>
          </div>
        </div>

        {/* Dual Page Architecture Spread */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-10">
          <div className="rounded-2xl sm:rounded-3xl overflow-hidden border border-white/15 bg-[#121216] shadow-2xl">
            <div className="p-4 border-b border-white/10 bg-[#0d0d11] flex items-center justify-between text-xs font-mono tracking-widest text-zinc-400">
              <span>{project.pages[0][0]}</span>
              <span>{project.pages[0][1]}</span>
            </div>
            <div className="aspect-[16/10] overflow-hidden bg-black">
              <img
                src={media("p1")}
                alt={`${project.title} flow`}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="rounded-2xl sm:rounded-3xl overflow-hidden border border-white/15 bg-[#121216] shadow-2xl">
            <div className="p-4 border-b border-white/10 bg-[#0d0d11] flex items-center justify-between text-xs font-mono tracking-widest text-zinc-400">
              <span>{project.pages[1][0]}</span>
              <span>{project.pages[1][1]}</span>
            </div>
            <div className="aspect-[16/10] overflow-hidden bg-black">
              <img
                src={media("p2")}
                alt={`${project.title} features`}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════════════
          09. MOOD GALLERY & DETAILS SECTION (mood-gallery)
          "FEATURED ELEMENTS" + The Details Narrative
          ═══════════════════════════════════════════════════════════════════════════ */}
      <section className="w-full max-w-[1360px] 2xl:max-w-[1440px] mx-auto px-4 sm:px-8 py-10 sm:py-24 select-none">
        <div className="max-w-5xl mx-auto mb-16 sm:mb-20">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: [0.19, 1, 0.22, 1] }}
            className="font-buzzworthy text-4xl sm:text-6xl md:text-7xl lg:text-8xl uppercase text-white leading-[0.92] tracking-tight mb-8 sm:mb-12"
          >
            {project.detailsHeadline}
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-10 items-start">
            <div className="md:col-span-4">
              <BuzzworthySectionTag label="THE DETAILS" />
            </div>
            <div className="md:col-span-8">
              <p className="font-display text-base sm:text-lg lg:text-xl text-zinc-300 font-light leading-relaxed">
                {project.detailsText}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════════════
          10. AWARDS & RECOGNITIONS SECTION (work-results)
          Framed between animated lines with Awwwards ribbon glyph and circular "View Live" button
          ═══════════════════════════════════════════════════════════════════════════ */}
      <section className="w-full max-w-[1360px] 2xl:max-w-[1440px] mx-auto px-4 sm:px-8 my-12 sm:my-20 select-none">
        <BuzzworthyLineAnim />

        <div className="py-12 sm:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left: Giant Awards Title */}
          <div className="lg:col-span-5">
            <h3 className="font-buzzworthy text-3xl sm:text-5xl lg:text-6xl uppercase tracking-tight text-white leading-tight">
              MILESTONES &<br />HIGHLIGHTS
            </h3>
          </div>

          {/* Center: Award Glyphs & Labels */}
          <div className="lg:col-span-4 flex flex-col gap-6">
            {project.awards.map((award, idx) => (
              <div key={idx} className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-white/10 border border-white/20 flex items-center justify-center shrink-0">
                  <svg viewBox="0 0 27 25" fill="none" className="w-5 h-5 text-white">
                    <path
                      d="M16.2198 16.0396L8.10989 8.01978L16.2198 0H8.10989L0 8.01978L4.05494 12.0747L12.1648 20.0044L16.2198 16.0396Z"
                      fill="currentColor"
                    />
                    <path
                      d="M21.9868 12.0747L17.9319 8.01978L13.8769 4.05494L9.91209 8.01978L17.9319 16.0396L9.82198 24.0593H17.9319L21.9868 20.0945L26.0418 16.0396L21.9868 12.0747Z"
                      fill="currentColor"
                    />
                  </svg>
                </div>
                <div className="flex flex-col">
                  <span className="font-display font-medium text-base sm:text-lg text-white">
                    {award.title}
                  </span>
                  <span className="font-mono text-xs uppercase tracking-wider text-zinc-400">
                    {award.category} // {award.year}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Right: Circular Magnetic "View Live" Button */}
          <div className="lg:col-span-3 flex lg:justify-end">
            {/* One "view live" pill per platform: Play Store, App Store, Website */}
            <div className="flex flex-col items-start lg:items-end gap-3">
              {project.links.map((link) => (
                <a
                  key={link.label}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative inline-flex items-center gap-4 px-6 py-4 rounded-full bg-white text-black hover:bg-zinc-200 transition-all duration-300 shadow-[0_10px_35px_rgba(255,255,255,0.2)] hover:scale-105 active:scale-95"
                >
                  <span className="font-mono text-xs uppercase font-bold tracking-widest text-black">
                    {link.label}
                  </span>
                  <div className="w-7 h-7 rounded-full bg-black text-white flex items-center justify-center group-hover:rotate-45 transition-transform duration-300">
                    <ArrowUpRight className="w-4 h-4 stroke-[2.5]" />
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>

        <BuzzworthyLineAnim />
      </section>

      {/* ═══════════════════════════════════════════════════════════════════════════
          11. NEXT PROJECT TEASER (#work.next-project)
          Signature Buzzworthy Next Project Card with Wavy SVG, Hover-Expand & Link
          ═══════════════════════════════════════════════════════════════════════════ */}
      <section
        id="work"
        className="w-full max-w-[1360px] 2xl:max-w-[1440px] mx-auto px-4 sm:px-8 py-10 sm:py-24 select-none"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Column: Next Project Headline */}
          <div className="lg:col-span-5 flex flex-col items-start">
            <BuzzworthySectionTag label="NEXT PROJECT" className="mb-4 sm:mb-6" />
            <Link
              to={project.nextProject.link}
              className="font-buzzworthy text-5xl sm:text-7xl lg:text-8xl uppercase text-white hover:text-zinc-300 transition-colors duration-300 leading-none"
            >
              {project.nextProject.title}
            </Link>
            <p className="mt-4 font-mono text-xs uppercase tracking-widest text-zinc-400">
              {project.nextProject.category}
            </p>
          </div>

          {/* Right Column: Next Project Preview Card */}
          <div className="lg:col-span-7">
            <Link to={project.nextProject.link} className="group block relative">
              <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden border border-white/20 bg-[#121216] shadow-2xl">
                {/* Wavy SVG Contour line */}
                <div className="absolute top-0 inset-x-0 z-10 pointer-events-none opacity-80">
                  <svg viewBox="0 0 660 660" fill="none" className="w-full h-auto">
                    <path
                      d="M0 0.5C0 0.223858 0.223858 0 0.5 0H659.5C659.776 0 660 0.223858 660 0.5V0.5C660 0.776142 659.829 1 659.553 1C653.058 1 577.308 1 528 1C476.451 1 447.549 1 396 1C344.451 1 315.549 1 264 1C212.451 1 183.549 1 132 1C82.6923 1 6.94176 1 0.447341 1C0.171199 1 0 0.776142 0 0.5V0.5Z"
                      fill="#ffffff"
                    />
                  </svg>
                </div>

                <div className="aspect-[16/9] w-full overflow-hidden bg-black">
                  <img
                    src={project.nextProject.image}
                    alt={project.nextProject.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-[cubic-bezier(0.19,1,0.22,1)]"
                  />
                </div>

                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-end p-6 sm:p-8">
                  <div className="flex items-center justify-between w-full">
                    <span className="font-mono text-xs uppercase tracking-widest text-white/90">
                      EXPLORE CASE STUDY ↗
                    </span>
                    <div className="w-10 h-10 rounded-full bg-white text-black flex items-center justify-center group-hover:scale-110 transition-transform">
                      <ArrowUpRight className="w-5 h-5 stroke-[2.5]" />
                    </div>
                  </div>
                </div>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════════════
          12. SITE FOOTER (#footer)
          Buzzworthy Triad Footer with LET'S TALK, STUDIO, SERVICES, WORK
          ═══════════════════════════════════════════════════════════════════════════ */}
      <footer id="footer" className="w-full">
        <ContactSection />
      </footer>
    </div>
  );
}
