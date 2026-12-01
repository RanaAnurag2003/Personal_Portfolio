// Tech stack shown in the "My Tech Stack" section (row 1 = frontend, row 2 = backend & tools).
// Badge stats are counted from the real projects in src/data/projects.js.
import {
  siReact, siNextdotjs, siJavascript, siTypescript, siRedux, siTailwindcss, siBootstrap, siHtml5, siCss,
  siVite, siFirebase, siNodedotjs, siExpress, siSpringboot, siLaravel, siMysql, siPostgresql,
  siMongodb, siPrisma, siSqlite, siSocketdotio, siRedis, siDocker, siGithubactions, siDigitalocean,
  siCloudflare, siHostinger, siRazorpay, siPhonepe, siShopify, siAgora, siGit, siGithub, siJira,
  siOpenjdk, siJsonwebtokens, siCloudinary, siBunnydotnet, siGooglemaps,
  siWhatsapp, siGodaddy, siPostman, siFigma,
} from "simple-icons";
import { CreditCard, ShieldCheck } from "lucide-react";

// fallback = icon component used when the brand has no logo in the icon set
const t = (id, name, icon, industry, stat, statLabel, fallback) => ({ id, name, icon, industry, stat, statLabel, fallback });

export const FRONTEND_STACK = [
  t("react", "React", siReact, "Frontend Library", "4 APPS", "Inkludo, Probey, KBS & Jobora-X"),
  t("nextjs", "Next.js", siNextdotjs, "Full Stack Framework", "SSR + RSC", "Inkludo HRMS & Probey Services"),
  t("javascript", "JavaScript", siJavascript, "Language", "ES6+", "Every full stack project"),
  t("typescript", "TypeScript", siTypescript, "Language", "TYPED", "Safer, scalable code"),
  t("redux", "Redux", siRedux, "State Management", "APPS", "Redux Toolkit & Context API"),
  t("tailwind", "Tailwind CSS", siTailwindcss, "Styling", "UI", "Responsive design systems"),
  t("bootstrap", "Bootstrap", siBootstrap, "Styling", "UI", "Responsive layouts"),
  t("html5", "HTML5", siHtml5, "Markup", "WEB", "Semantic, accessible pages"),
  t("css", "CSS3", siCss, "Styling", "WEB", "Animations & responsive design"),
  t("vite", "Vite", siVite, "Build Tool", "FAST", "Jobora-X & modern SPA bundling"),
  t("firebase", "Firebase", siFirebase, "Realtime & Alerts", "CLOUD", "Auth, messaging & sync"),
  t("googlemaps", "Google Maps", siGooglemaps, "Maps & Location", "APIS", "Location search & geo"),
  t("figma", "Figma", siFigma, "Design Handoff", "UI", "Figma to pixel-perfect code"),
];

export const BACKEND_STACK = [
  t("nodejs", "Node.js", siNodedotjs, "Runtime", "4 APPS", "Inkludo, Probey, KBS & Jobora-X"),
  t("java", "Java", siOpenjdk, "Language", "SPRING", "Spring Boot backends"),
  t("jwt", "JWT", siJsonwebtokens, "Authentication", "AUTH", "Secure token login"),
  t("express", "Express", siExpress, "API Framework", "4 APPS", "REST APIs & JWT auth"),
  t("springboot", "Spring Boot", siSpringboot, "Java Framework", "APIS", "Java REST backend"),
  t("laravel", "Laravel", siLaravel, "PHP Framework", "BACKEND", "APIs & background jobs"),
  t("mysql", "MySQL", siMysql, "Database", "SQL", "Relational databases"),
  t("postgresql", "PostgreSQL", siPostgresql, "Database", "SQL", "Relational data modelling"),
  t("mongodb", "MongoDB", siMongodb, "Database", "4 APPS", "Inkludo, KBS Travels & Jobora-X"),
  t("prisma", "Prisma", siPrisma, "ORM", "ORM", "Type-safe DB queries"),
  t("sqlite", "SQLite", siSqlite, "Embedded Database", "LOCAL", "Fast structured storage"),
  t("socketio", "Socket.IO", siSocketdotio, "Real-Time", "LIVE", "Real-time events & updates"),
  t("redis", "Redis", siRedis, "Caching & Queues", "PROD", "Session cache & rate-limit store"),
  t("ratelimiting", "Rate Limiting", null, "API Security", "SECURITY", "DDoS & brute-force protection", ShieldCheck),
  t("docker", "Docker", siDocker, "DevOps", "PROD", "Containerised services & Nginx"),
  t("githubactions", "GitHub Actions", siGithubactions, "CI/CD", "CI/CD", "Automated deployments"),
  t("digitalocean", "DigitalOcean", siDigitalocean, "Hosting", "PROD", "Node.js backends & databases"),
  t("hostinger", "Hostinger", siHostinger, "Hosting", "PROD", "Websites & backends"),
  t("godaddy", "GoDaddy", siGodaddy, "Hosting & Domains", "PROD", "Node.js hosting & domains"),
  t("cloudflare", "Cloudflare", siCloudflare, "CDN & DNS", "CDN", "Fast, secure delivery"),
  t("git", "Git", siGit, "Version Control", "DAILY", "Branching & code reviews"),
  t("github", "GitHub", siGithub, "Code Hosting", "DAILY", "Repos, PRs & Actions"),
  t("jira", "Jira", siJira, "Project Tracking", "AGILE", "Scrum sprints"),
  t("postman", "Postman", siPostman, "API Testing", "APIs", "Testing & documenting APIs"),
];
