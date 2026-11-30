// Site content for the V2 portfolio. Copy matches the Figma V4 design.
// Fields left empty ("") are not shown until you fill them in.

import countryShot from "./assets/country.png";
import taskAgentShot from "./assets/ai.png";

export const profile = {
  name: "Mustapha Ridwan",
  email: "mustaphatemitope19@gmail.com",
  linkedin: "https://www.linkedin.com/in/ridwan-mustapha001",
  github: "https://github.com/Dev-musty",
  domain: "Mustrid.dev",
  year: 2026,
};

/* ---------- Journey (landing page road) ---------- */

export type JourneyStop = {
  date: string;
  title: string;
  body: string;
  current?: boolean;
};

export const journey: JourneyStop[] = [
  {
    date: "AUG 2024",
    title: "Started building for the web",
    body: "HTML and CSS through Frontend Mentor challenges.",
  },
  {
    date: "JAN 2025",
    title: "HNG12, frontend track",
    body: "React apps, including a conference ticket generator.",
  },
  {
    date: "OCT 2025",
    title: "HNG13, backend track",
    body: "Switched to NestJS and reached the finals.",
  },
  {
    date: "NOV 2025",
    title: "Building AI RAG pipelines",
    body: "Retrieval, multilingual search and token billing behind DeenAI, a paid AI app.",
  },
  {
    date: "2026",
    title: "Building production APIs and AI",
    body: "Payments, auth, retrieval pipelines and AI agents, running in production.",
    current: true,
  },
];

/* ---------- Projects ---------- */

export type ProjectType = "BACKEND" | "AI";

export type Project = {
  slug: string;
  name: string;
  type: ProjectType;
  track: "backend" | "ai";
  /** Short role line on the Projects page, e.g. "FE dev · BE dev". */
  roleShort: string;
  /** Roles in full, for the project page. */
  roles: string[];
  summary: string;
  /** Meta line on the landing-page card. */
  cardMeta: string;
  tags: string[];
  kind: string; // "Personal project", "Hackathon, DevCareer x Raenest"
  stack: string;
  /** Third column in the project details row. */
  extra?: { label: string; value: string };
  overview: string;
  impact: string[];
  liveUrl: string;
  repoUrl: string;
  image?: string;
  featured?: boolean;
};

