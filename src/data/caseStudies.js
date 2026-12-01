// Full case-study content for each project (detail pages + All Work page)
export const CASE_STUDIES = {
  inkludo: {
    id: "inkludo",
    title: "INKLUDO",
    subtitle: "Complete HRMS, Attendance & Payroll Software on One Login",
    date: "2026",
    services: [
      "Next.js Frontend Architecture",
      "Node.js & MongoDB Backend",
      "Redis Caching & Job Queues",
      "Dockerized Microservices & Nginx",
      "API Rate Limiting & RBAC Security",
      "Attendance, Leave, Shifts & Payroll Engine",
    ],
    theProject:
      "Inkludo is a complete HR operating system by Inkludo Soft — unifying attendance, leave, shifts, payroll, onboarding, documents, letters, and exits on a single login. From the morning punch to the monthly payslip, every workflow shares one real-time record.",
    results: [
      { value: "9.5", suffix: "K+", label: "Businesses supported across 25+ countries" },
      { value: "1", suffix: "M+", label: "Employee records architected to scale" },
    ],
    challengeHeadline: "ONE RECORD, EVERY HR WORKFLOW",
    challengeText:
      "HR teams often juggle disconnected tools for attendance, leave balances, shift rosters, and monthly payroll. The challenge was building a unified, audit-logged system where every punch, approval, and payslip stays in sync under heavy concurrent load.",
    visualStyleHeadline: "CLEAN, STRUCTURED, ENTERPRISE-READY",
    visualStyleText:
      "A crisp, high-clarity interface with role-based views, live attendance feeds, fast CSV imports, and one-click payroll runs designed for daily use by HR admins and employees alike.",
    detailsHeadline: "BUILT FOR SCALE & RELIABILITY",
    detailsText:
      "Powered by Next.js on the frontend and Node.js + MongoDB on the backend, with Redis for fast session/cache management, Docker containers behind Nginx, and strict API rate limiting to protect payroll and auth endpoints.",
    awards: [
      { title: "Complete HRMS", category: "Attendance · Leave · Payroll · Exits", year: "2026" },
      { title: "Single Source of Truth", category: "Audit Logged & Role-Based", year: "2026" },
    ],
    liveUrl: "https://inkludo.probeyservices.in/",
    links: [
      { label: "LIVE SOFTWARE", url: "https://inkludo.probeyservices.in/" },
    ],
    figTags: ["NEXT.JS", "NODE.JS", "MONGODB", "REDIS & DOCKER"],
    figs: ["FIG 01 // PUNCH-IN TO PAYSLIP", "FIG 02 // LIVE ATTENDANCE & SHIFTS", "FIG 03 // PAYROLL & COMPLIANCE", "FIG 04 // ONBOARDING & DOCUMENTS"],
    pages: [["PAGE 01 // HRMS CORE", "NEXT.JS"], ["PAGE 02 // PAYROLL ENGINE", "NODE.JS + REDIS"]],
    nextProject: { id: "probeyservices", title: "PROBEY SERVICES", category: "AI-First Software & Cloud Platform", image: "/project/probeyservices.jpg", link: "/project/probeyservices" },
  },
  probeyservices: {
    id: "probeyservices",
    title: "PROBEY SERVICES",
    subtitle: "AI-First Software & Cloud Architecture Platform",
    date: "2026",
    services: [
      "Next.js & React Web Application",
      "Node.js & Cloud Microservices",
      "Docker Containerization & Nginx",
      "Redis Caching & Rate Limiting",
      "Multi-Region Global Architecture",
      "High-Velocity Digital Product Delivery",
    ],
    theProject:
      "Probey Services partners with visionary founders and technology leaders to build production-grade AI agents, scalable cloud microservices, and high-velocity digital products across the US, UK, India, and APAC.",
    results: [
      { value: "4", suffix: "", label: "Global regions: US, UK, India & APAC" },
      { value: "8.4", suffix: "K+", label: "Founders & engineering leaders reached" },
    ],
    challengeHeadline: "WHERE INNOVATION MEETS DELIVERY",
    challengeText:
      "Enterprise clients need to see deep technical capability—spanning AI agents, cloud microservices, and compliance readiness (ISO, GDPR, HIPAA, SOC 2)—presented in a fast, responsive, zero-lag web experience.",
    visualStyleHeadline: "BOLD, ARCHITECTURAL, HIGH-VELOCITY",
    visualStyleText:
      "Editorial typography, structured service matrices, and crisp interactive sections showcase engineering depth across solutions, industries, and dedicated developer hiring.",
    detailsHeadline: "PRODUCTION-GRADE STACK",
    detailsText:
      "Engineered with Next.js and React for instant page transitions, backed by Node.js microservices, Dockerized deployments on Ubuntu/Nginx, Redis caching, and API rate limiting.",
    awards: [
      { title: "AI-First Architecture", category: "Cloud Microservices & AI Agents", year: "2026" },
      { title: "Live on the Web", category: "probeyservices.tech", year: "2026" },
    ],
    liveUrl: "https://probeyservices.tech/",
    links: [
      { label: "WEBSITE", url: "https://probeyservices.tech/" },
    ],
    figTags: ["NEXT.JS", "REACT", "DOCKER", "RATE LIMITING"],
    figs: ["FIG 01 // HERO & GLOBAL DELIVERY", "FIG 02 // SOLUTIONS & SERVICES", "FIG 03 // CLOUD ARCHITECTURE", "FIG 04 // ENTERPRISE WORKFLOW"],
    pages: [["PAGE 01 // PLATFORM", "NEXT.JS"], ["PAGE 02 // ARCHITECTURE", "CLOUD"]],
    nextProject: { id: "kbstravels", title: "KBS TRAVELS", category: "Flights, Hotels & Tour Booking", image: "/project/kbstravels.jpg", link: "/project/kbstravels" },
  },
  kbstravels: {
    id: "kbstravels",
    title: "KBS TRAVELS",
    subtitle: "Full Stack Travel Agency, Flights, Hotels & Visa Platform",
    date: "2026",
    services: [
      "React Web Application",
      "Node.js & MongoDB Backend",
      "Redis Caching for Fast Search",
      "Rate Limiting & API Security",
      "Multi-Language Support (EN, NL, JA, KO, ZH)",
      "Flights, Hotels, Packages & Visa Flows",
    ],
    theProject:
      "KBS Travels is a full-stack travel booking and tour management web application offering customized holiday packages, flight bookings, hotel reservations, and international visa services with multi-language support.",
    results: [
      { value: "5", suffix: "", label: "Supported languages for global travelers" },
      { value: "50", suffix: "+", label: "International destinations & visa guides" },
    ],
    challengeHeadline: "SEAMLESS TRAVEL PLANNING AT SCALE",
    challengeText:
      "Travelers search across dozens of destinations, flight options, hotel deals, and visa requirements simultaneously. The platform needed fast search responses, multi-language switching, and protected booking/enquiry endpoints.",
    visualStyleHeadline: "VIBRANT, CLEAR & CONVERSION-FOCUSED",
    visualStyleText:
      "Destination-driven cards, quick search filters for Thailand, Bali, Europe, USA, and Maldives tours, and instant WhatsApp & booking flows make trip planning effortless.",
    detailsHeadline: "FAST, CACHED & PROTECTED",
    detailsText:
      "Built with React on the frontend and Node.js + MongoDB on the backend, using Redis caching for instant destination lookups and rate limiting to prevent scraping and spam on enquiry APIs.",
    awards: [
      { title: "Live on the Web", category: "kbstravels.com", year: "2026" },
      { title: "Multi-Language", category: "English, Dutch, Japanese, Korean & Chinese", year: "2026" },
    ],
    liveUrl: "https://www.kbstravels.com/",
    links: [
      { label: "WEBSITE", url: "https://www.kbstravels.com/" },
    ],
    figTags: ["REACT", "NODE.JS", "MONGODB", "REDIS & RATE LIMITING"],
    figs: ["FIG 01 // HOLIDAY PACKAGES", "FIG 02 // FLIGHTS & HOTELS", "FIG 03 // VISA GUIDE", "FIG 04 // QUICK SEARCH"],
    pages: [["PAGE 01 // TRAVEL PORTAL", "REACT"], ["PAGE 02 // BOOKING ENGINE", "NODE.JS"]],
    nextProject: { id: "joborax", title: "JOBORA-X", category: "Full Stack Job Portal", image: "/project/joborax.jpg", link: "/project/joborax" },
  },
  joborax: {
    id: "joborax",
    title: "JOBORA-X",
    subtitle: "Personal Project — Full Stack Job Portal & Hiring Platform",
    date: "2026",
    services: [
      "React (Vite) Frontend",
      "Node.js & Express REST API",
      "MongoDB Database & Schema Design",
      "Docker Containerization",
      "API Rate Limiting & Auth",
      "PDF/Word Resume Upload & Company Management",
    ],
    theProject:
      "Jobora-X is a personal full-stack job portal and recruitment platform built by Anurag Rana. Recruiters can create companies, publish detailed roles with experience, skill, and education requirements, and candidates can search by location and apply with PDF or Word resumes.",
    results: [
      { value: "100", suffix: "%", label: "End-to-end full stack personal build" },
      { value: "2", suffix: "", label: "Core roles: Candidate & Recruiter" },
    ],
    challengeHeadline: "CLEAN HIRING WORKFLOWS, BUILT FROM SCRATCH",
    challengeText:
      "Building a complete hiring platform meant handling structured job postings, dynamic company creation, file-type validation for resumes and company logos, and protecting auth and application endpoints from abuse.",
    visualStyleHeadline: "FOCUSED, MODERN & INTUITIVE",
    visualStyleText:
      "A clean, form-validated dashboard interface that makes posting jobs, adding new companies, filtering by location, and tracking applications fast and friction-free.",
    detailsHeadline: "FULL BACKEND & FRONTEND",
    detailsText:
      "React + Vite frontend paired with a Node.js + MongoDB backend, Dockerized for consistent environments, with Redis-ready caching and rate limiting on login, job search, and application submission routes.",
    awards: [
      { title: "Personal Project", category: "Full Stack Job Portal", year: "2026" },
      { title: "Live on Netlify", category: "joborax.netlify.app", year: "2026" },
    ],
    liveUrl: "https://joborax.netlify.app/",
    links: [
      { label: "LIVE DEMO", url: "https://joborax.netlify.app/" },
    ],
    figTags: ["REACT", "NODE.JS", "MONGODB", "DOCKER & RATE LIMITING"],
    figs: ["FIG 01 // JOB DISCOVERY", "FIG 02 // COMPANY CREATION", "FIG 03 // RESUME UPLOAD FLOW", "FIG 04 // RECRUITER DASHBOARD"],
    pages: [["PAGE 01 // JOB PORTAL", "REACT"], ["PAGE 02 // HIRING API", "NODE.JS + MONGO"]],
    nextProject: { id: "inkludo", title: "INKLUDO", category: "Complete HRMS & Payroll Software", image: "/project/inkludo.jpg", link: "/project/inkludo" },
  },
};
