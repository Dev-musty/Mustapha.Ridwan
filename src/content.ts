// Site content for the V2 portfolio. Copy matches the Figma V4 design.
// Fields left empty ("") are not shown until you fill them in.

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
  kind: string; // "Personal project"
  stack: string;
  /** Third column in the project details row. */
  extra?: { label: string; value: string };
  /** Paragraphs. Supports `code`, **bold** and *italic*. */
  overview: string[];
  /** Optional table under the overview. */
  capabilities?: { heading: string; rows: [string, string][] };
  contribution: string[];
  /** Shown only when filled in. */
  inProgress?: string;
  links: { live?: string; source?: string; architecture?: string };
  /** Banner at the top of the project page. */
  banner: { kicker: string; prompt?: string; flow: string[]; highlight?: number; footnote?: string };
  featured?: boolean;
  /** Hidden everywhere until the details are ready. */
  draft?: boolean;
};

export const allProjects: Project[] = [
  {
    slug: "multi-user-task-management-system",
    name: "Multi-User Task Management System",
    type: "AI",
    track: "ai",
    roleShort: "AI dev",
    roles: ["AI Developer"],
    summary:
      "A conversational AI agent that lets a team assign, track and complete tasks in plain English.",
    cardMeta: "Personal project  ·  typescript, mastra, gemini",
    tags: ["AI", "Agents", "TypeScript"],
    kind: "Personal project",
    stack: "TypeScript, Mastra, Gemini, LibSQL",
    extra: { label: "PROTOCOL", value: "A2A · JSON-RPC 2.0" },
    overview: [
      "A conversational AI agent that lets a team run task assignment in plain English. A project manager types *“Assign the production bug fix to Bola, due next Monday, urgent”*. The agent works out who the task is for, who assigned it, the exact due date and the priority, then saves the task. Team members ask *“What are my tasks?”* or say *“I finished the bug fix”*. The PM asks *“Show me team progress”* and gets each person’s completion rate and open work.",
      "The agent runs as a TypeScript service on the Mastra agent framework, uses Google Gemini for language understanding, and exposes a standards-based **Agent-to-Agent (A2A) JSON-RPC 2.0 endpoint**. That endpoint lets any chat platform or other agent plug it in without custom integration.",
    ],
    capabilities: {
      heading: "What it does",
      rows: [
        ["Assign tasks to others or to yourself", "`reminderTool`: validates that the due date is in the future and works out when to send a reminder (1 day ahead for high priority, otherwise 1 hour ahead)"],
        ["See my tasks (tasks, meetings, events and reminders together)", "`getTasks`: groups tasks into open and completed"],
        ["PM view of team progress", "`getAssignedTasks`: totals plus each assignee’s completion rate"],
        ["Mark a task complete", "`completeTask`"],
        ["Understand natural-language dates and priority", "Rules in the system prompt: “next week Monday”, “in 3 days”, “urgent” means high priority"],
        ["Remember the conversation", "Mastra Memory backed by LibSQL"],
        ["Use from other agents or platforms", "`POST /a2a/agent/:agentId`, using JSON-RPC 2.0 and the A2A task, artifact and history format"],
      ],
    },
    contribution: [
      "Designed the task data model and the persistence layer.",
      "Built the four tools: task creation with reminder scheduling, a personal task view, a PM progress view with per-assignee completion rates, and task completion.",
      "Wrote the agent’s system prompt: role detection (PM or team member), natural-language date resolution, priority detection and output formats.",
      "Built the A2A JSON-RPC 2.0 endpoint from scratch: request validation, the A2A response format (task, artifacts, history) and tool results surfaced as data artifacts.",
      "Wrapped the tools as Mastra workflows, and set up observability, logging and API docs.",
    ],
    inProgress:
      "Moving to WhatsApp 1:1 chat with ClickUp as the source of truth. PMs assign tickets and team members check and close them without leaving WhatsApp.",
    links: {
      architecture:
        "https://www.figma.com/board/LFDT9R1xhoWJt3kkHbC6F1/Multi-User-Task-Management-System---Current-Architecture?node-id=2-53&t=nwMcBouBSMaVXECn-1",
      source: "https://github.com/Dev-musty/Multi-User-Task-Management-System",
    },
    banner: {
      kicker: "AI AGENT · A2A JSON-RPC 2.0",
      prompt: "Assign the production bug fix to Bola, due next Monday, urgent",
      flow: ["Chat or agent", "A2A · JSON-RPC 2.0", "Mastra agent · Gemini", "Task tools", "LibSQL memory"],
      highlight: 2,
      footnote: "POST /a2a/agent/:agentId",
    },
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
    overview: [
      "Signed-webhook deposits, wallet transfers and scoped API keys with expiry and rollover.",
    ],
    contribution: [],
    links: {},
    banner: { kicker: "BACKEND · FINTECH", flow: ["Signed webhook", "Deposit", "Wallet transfers", "Scoped API keys"], highlight: 2 },
    featured: true,
  },
  {
    slug: "ai-document-rag",
    name: "AI-Powered Document RAG",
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
    overview: [
      "Chunks documents, embeds them with OpenRouter and answers from Pinecone or ChromaDB.",
    ],
    contribution: [],
    links: {},
    banner: { kicker: "AI · RAG PIPELINE", flow: ["Documents", "Chunking", "Embeddings · OpenRouter", "Pinecone or ChromaDB", "Answer"], highlight: 2 },
    featured: true,
  },
  {
    // TODO: details coming. Stays hidden while draft is true.
    slug: "senda",
    name: "Senda",
    type: "BACKEND",
    track: "backend",
    roleShort: "",
    roles: [],
    summary: "",
    cardMeta: "",
    tags: ["In progress"],
    kind: "Personal project",
    stack: "",
    overview: [],
    contribution: [],
    links: {},
    banner: { kicker: "IN PROGRESS", flow: [] },
    draft: true,
  },
];

/** Projects shown on the site (drafts excluded). */
export const projects = allProjects.filter((p) => !p.draft);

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
