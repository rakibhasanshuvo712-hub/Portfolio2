export const profile = {
  name: "Rakib Hasan Shuvo",
  role: "CSE Student & Aspiring Full-Stack Developer",
  tagline:
    "I’m passionate about building modern, responsive and user-friendly web applications. I enjoy learning new technologies and turning ideas into real-world projects.",
  location: "Savar, Dhaka, Bangladesh",
  email: "rakibhasanshuvo7171@gmail.com",
  github: "https://github.com/rakibhasanshuvo712-hub",
  linkedin: "https://www.linkedin.com/in/rakib-hasan-shuvo-7110ba407",
  instagram: "https://instagram.com/rakibhasanshuvo712",
  oldPortfolio: "https://rakibhasanshuvo712-hub.github.io/portfolio/",
  avatar: "/profile.jpg",
};

export const navLinks = [
  { label: "Home", href: "/#home" },
  { label: "About", href: "/#about" },
  { label: "Skills", href: "/#skills" },
  { label: "Projects", href: "/#projects" },
  { label: "Live Sites", href: "/#sites" },
  { label: "Journey", href: "/#journey" },
  { label: "CV", href: "/cv" },
  { label: "Contact", href: "/#contact" },
];

export const githubStats = {
  publicRepos: 54,
  vercelDeployments: 30,
  banglacliVersion: "4.3.1",
  banglacliStars: 4,
};

export const skillGroups = [
  {
    title: "Foundation",
    items: ["HTML5", "CSS3", "JavaScript", "ES6+", "Problem Solving"],
  },
  {
    title: "Frontend",
    items: ["React.js", "Next.js", "TypeScript", "Tailwind CSS", "TanStack Query"],
  },
  {
    title: "Backend",
    items: ["Node.js", "Express.js", "Fastify", "REST API", "Zod"],
  },
  {
    title: "Database",
    items: ["MongoDB", "Mongoose", "SQLite", "Database Design"],
  },
  {
    title: "Auth & Payments",
    items: ["Better Auth", "JWT & RBAC", "Google OAuth", "Stripe", "SSLCommerz"],
  },
  {
    title: "AI & Mobile",
    items: ["Gemini API", "AI Agents", "BYOK CLI", "Kotlin", "Jetpack Compose"],
  },
  {
    title: "Tools",
    items: ["Git", "GitHub", "npm", "Vite", "VS Code", "Vercel"],
  },
  {
    title: "UI & Other",
    items: ["Responsive Design", "Framer Motion", "Recharts", "PDF Export", "Deployment"],
  },
];

export type Project = {
  id: string;
  index: string;
  title: string;
  category: string;
  description: string;
  tags: string[];
  live?: string;
  source: string;
  featured?: boolean;
  pinned?: boolean;
  updated?: string;
};

