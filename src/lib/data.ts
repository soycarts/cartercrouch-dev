// ---------------------------------------------------------------------------
// Edit this file to update the content of the site. Everything the portfolio
// renders (bio, roles, projects, skills, socials) lives here.
// ---------------------------------------------------------------------------

export const profile = {
  name: "Carter Crouch",
  initials: "CC",
  // Hero avatar — place the image file at public/profile.jpeg.
  avatar: "/profile.jpeg",
  role: "Agentic Engineer, Founder, Generalist",
  // The one-liner under the hero heading (also used for social share cards).
  tagline: "Agentic engineer, founder and generalist building AI agent systems.",
  location: "San Francisco / London",
  // Shown as a static tile in the live stats strip (no public API for this).
  instagramViews: "10M+",
  // Shown in the About section.
  bio: "Hi, I'm Carter Crouch, passionate about building scalable systems that tangibly advance human flourishing. I work with Python, SQL, TypeScript, DBT, and Snowflake, and I'm also a content creator with 10M+ Instagram views.",
  // Drop a PDF at public/resume.pdf, or point this at any hosted URL.
  resumeUrl: "/resume.pdf",
};

export type Social = {
  label: string;
  href: string;
  handle: string;
};

export const socials: Social[] = [
  { label: "GitHub", href: "https://github.com/soycarts", handle: "@soycarts" },
  { label: "X", href: "https://x.com/soycarts", handle: "@soycarts" },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/crtrc/",
    handle: "in/crtrc",
  },
  {
    label: "Instagram",
    href: "https://instagram.com/soycarts",
    handle: "@soycarts",
  },
  {
    label: "Substack",
    href: "https://soycarts.substack.com",
    handle: "@soycarts",
  },
  {
    label: "Email",
    href: "mailto:hello@carter.md",
    handle: "hello@carter.md",
  },
];

// The dated "Now" strip. Keep `updated` current whenever the items change —
// a stale Now block is worse than none.
export const now = {
  // ISO year-month; rendered as e.g. "July 2026".
  updated: "2026-07",
  lede: "TODO — one or two sentences on what you're focused on right now.",
  items: [
    { text: "TODO — what's happening with Zapflex.", href: "https://github.com/soycarts/zapflex" },
    { text: "TODO — what's happening with Bountify.ai.", href: "https://bountify.ai" },
    { text: "TODO — anything else worth saying you're doing." },
  ] as { text: string; href?: string }[],
};

export type Project = {
  name: string;
  description: string;
  tags: string[];
  website?: string;
  github?: string;
  // Accolade shown as a gold starred line on the card (e.g. hackathon prizes).
  award?: string;
  // Screenshot shown alongside the entry (place files in public/projects).
  image?: string;
  // Folded behind the "More" control under the main grid.
  more?: boolean;
};

export const projects: Project[] = [
  {
    name: "Bountify.ai",
    description:
      "Builds and supports initiatives across careers, agent oversight, and applied AI, including Jobmaxxing.ai and approval.md.",
    // Run as a business — stack kept proprietary.
    tags: [],
    website: "https://bountify.ai",
    image: "/projects/bountify-2026-09.jpg",
  },
  {
    name: "Approval.md",
    description:
      "A harness-agnostic, open-source framework for approving agent actions with a human in the loop.",
    // Run as a business — stack kept proprietary.
    tags: [],
    website: "https://approval.md",
    github: "https://github.com/approval-md/approval.md",
    image: "/projects/approval-2026-09.jpg",
  },
  {
    name: "Edge City Agent Village",
    description:
      "A multiplayer agent harness deployed in real world long-horizon environments, empowering communities to enhance connection, coordination, and governance.",
    // Run as a business — stack kept proprietary.
    tags: [],
    website: "https://agents.edgecity.live/",
    image: "/projects/agentvillage-v2-2026-12.jpg",
  },
  {
    name: "Contextsling.com",
    description:
      "An agent-first solution to sharing context between people and agents, including autonomous software factory tracking and sharing.",
    // Run as a business — stack kept proprietary.
    tags: [],
    website: "https://contextsling.com",
    image: "/projects/contextsling-doc-2026-12.jpg",
  },
  {
    name: "Jobmaxxing.ai",
    description:
      "A job tracking superapp — prospect-to-offer board, AI research briefs, and application drafts.",
    // Run as a business — stack kept proprietary.
    tags: [],
    website: "https://jobmaxxing.ai",
    image: "/projects/jobmaxxing.jpg",
  },
  {
    name: "ZZZ.bot",
    description: "An Approved messaging service for agents and agent swarms.",
    // Run as a business — stack kept proprietary.
    tags: [],
    website: "https://zzz.bot",
    image: "/projects/zzz-2026-12.jpg",
  },
  {
    name: "Slopbot.fyi",
    description:
      "SlopBot supports healthy community norms around AI-generated content, using Pangram to flag AI-generated messages that haven't been disclaimed by their sender.",
    // Run as a business — stack kept proprietary.
    tags: [],
    website: "https://slopbot.fyi",
    image: "/projects/slopbot-2026-12.jpg",
  },
  {
    name: "Handoverism.ai",
    description:
      "Raising handoverism awareness.",
    tags: [],
    website: "https://handoverism.ai",
    image: "/projects/handoverism-2026-12.jpg",
  },
  {
    name: "Tokenmaxxing.fyi",
    description:
      "Track subscription plan usage vs. API rates to understand subscription value.",
    // Run as a business — stack kept proprietary.
    tags: [],
    website: "https://tokenmaxxing.fyi",
    image: "/projects/tokenmaxxing-2026-12.jpg",
  },
  {
    name: "Yappy.fyi",
    description:
      "Campaign intelligence on a shared team board — learns how your product should land in every market.",
    // Run as a business — stack kept proprietary.
    tags: [],
    website: "https://yappy.fyi",
    award: "TechEurope Hackathon 2x Prize Winner",
    image: "/projects/yappy.jpg",
  },
  {
    name: "Samefacts.co.uk",
    description:
      "Most PIP claims are denied at first — yet 91% of winning appeals present nothing new. Same facts. Stronger case.",
    // Run as a business — stack kept proprietary.
    tags: [],
    website: "https://samefacts.co.uk",
    image: "/projects/samefacts.jpg",
  },
  {
    name: "Gameover.fyi",
    description:
      "A next-gen BattleBots overlay: vision-model hit breakdowns, fan predictions, social chatter.",
    tags: ["Python", "Claude", "ChatGPT", "Bright Data", "ElevenLabs", "Vanilla JS"],
    website: "https://gameover.fyi",
    github: "https://github.com/soycarts/gameover",
    image: "/projects/gameover.jpg",
  },
  {
    name: "Zapflex",
    description:
      "An autonomous home-battery flexibility company run by AI agents, with gamified usage predictions.",
    tags: ["Python", "DuckDB", "Supabase", "dbt", "Modal", "Claude", "Next.js"],
    github: "https://github.com/soycarts/zapflex",
    image: "/projects/zapflex.jpg",
    more: true,
  },
  {
    name: "Swarmtip",
    description:
      "AI agents scan 2026 World Cup odds for matches where both teams are incentivised to draw.",
    tags: ["Python", "ClickHouse", "Gemini", "Tavily", "Prometheux", "FastAPI"],
    github: "https://github.com/soycarts/swarmtip",
    image: "/projects/swarmtip.jpg",
    more: true,
  },
];