export const projects: Project[] = [
  {
    slug: "dfn-tarteeb",
    name: "DFN Tarteeb",
    type: "BACKEND",
    track: "backend",
    roleShort: "FE dev · BE dev",
    roles: ["Frontend Developer", "Backend Developer"],
    summary:
      "Registration and check-in for a camp of 200+ delegates, with Paystack payments and a volunteer desk.",
    cardMeta: "Personal project, full-stack  ·  react, nestjs, postgresql",
    tags: ["Full-stack", "Payments", "Events"],
    kind: "Personal project",
    stack: "React, NestJS, PostgreSQL",
    extra: { label: "PAYMENTS", value: "Paystack" },
    overview:
      "DFN Tarteeb is a registration and check-in system for a camp. Attendees sign up and pay online with Paystack, and a volunteer desk checks them in on the day.",
    impact: [
      "Registration flow with Paystack payments.",
      "A check-in view and volunteer desk for staff at the event.",
      "Used to run registration, payments and check-in for 200+ delegates.",
    ],
    liveUrl: "", // TODO: add the live URL
    repoUrl: "",
    featured: true,
  },
  {
    slug: "wallet-service",
    name: "Wallet Service",
    type: "BACKEND",
    track: "backend",
    roleShort: "BE dev",
    roles: ["Backend Developer"],
    summary:
      "Signed-webhook deposits, wallet transfers and scoped API keys with expiry and rollover.",
    cardMeta: "Personal project  ·  nestjs, paystack, jwt",
    tags: ["Fintech", "Webhooks", "API"],
    kind: "Personal project",
    stack: "NestJS, Paystack, JWT",
    extra: { label: "PAYMENTS", value: "Paystack" },
    overview:
      "Signed-webhook deposits, wallet transfers and scoped API keys with expiry and rollover.",
    impact: [],
    liveUrl: "",
    repoUrl: "",
    featured: true,
  },
  {
    slug: "rag-document-search",
    name: "RAG Document Search",
    type: "AI",
    track: "ai",
    roleShort: "BE dev · AI dev",
    roles: ["Backend Developer", "AI Developer"],
    summary:
      "Chunks documents, embeds them with OpenRouter and answers from Pinecone or ChromaDB.",
    cardMeta: "Personal project  ·  nestjs, pinecone, chromadb",
    tags: ["AI", "RAG", "Search"],
    kind: "Personal project",
    stack: "NestJS, Pinecone, ChromaDB",
    overview:
      "Chunks documents, embeds them with OpenRouter and answers from Pinecone or ChromaDB.",
    impact: [],
    liveUrl: "",
    repoUrl: "",
    featured: true,
  },
  {
    slug: "talentlens",
    name: "TalentLens",
    type: "AI",
    track: "ai",
    roleShort: "BE dev",
    roles: ["Backend Developer"],
    summary:
      "Ranks freelancers on fit, testimonials and price with Gemini, and gates who can bid.",
    cardMeta: "Hackathon, DevCareer x Raenest  ·  nestjs, supabase, gemini",
    tags: ["AI", "Marketplace", "Hackathon"],
    kind: "Hackathon, DevCareer x Raenest",
    stack: "NestJS, Supabase, Gemini",
    overview:
      "Ranks freelancers on fit, testimonials and price with Gemini, and gates who can bid.",
    impact: [],
    liveUrl: "",
    repoUrl: "",
    featured: true,
  },
  {
    slug: "multi-user-task-manager",
    name: "Multi-User Task Manager",
    type: "AI",
    track: "ai",
    roleShort: "AI dev",
    roles: ["AI Developer"],
    summary: "A Mastra AI agent that lets a team create and manage shared tasks.",
    cardMeta: "Personal project  ·  typescript, mastra",
    tags: ["AI", "Agents", "TypeScript"],
    kind: "Personal project",
    stack: "TypeScript, Mastra",
    overview: "A Mastra AI agent that lets a team create and manage shared tasks.",
    impact: [
      "Task assigners can track completion status and get an overview of team progress.",
      "Keeps conversation context with LibSQL storage, and stores tasks, assigners, assignees and due dates with lowdb.",
      "Supports agent-to-agent communication over JSON-RPC 2.0.",
    ],
    liveUrl: "",
    repoUrl: "https://github.com/Dev-musty/Multi-User-Task-Management-System",
    image: taskAgentShot,
  },
  {
    slug: "country-currency-exchange-api",
    name: "Country Currency & Exchange API",
    type: "BACKEND",
    track: "backend",
    roleShort: "BE dev",
    roles: ["Backend Developer"],
    summary:
      "Fetches country data from an external API, stores it in a database and serves it through CRUD endpoints.",
    cardMeta: "Personal project  ·  javascript, mysql",
    tags: ["REST", "Node.js", "MySQL"],
    kind: "Personal project",
    stack: "JavaScript, MySQL",
    overview:
      "Fetches country data from an external API, stores it in a database and serves it through CRUD endpoints.",
    impact: [
      "Pulls country data from restcountries.com and exchange rates from open.er-api.com.",
      "Caches the data in MySQL, with an endpoint to refresh it from the external APIs.",
      "Filtering and sorting across all countries, plus a status endpoint with the total count and last refresh time.",
    ],
    liveUrl: "",
    repoUrl: "https://github.com/Dev-musty/Country-Currency-and-Exchange-API",
    image: countryShot,
  },
];

export const projectBySlug = (slug: string | undefined) =>
  projects.find((p) => p.slug === slug);

/* ---------- Experience ---------- */

export type Role = {
  title: string;
  /** Year shown on the landing page career list. */
  year: string;
  start: string; // "11.2025"
  end?: string; // "∞" for current
  note?: string; // "Finalist"
  current?: boolean;
  points: string[];
  stack: string[];
};

export type Company = {
  name: string;
  initial: string;
  track: "backend" | "ai";
  current?: boolean;
  roles: Role[];
};

export const companies: Company[] = [
  {
    name: "DeenAI",
    initial: "D",
    track: "ai",
    current: true,
    roles: [
      {
        title: "Backend & AI Engineer",
        year: "2025",
        start: "11.2025",
        end: "∞",
        current: true,
        points: [
          "Build the AI chat backend for DeenAI, a faith companion app with Qur’an, Adhkar, a Qiblah finder and Hadith collections. I joined the team during the HNG internship.",
          "Built the RAG pipeline: it detects the question’s language (Arabic, Hausa, Pidgin or Urdu), translates it to English, rewrites follow-ups into full queries and runs hybrid search with Typesense over Qur’an and Hadith.",
          "Answers come from OpenRouter with a Gemini fallback and cite the sources they were grounded in.",
          "Built token billing for the paid tier, and prompt regression tests that run across model upgrades.",
          "230+ commits on an app used in Nigeria and abroad.",
        ],
        stack: ["TypeScript", "NestJS", "Typesense", "OpenRouter", "Gemini", "Redis", "RAG"],
      },
    ],
  },
  {
    name: "HNG",
    initial: "H",
    track: "backend",
    roles: [
      {
        title: "Backend Engineer Intern, HNG13",
        year: "2025",
        start: "10.2025",
        note: "Finalist",
        points: [
          "Built REST APIs with rate limiting, structured logging and error handling, and reached the finals.",
        ],
        stack: ["NestJS", "Node.js", "PostgreSQL"],
      },
      {
        title: "Frontend Engineer Intern, HNG12",
        year: "2025",
        start: "01.2025",
        points: ["React apps, including a conference ticket generator."],
        stack: ["React"],
      },
    ],
  },
];