const projectList: Project[] = [
  {
    id: "wanderlast-frontend",
    index: "01",
    title: "Wanderlust",
    category: "Next.js · TypeScript",
    description:
      "A curated travel web experience with a shadcn-based component system, carousels, date pickers, charts and Better Auth + MongoDB — now live on Vercel.",
    tags: ["Next.js 16", "TypeScript", "Tailwind", "MongoDB", "Better Auth"],
    live: "https://wanderlust-frontend-psi.vercel.app",
    source: "https://github.com/rakibhasanshuvo712-hub/wanderlast-frontend",
    pinned: true,
    featured: true,
    updated: "Oct 2026",
  },
  {
    id: "borrowbook-client",
    index: "02",
    title: "BookNook — BorrowBook",
    category: "Next.js · TypeScript",
    description:
      "A community library app: discover books, share your own titles and track borrows. Email auth, profile editing, return dates, toasts and a Swiper home banner, backed by an Express + MongoDB API.",
    tags: ["Next.js", "TypeScript", "Tailwind", "Better Auth", "Swiper"],
    live: "https://borrowbook-client.vercel.app",
    source: "https://github.com/rakibhasanshuvo712-hub/borrowbook-client",
    pinned: true,
    featured: true,
    updated: "Nov 2026",
  },
  {
    id: "wedplan-client",
    index: "03",
    title: "WedPlan — Client",
    category: "Next.js · TypeScript",
    description:
      "Role-based wedding planning marketplace with search and filters, vendor studio, customer dashboard, admin governance, Google sign-in and Stripe premium upgrades.",
    tags: ["Next.js 16", "TypeScript", "Tailwind", "Stripe", "JWT"],
    live: "https://wedplan-frontend-two.vercel.app",
    source: "https://github.com/rakibhasanshuvo712-hub/wedplan-client",
    pinned: true,
    featured: true,
    updated: "Nov 2026",
  },
  {
    id: "wedplan-server",
    index: "04",
    title: "WedPlan — Server API",
    category: "Express · MongoDB",
    description:
      "The REST API behind WedPlan: JWT auth with server-side RBAC, service moderation, booking conflict prevention, Stripe webhooks and a read-only financial ledger — covered by 16 integration tests.",
    tags: ["Express.js", "MongoDB", "Mongoose", "Stripe", "Jest"],
    live: "https://wedplan-backend-inky.vercel.app",
    source: "https://github.com/rakibhasanshuvo712-hub/wedplan-server",
    pinned: true,
    updated: "Nov 2026",
  },
  {
    id: "banglacli",
    index: "05",
    title: "banglacli",
    category: "CLI · TypeScript",
    description:
      "Open-source BYOK terminal coding agent (v4.3.1, 4★ on GitHub) fluent in Bangla, Banglish and English with Build & Plan modes, grep search, image pasting and free Gemini / OpenRouter model support.",
    tags: ["TypeScript", "CLI", "AI Agent", "npm v4.3.1", "4★"],
    live: "https://www.npmjs.com/package/banglacli",
    source: "https://github.com/rakibhasanshuvo712-hub/banglacli",
    pinned: true,
    featured: true,
    updated: "Nov 2026",
  },
  {
    id: "caresync-frontend",
    index: "06",
    title: "CareSync — Telehealth",
    category: "Next.js · TypeScript",
    description:
      "Full-stack role-based healthcare & specialist booking platform with AI-guided health triage, collision-free slots, SSLCommerz payment verification and downloadable PDF consultation invoices.",
    tags: ["Next.js", "TypeScript", "Recharts", "Framer Motion", "jsPDF"],
    live: "https://caresync-frontend-rho.vercel.app",
    source: "https://github.com/rakibhasanshuvo712-hub/caresync-frontend",
    featured: true,
    updated: "Dec 2026",
  },
  {
    id: "caresync-backend",
    index: "07",
    title: "CareSync — Server API",
    category: "Express · TypeScript",
    description:
      "Modular REST API powering CareSync: JWT + RBAC auth, Google OAuth, Gemini AI triage integration, MongoDB models, Helmet/rate-limiting middleware and server-side PDFKit invoice generation.",
    tags: ["Express.js", "TypeScript", "MongoDB", "Gemini AI", "PDFKit"],
    live: "https://caresync-backend-peach.vercel.app",
    source: "https://github.com/rakibhasanshuvo712-hub/caresync-backend",
    updated: "Dec 2026",
  },
  {
    id: "banglacli-website",
    index: "08",
    title: "BanglaCLI Website",
    category: "Next.js · TypeScript",
    description:
      "Official landing page and interactive docs for BanglaCLI v4.3.1, featuring a live in-browser terminal simulator for Bangla, Banglish, English and PLAN-mode audit prompts.",
    tags: ["Next.js", "TypeScript", "Lucide", "Interactive Docs", "Vercel"],
    live: "https://banglacli-website.vercel.app",
    source: "https://github.com/rakibhasanshuvo712-hub/banglacli-website",
    featured: true,
    updated: "Dec 2026",
  },
  {
    id: "community-support-frontend",
    index: "09",
    title: "Sahayata — Support",
    category: "Next.js · TypeScript",
    description:
      "Bilingual (English & Bengali) direct donation and community support platform with offer/request feeds, two-party pledge confirmation, messaging and a moderation dashboard.",
    tags: ["Next.js", "TypeScript", "TanStack Query", "Zod", "Fastify API"],
    live: "https://frontend-smoky-five-57.vercel.app",
    source: "https://github.com/rakibhasanshuvo712-hub/community-support-frontend",
    featured: true,
    updated: "Nov 2026",
  },
  {
    id: "vpn-apk",
    index: "10",
    title: "Aegis VPN",
    category: "Android · Kotlin",
    description:
      "Android VPN client built with Kotlin, Jetpack Compose (Material 3) and WireGuard. Includes 1-tap encrypted DNS-over-HTTPS mode with live query logs and Curve25519 key generation.",
    tags: ["Kotlin", "Jetpack Compose", "WireGuard", "VpnService", "APK"],
    source: "https://github.com/rakibhasanshuvo712-hub/vpn-apk",
    updated: "Dec 2026",
  },
  {
    id: "careercraft-ai",
    index: "11",
    title: "CareerCraft AI",
    category: "Next.js · TypeScript",
    description:
      "AI-powered ATS CV builder and job circular matchmaker tailored for the Bangladeshi and global tech job market, powered by Google Gemini.",
    tags: ["Next.js", "TypeScript", "Tailwind", "Gemini AI", "Vercel"],
    live: "https://careercraft-ai-nu.vercel.app",
    source: "https://github.com/rakibhasanshuvo712-hub/careercraft-ai",
    updated: "Nov 2026",
  },
  {
    id: "scholarforge-ai",
    index: "12",
    title: "ScholarForge AI",
    category: "Next.js · TypeScript",
    description:
      "Academic productivity studio for generating presentation slides, lab reports and assignments with university cover pages, Mermaid diagrams and multi-format (.pptx, .docx, .pdf) export.",
    tags: ["Next.js", "TypeScript", "Mermaid", "AI", "Vercel"],
    live: "https://scholar-forge-ai-alpha.vercel.app",
    source: "https://github.com/rakibhasanshuvo712-hub/scholarforge-ai",
    updated: "Nov 2026",
  },
  {
    id: "crop-connect",
    index: "13",
    title: "CropConnect (কৃষিবাজার)",
    category: "Next.js · TypeScript",
    description:
      "Agricultural marketplace connecting rural farmers in Bangladesh directly with wholesale buyers and consumers to ensure fair crop prices and cut middlemen markups.",
    tags: ["Next.js", "TypeScript", "Tailwind", "Marketplace", "Vercel"],
    live: "https://cropconnect-delta.vercel.app",
    source: "https://github.com/rakibhasanshuvo712-hub/Crop-connect",
    updated: "Nov 2026",
  },
  {
    id: "bazar-dor",
    index: "14",
    title: "Bazar Dor (বাজার দর)",
    category: "Next.js · TypeScript",
    description:
      "Bengali-language web app tracking daily market prices in Bangladesh — rice, lentils, oil, vegetables, fish, meat, eggs and spices. Day-over-day changes, category browsing, per-market comparison, sign-in + profile.",
    tags: ["Next.js", "TypeScript", "Tailwind", "Auth", "Vercel"],
    live: "https://bazar-dor-three.vercel.app/",
    source: "https://github.com/rakibhasanshuvo712-hub/Bazar-Dor",
    featured: true,
    updated: "Oct 2026",
  },
  {
    id: "fit-log",
    index: "15",
    title: "Fit Log",
    category: "Next.js · TypeScript",
    description:
      "Modern responsive fitness app — explore workouts, view details, create personal plans, save workouts and track completed exercises.",
    tags: ["Next.js", "React", "TypeScript", "Tailwind", "Vercel"],
    live: "https://fit-log-sandy.vercel.app/",
    source: "https://github.com/rakibhasanshuvo712-hub/fit-log",
    updated: "Sep 2026",
  },
  {
    id: "mavronex-solutions",
    index: "16",
    title: "MavroNex Solutions",
    category: "Next.js · TypeScript",
    description:
      "Official website for MavroNex Solutions (where I serve as Co-Founder & CTO) — a software engineering, SaaS, AI/ML and digital product startup based in Dhaka, Bangladesh.",
    tags: ["Next.js 15", "TypeScript", "Tailwind", "Framer Motion", "Startup"],
    live: "https://mavronex-solutions.vercel.app",
    source: "https://github.com/rakibhasanshuvo712-hub/mavronex-solutions",
    featured: true,
    updated: "Dec 2026",
  },
  {
    id: "mavroflow-saas-maker",
    index: "17",
    title: "MavroFlow — AI Automation SaaS",
    category: "Python · Next.js",
    description:
      "Multi-tenant, no-code AI automation & AI agent builder SaaS with 12 templates, a guided builder, natural-language Describe Mode and live Swagger API docs.",
    tags: ["AI Agents", "SaaS", "Python", "Next.js", "Swagger"],
    live: "https://mavroflow-frontend.vercel.app",
    source: "https://github.com/rakibhasanshuvo712-hub/mavroflow-saas-maker",
    featured: true,
    updated: "Dec 2026",
  },
  {
    id: "web-doctor",
    index: "18",
    title: "WebDoctor (SiteSastho)",
    category: "Next.js · PostgreSQL",
    description:
      "Free website health checker & lead-gen app for MavroNex Solutions — audits Speed, HTTPS, Mobile, SEO, TTFB and Security Headers with AI-generated Bangla summaries.",
    tags: ["Next.js", "Neon Postgres", "Drizzle", "PageSpeed API", "Gemini AI"],
    live: "https://sitesastho.vercel.app",
    source: "https://github.com/rakibhasanshuvo712-hub/web-doctor",
    featured: true,
    updated: "Dec 2026",
  },
];

