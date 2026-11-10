// Tech stack shown in the "My Tech Stack" section (row 1 = frontend, row 2 = backend & tools).
// Badge stats are counted from the real projects in src/data/projects.js.
import {
  siReact, siExpo, siJavascript, siTypescript, siRedux, siTailwindcss, siBootstrap, siHtml5, siCss,
  siVite, siFirebase, siNodedotjs, siExpress, siSpringboot, siLaravel, siMysql, siPostgresql,
  siMongodb, siPrisma, siSqlite, siSocketdotio, siRedis, siDocker, siGithubactions, siDigitalocean,
  siCloudflare, siHostinger, siRazorpay, siPhonepe, siShopify, siAgora, siGit, siGithub, siJira,
  siKotlin, siOpenjdk, siApple, siJsonwebtokens, siCloudinary, siBunnydotnet, siGooglemaps,
  siWhatsapp, siGodaddy, siXcode, siAppstore, siGoogleplay, siPostman, siFigma,
} from "simple-icons";
import { CreditCard, Database, HardDrive, BellRing } from "lucide-react";

// fallback = icon component used when the brand has no logo in the icon set
const t = (id, name, icon, industry, stat, statLabel, fallback) => ({ id, name, icon, industry, stat, statLabel, fallback });

export const FRONTEND_STACK = [
  t("react-native", "React Native", siReact, "Mobile Framework", "6 APPS", "Shipped on iOS & Android"),
  t("react", "React", siReact, "Web UI Library", "4 SITES", "Including this portfolio"),
  t("expo", "Expo", siExpo, "Mobile Platform", "4 APPS", "EAS Build & OTA updates"),
  t("javascript", "JavaScript", siJavascript, "Language", "ES6+", "Every web & mobile project"),
  t("typescript", "TypeScript", siTypescript, "Language", "TYPED", "Safer, scalable code"),
  t("redux", "Redux", siRedux, "State Management", "2 APPS", "Redux Toolkit & Context API"),
  t("tailwind", "Tailwind CSS", siTailwindcss, "Styling", "3 SITES", "Urban Shelter, Advio & more"),
  t("bootstrap", "Bootstrap", siBootstrap, "Styling", "UI", "Responsive layouts"),
  t("html5", "HTML5", siHtml5, "Markup", "WEB", "Semantic, accessible pages"),
  t("css", "CSS3", siCss, "Styling", "WEB", "Animations & responsive design"),
  t("vite", "Vite", siVite, "Build Tool", "4 SITES", "Fast dev & builds"),
  t("firebase", "Firebase", siFirebase, "Push Notifications", "4 APPS", "FCM, APNs & Notifee"),
  t("kotlin", "Kotlin", siKotlin, "Android Native", "FILESIGN", "Native Android app"),
  t("watermelondb", "WatermelonDB", null, "Mobile Database", "OFFLINE", "Local-first sync", Database),
  t("mmkv", "MMKV", null, "Mobile Storage", "FAST", "Key-value storage", HardDrive),
  t("notifee", "Notifee", null, "Notifications", "RICH PUSH", "Images & actions in alerts", BellRing),
  t("apns", "APNs", siApple, "iOS Push", "iOS", "Apple Push Notification service"),
  t("googlemaps", "Google Maps", siGooglemaps, "Maps & Location", "2 APPS", "Urban Shelter & Advio"),
  t("figma", "Figma", siFigma, "Design Handoff", "UI", "Figma to pixel-perfect code"),
];

export const BACKEND_STACK = [
  t("nodejs", "Node.js", siNodedotjs, "Runtime", "4 APPS", "Squeako, GoodBelly, Advio & more"),
  t("java", "Java", siOpenjdk, "Language", "SPRING", "Spring Boot backends"),
  t("jwt", "JWT", siJsonwebtokens, "Authentication", "AUTH", "Secure token login"),
  t("express", "Express", siExpress, "API Framework", "4 APPS", "REST APIs & JWT auth"),
  t("springboot", "Spring Boot", siSpringboot, "Java Framework", "FILESIGN", "Java REST backend"),
  t("laravel", "Laravel", siLaravel, "PHP Framework", "VFORIAS", "APIs & video pipeline"),
  t("mysql", "MySQL", siMysql, "Database", "3 APPS", "Squeako, Advio & FileSign"),
  t("postgresql", "PostgreSQL", siPostgresql, "Database", "SQL", "Relational data modelling"),
  t("mongodb", "MongoDB", siMongodb, "Database", "2 APPS", "Urban Shelter & GoodBelly"),
  t("prisma", "Prisma", siPrisma, "ORM", "2 APPS", "Squeako & Advio"),
  t("sqlite", "SQLite", siSqlite, "Mobile Database", "OFFLINE", "Offline-first in VforIAS"),
  t("socketio", "Socket.IO", siSocketdotio, "Real-Time", "2 APPS", "Live chat & updates"),
  t("redis", "Redis", siRedis, "Queues & Cache", "BULLMQ", "Background jobs"),
  t("razorpay", "Razorpay", siRazorpay, "Payments", "2 APPS", "Urban Shelter & Perfume Palace"),
  t("phonepe", "PhonePe", siPhonepe, "Payments", "ADVIO", "UPI checkout"),
  t("payu", "PayU", null, "Payments", "GOODBELLY", "Secure checkout", CreditCard),
  t("shopify", "Shopify", siShopify, "E-Commerce", "PERFUME PALACE", "Storefront integration"),
  t("agora", "Agora", siAgora, "Video & Audio Calls", "SQUEAKO", "HD in-app calling"),
  t("whatsapp", "WhatsApp", siWhatsapp, "Messaging", "LEADS", "Urban Shelter enquiries"),
  t("cloudinary", "Cloudinary", siCloudinary, "Media Storage", "FILESIGN", "Document & image storage"),
  t("bunnycdn", "BunnyCDN", siBunnydotnet, "Video & Media CDN", "3 APPS", "VforIAS, Squeako & Urban Shelter"),
  t("docker", "Docker", siDocker, "DevOps", "BASIC", "Containerised services"),
  t("githubactions", "GitHub Actions", siGithubactions, "CI/CD", "CI/CD", "Automated deployments"),
  t("digitalocean", "DigitalOcean", siDigitalocean, "Hosting", "PROD", "Node.js backends & databases"),
  t("hostinger", "Hostinger", siHostinger, "Hosting", "PROD", "Websites & backends"),
  t("godaddy", "GoDaddy", siGodaddy, "Hosting & Domains", "PROD", "Node.js hosting & domains"),
  t("cloudflare", "Cloudflare", siCloudflare, "CDN & DNS", "CDN", "Fast, secure delivery"),
  t("git", "Git", siGit, "Version Control", "DAILY", "Branching & code reviews"),
  t("github", "GitHub", siGithub, "Code Hosting", "DAILY", "Repos, PRs & Actions"),
  t("jira", "Jira", siJira, "Project Tracking", "AGILE", "Scrum sprints"),
  t("postman", "Postman", siPostman, "API Testing", "APIs", "Testing & documenting APIs"),
  t("xcode", "Xcode", siXcode, "iOS Builds", "iOS", "Builds, signing & archives"),
  t("appstoreconnect", "App Store Connect", siAppstore, "iOS Releases", "6 APPS", "Published on the App Store"),
  t("playconsole", "Play Console", siGoogleplay, "Android Releases", "6 APPS", "Published on Google Play"),
];