/* ---------- Skills ---------- */

export type SkillIcon =
  | "typescript" | "javascript" | "python" | "database" | "nodejs" | "nestjs"
  | "express" | "braces" | "jwt" | "webhook" | "layers" | "gauge" | "card"
  | "resend" | "filesearch" | "openrouter" | "gemini" | "sparkles" | "bot"
  | "search" | "postgresql" | "redis" | "supabase" | "git" | "branch"
  | "render" | "react" | "tailwind" | "html";

export type SkillGroup = {
  title: string;
  blurb: string;
  skills: { name: string; icon: SkillIcon }[];
};

export const skillGroups: SkillGroup[] = [
  {
    title: "Languages",
    blurb: "The languages I build with.",
    skills: [
      { name: "TypeScript", icon: "typescript" },
      { name: "JavaScript", icon: "javascript" },
      { name: "Python", icon: "python" },
      { name: "SQL", icon: "database" },
    ],
  },
  {
    title: "Backend & APIs",
    blurb: "Frameworks and patterns for services, APIs, payments and auth.",
    skills: [
      { name: "Node.js", icon: "nodejs" },
      { name: "NestJS", icon: "nestjs" },
      { name: "Express.js", icon: "express" },
      { name: "REST APIs", icon: "braces" },
      { name: "JWT", icon: "jwt" },
      { name: "Webhooks", icon: "webhook" },
      { name: "Bull queues", icon: "layers" },
      { name: "Rate limiting", icon: "gauge" },
      { name: "Paystack", icon: "card" },
      { name: "Resend", icon: "resend" },
    ],
  },
  {
    title: "AI & LLMs",
    blurb: "Tools for retrieval, LLM features and agents.",
    skills: [
      { name: "RAG pipelines", icon: "filesearch" },
      { name: "OpenRouter", icon: "openrouter" },
      { name: "Gemini", icon: "gemini" },
      { name: "LLM integrations", icon: "sparkles" },
      { name: "AI agents", icon: "bot" },
      { name: "Mastra AI", icon: "bot" },
      { name: "Typesense", icon: "search" },
      { name: "Pinecone", icon: "database" },
      { name: "ChromaDB", icon: "database" },
    ],
  },
  {
    title: "Databases & data",
    blurb: "SQL, caching and ORMs for data that has to stay correct.",
    skills: [
      { name: "PostgreSQL", icon: "postgresql" },
      { name: "MySQL", icon: "database" },
      { name: "Redis", icon: "redis" },
      { name: "TypeORM", icon: "database" },
      { name: "Supabase", icon: "supabase" },
    ],
  },
  {
    title: "DevOps & tooling",
    blurb: "Version control, CI/CD and the platform I deploy to.",
    skills: [
      { name: "Git", icon: "git" },
      { name: "CI/CD", icon: "branch" },
      { name: "Render", icon: "render" },
    ],
  },
  {
    title: "Frontend",
    blurb: "Frontend tools for the screens people use.",
    skills: [
      { name: "React", icon: "react" },
      { name: "Tailwind CSS", icon: "tailwind" },
      { name: "HTML & CSS", icon: "html" },
    ],
  },
];

/** Toolkit tiles around the journey card, in order: top row, then left column. */
export const toolkit: { name: string; icon: SkillIcon; inverted?: boolean }[] = [
  { name: "TypeScript", icon: "typescript" },
  { name: "NestJS", icon: "nestjs" },
  { name: "PostgreSQL", icon: "postgresql" },
  { name: "Redis", icon: "redis" },
  { name: "Python", icon: "python" },
  { name: "React", icon: "react" },
  { name: "Git", icon: "git" },
  { name: "OpenRouter", icon: "openrouter", inverted: true },
  { name: "Node.js", icon: "nodejs" },
  { name: "Express", icon: "express" },
  { name: "Supabase", icon: "supabase" },
  { name: "Render", icon: "render" },
  { name: "Gemini", icon: "gemini" },
  { name: "Tailwind CSS", icon: "tailwind" },
];
