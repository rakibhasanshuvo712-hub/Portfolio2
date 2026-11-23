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
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Live Sites", href: "#sites" },
  { label: "Journey", href: "#journey" },
  { label: "Contact", href: "#contact" },
];

export const skillGroups = [
  {
    title: "Foundation",
    items: ["HTML5", "CSS3", "JavaScript", "ES6+", "Problem Solving"],
  },
  {
    title: "Frontend",
    items: ["React.js", "Next.js", "TypeScript", "Tailwind CSS"],
  },
  {
    title: "Backend",
    items: ["Node.js", "Express.js", "REST API", "API Integration"],
  },
  {
    title: "Database",
    items: ["MongoDB", "Mongoose", "Database Design"],
  },
  {
    title: "UI & Design",
    items: ["Responsive Design", "Component UI", "Figma Basics"],
  },
  {
    title: "Authentication",
    items: ["Auth", "Authorization", "Protected Routes"],
  },
  {
    title: "Tools",
    items: ["Git", "GitHub", "Vite", "VS Code", "Vercel"],
  },
  {
    title: "Other",
    items: ["JSON", "Debugging", "Deployment"],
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
    title: "Wanderlast",
    category: "Next.js · TypeScript",
    description:
      "A travel-inspired web experience with a shadcn-based component system, carousels, date pickers, charts and Better Auth + MongoDB — my newest pinned build.",
    tags: ["Next.js 16", "TypeScript", "Tailwind", "MongoDB", "Better Auth"],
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
      "An open-source BYOK terminal coding agent fluent in Bangla, Banglish and English, with OpenCode-style Build & Plan modes, four workspace tools and free Gemini / OpenRouter model support.",
    tags: ["TypeScript", "CLI", "AI Agent", "BYOK", "npm"],
    live: "https://www.npmjs.com/package/banglacli",
    source: "https://github.com/rakibhasanshuvo712-hub/banglacli",
    pinned: true,
    featured: true,
    updated: "Nov 2026",
  },
  {
    id: "bazar-dor",
    index: "06",
    title: "Bazar Dor (বাজার দর)",
    category: "Next.js · TypeScript",
    description:
      "Bengali-language web app tracking daily market prices in Bangladesh — rice, lentils, oil, vegetables, fish, meat, eggs and spices. Day-over-day changes, category browsing, per-market comparison, sign-in + profile.",
    tags: ["Next.js", "TypeScript", "Tailwind", "Auth", "Vercel"],
    live: "https://bazar-dor-three.vercel.app/",
    source: "https://github.com/rakibhasanshuvo712-hub/Bazar-Dor",
    featured: true,
  },
  {
    id: "fit-log",
    index: "07",
    title: "Fit Log",
    category: "Next.js · TypeScript",
    description:
      "Modern responsive fitness app — explore workouts, view details, create personal plans, save workouts and track completed exercises.",
    tags: ["Next.js", "React", "TypeScript", "Tailwind", "Vercel"],
    live: "https://fit-log-sandy.vercel.app/",
    source: "https://github.com/rakibhasanshuvo712-hub/fit-log",
  },
  {
    id: "stack-builder",
    index: "08",
    title: "Technology Stack Builder",
    category: "React · TypeScript",
    description:
      "Interactive React app for exploring technologies and building a personal stack with add, remove and manage actions.",
    tags: ["React", "TypeScript", "Tailwind", "Toastify"],
    source: "https://github.com/rakibhasanshuvo712-hub/Assignment-5",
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
};

// Sites that can be opened in the browser interface below.
export const liveSites: LiveSite[] = [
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
    desc: "Studying Computer Science & Engineering while building projects with HTML, CSS, JS, React, Next.js and MongoDB.",
  },
  {
    period: "2026",
    title: "Full-Stack Projects — Auth, Payments & AI Tools",
    desc: "Built WedPlan (Stripe, RBAC, admin tooling), BookNook (Better Auth), banglacli, and shipped several apps to Vercel.",
  },
  {
    period: "Next",
    title: "Goal: Full-Stack Developer",
    desc: "Deepening Node.js, Express, MongoDB and REST APIs. Open to internships, freelance work and collaborations.",
  },
];