export type QuestStatus = "running" | "queued" | "completed";

// Rendered as section headings on /quests, in this order.
export const questCategories = [
  "Experiences",
  "Skills",
  "Sport",
  "Living",
] as const;

export type QuestCategory = (typeof questCategories)[number];

export type Quest = {
  title: string;
  category: QuestCategory;
  status: QuestStatus;
  detail?: string;
};

// The quest log (/quests) — inspired by https://thomas.md/quests.
export const quests: Quest[] = [
  // Experiences
  { title: "See capybaras in Argentina / Brazil", category: "Experiences", status: "queued" },
  { title: "Swim with pigs in the Bahamas", category: "Experiences", status: "queued" },
  { title: "Attend Glastonbury", category: "Experiences", status: "queued" },
  { title: "Visit Suntago Water World (Poland)", category: "Experiences", status: "queued" },
  { title: "See the Gävle Goat with my brother", category: "Experiences", status: "queued" },
  { title: "Gamble in Macau", category: "Experiences", status: "queued" },
  // The longest lazy river on each continent.
  { title: "Float the lazy river at Waco Surf (Texas)", category: "Experiences", status: "queued", detail: "1 mile" },
  { title: "Float the lazy river at Chimelong Water Park (Guangzhou)", category: "Experiences", status: "queued", detail: "~800 m" },
  { title: "Float the lazy river at Aquaventure, Atlantis The Palm (Dubai)", category: "Experiences", status: "queued", detail: "2.3 km" },
  { title: "Float the Mai Thai River at Siam Park (Tenerife)", category: "Experiences", status: "queued", detail: "~1 km" },
  { title: "Float the Sacred River at Sun City (South Africa)", category: "Experiences", status: "queued", detail: "500 m" },
  { title: "Float the Rio Lento at Thermas dos Laranjais (Brazil)", category: "Experiences", status: "queued", detail: "300 m+" },
  { title: "Float the lazy river at Gumbuya World (Australia)", category: "Experiences", status: "queued", detail: "300 m" },
  { title: "Float the lazy river at MGM Grand (Las Vegas)", category: "Experiences", status: "completed", detail: "1,000 ft" },
  { title: "Visit Bangkok", category: "Experiences", status: "queued" },
  { title: "Attend Coachella", category: "Experiences", status: "completed" },
  { title: "Attend Burning Man", category: "Experiences", status: "completed" },
  {
    title: "Visit Game of Thrones filming locations in Ireland & Croatia",
    category: "Experiences",
    status: "completed",
  },
  {
    title: "Visit Mamma Mia filming locations in Greece",
    category: "Experiences",
    status: "completed",
  },
  { title: "Visit Tropical Islands (Germany)", category: "Experiences", status: "completed" },
  { title: "See Ye live", category: "Experiences", status: "completed" },
  { title: "See The Weeknd live", category: "Experiences", status: "completed" },
  { title: "Visit the Colosseum", category: "Experiences", status: "completed" },
  { title: "Visit the Great Wall of China", category: "Experiences", status: "completed" },
  { title: "Gamble in Las Vegas", category: "Experiences", status: "completed" },
  // Skills
  { title: "Learn Spanish", category: "Skills", status: "running" },
  { title: "Learn to DJ", category: "Skills", status: "running" },
  { title: "Learn guitar", category: "Skills", status: "queued" },
  { title: "Learn scuba diving", category: "Skills", status: "queued" },
  // Sport
  { title: "Run a marathon", category: "Sport", status: "running" },
  { title: "Complete Tough Mudder", category: "Sport", status: "completed" },
  // Living
  { title: "Get a little dog", category: "Living", status: "queued" },
  { title: "Live off-grid", category: "Living", status: "completed" },
];

export const skills: string[] = [
  "Python",
  "SQL",
  "dbt",
  "Snowflake",
  "Airflow",
  "TypeScript",
  "React / Next.js",
  "AWS",
  "GCP",
];
