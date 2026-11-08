// Full case-study content for each project (detail pages + All Work page)
export const CASE_STUDIES = {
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