// Keep projects in the same order as the pinned repositories on GitHub.
const pinnedRepositoryOrder = [
  "wanderlast-frontend",
  "borrowbook-client",
  "wedplan-client",
  "wedplan-server",
  "banglacli",
];
export const projects: Project[] = [...projectList].sort((a, b) => {
  const aOrder = a.pinned ? pinnedRepositoryOrder.indexOf(a.id) : pinnedRepositoryOrder.length;
  const bOrder = b.pinned ? pinnedRepositoryOrder.indexOf(b.id) : pinnedRepositoryOrder.length;
  return aOrder - bOrder;
});

export type LiveSite = {
  id: string;
  name: string;
  domain: string;
  url: string;
  blurb: string;
  accent: string;
  embedBlocked?: boolean;
};

// Sites that can be opened in the browser interface below.
export const liveSites: LiveSite[] = [
  {
    id: "mavronex-solutions",
    name: "MavroNex",
    domain: "mavronex-solutions.vercel.app",
    url: "https://mavronex-solutions.vercel.app",
    blurb: "Official site for MavroNex Solutions — software, SaaS & AI startup in Dhaka.",
    accent: "from-violet-500/70 via-cyan-600/40 to-transparent",
  },
  {
    id: "mavroflow",
    name: "MavroFlow",
    domain: "mavroflow-frontend.vercel.app",
    url: "https://mavroflow-frontend.vercel.app",
    blurb: "No-code multi-tenant AI automation & AI agent builder SaaS.",
    accent: "from-fuchsia-500/70 via-indigo-600/40 to-transparent",
  },
  {
    id: "web-doctor",
    name: "WebDoctor",
    domain: "sitesastho.vercel.app",
    url: "https://sitesastho.vercel.app",
    blurb: "Free website health, SEO & security checker with Bangla AI summaries.",
    accent: "from-emerald-500/70 via-teal-600/40 to-transparent",
  },
  {
    id: "banglacli-site",
    name: "BanglaCLI",
    domain: "banglacli-website.vercel.app",
    url: "https://banglacli-website.vercel.app",
    blurb: "Official website & interactive terminal simulator for BanglaCLI v4.3.1.",
    accent: "from-emerald-500/70 via-cyan-600/40 to-transparent",
  },
  {
    id: "caresync",
    name: "CareSync",
    domain: "caresync-frontend-rho.vercel.app",
    url: "https://caresync-frontend-rho.vercel.app",
    blurb: "Role-based telehealth & specialist booking platform with AI triage and SSLCommerz payments.",
    accent: "from-sky-500/70 via-indigo-600/40 to-transparent",
    embedBlocked: true,
  },
  {
    id: "sahayata",
    name: "Sahayata",
    domain: "frontend-smoky-five-57.vercel.app",
    url: "https://frontend-smoky-five-57.vercel.app",
    blurb: "Bilingual direct community support & donation platform (EN / BN).",
    accent: "from-teal-500/70 via-emerald-600/40 to-transparent",
  },
  {
    id: "wedplan",
    name: "WedPlan",
    domain: "wedplan-frontend-two.vercel.app",
    url: "https://wedplan-frontend-two.vercel.app",
    blurb: "Wedding services marketplace with customer, vendor and admin dashboards.",
    accent: "from-fuchsia-500/70 via-violet-600/40 to-transparent",
  },
  {
    id: "booknook",
    name: "BookNook",
    domain: "borrowbook-client.vercel.app",
    url: "https://borrowbook-client.vercel.app",
    blurb: "Community library to browse, share and borrow books.",
    accent: "from-cyan-500/70 via-blue-600/40 to-transparent",
  },
  {
    id: "wanderlust",
    name: "Wanderlust",
    domain: "wanderlust-frontend-psi.vercel.app",
    url: "https://wanderlust-frontend-psi.vercel.app",
    blurb: "Curated travel destinations experience built with Next.js & Better Auth.",
    accent: "from-orange-500/70 via-rose-600/40 to-transparent",
  },
  {
    id: "careercraft",
    name: "CareerCraft AI",
    domain: "careercraft-ai-nu.vercel.app",
    url: "https://careercraft-ai-nu.vercel.app",
    blurb: "AI-powered ATS CV builder and job circular matchmaker.",
    accent: "from-violet-500/70 via-fuchsia-600/40 to-transparent",
  },
  {
    id: "bazar-dor",
    name: "Bazar Dor",
    domain: "bazar-dor-three.vercel.app",
    url: "https://bazar-dor-three.vercel.app/",
    blurb: "Daily market prices in Bangladesh, in Bengali.",
    accent: "from-emerald-500/70 via-teal-600/40 to-transparent",
  },
  {
    id: "fit-log",
    name: "Fit Log",
    domain: "fit-log-sandy.vercel.app",
    url: "https://fit-log-sandy.vercel.app/",
    blurb: "Workout plans and progress tracking.",
    accent: "from-amber-500/70 via-pink-600/40 to-transparent",
  },
];

export const journey = [
  {
    period: "2024 — Present",
    title: "CSE Student & Self-taught Web Developer",
    desc: "Studying Computer Science & Engineering while shipping full-stack apps with React, Next.js, TypeScript, Node.js and MongoDB.",
  },
  {
    period: "Oct — Dec 2026",
    title: "Full-Stack, AI, SaaS & Startup Launch Sprint",
    desc: "Co-founded MavroNex Solutions (CTO), launched MavroFlow (no-code AI SaaS), WebDoctor (SiteSastho), CareSync, Sahayata, WedPlan, banglacli v4.3.1 on npm and Aegis VPN — 54 repos & 30 Vercel deployments.",
  },
  {
    period: "Next",
    title: "Goal: Full-Stack Developer",
    desc: "Deepening production backend architecture, AI tooling and mobile engineering. Open to internships, freelance work and collaborations.",
  },
];
