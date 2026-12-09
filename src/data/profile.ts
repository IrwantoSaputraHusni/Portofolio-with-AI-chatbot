/**
 * Single source of truth for all site content.
 * Edit this file to update the website — no component changes needed.
 */

export const profile = {
  name: "Irwanto Saputra Husni",
  firstName: "Irwanto",
  initials: "IS",
  role: "Full-Stack Developer",
  headline: "Full-Stack Developer Cohort at Asah led by Dicoding",
  intro:
    "Computer Engineering student at Universitas Brawijaya and member of the Full-Stack Developer cohort at Asah led by Dicoding. I build for the web with a focus on back-end systems, JavaScript and AI.",
  location: {
    city: "Malang",
    full: "Kota Malang, Jawa Timur, Indonesia",
    short: "Malang, Indonesia",
    coordinates: "7.98° S — 112.63° E",
    timeZone: "Asia/Jakarta",
    timeZoneLabel: "WIB",
  },
  email: "irwantosaputrah@gmail.com",
  copyrightYear: 2026,
  links: {
    linkedin: "https://www.linkedin.com/in/irwanto-saputra-husni-b0146136b",
    instagram: "https://www.instagram.com/irwanto_47/",
    instagramHandle: "@irwanto_47",
    university: "https://www.ub.ac.id/id/",
    // Add your GitHub profile URL here and it will appear automatically.
    github: "",
  },
} as const;

export const navItems = [
  { id: "about", label: "About" },
  { id: "journey", label: "Journey" },
  { id: "expertise", label: "Expertise" },
  { id: "work", label: "Work" },
  { id: "contact", label: "Contact" },
] as const;

export const about = {
  paragraphs: [
    "I'm an undergraduate Computer Engineering student with a deep curiosity for technology and a strong drive to keep learning. Right now, my focus is on building a solid foundation in problem-solving, adaptability and clear communication.",
    "Instead of just working on my own, I genuinely enjoy collaborating with others. Tackling a difficult problem is always more effective — and a lot more fun — when a team bounces ideas off each other to find the best solution.",
    "Outside of coursework, I value discipline, personal accountability and a strong work ethic. I'm always looking for opportunities to challenge myself, and eager to connect with people who share a growth mindset.",
  ],
  principles: [
    {
      title: "Problem-solving",
      body: "Break it down, reason it through, find the solution that actually holds up.",
    },
    {
      title: "Collaboration",
      body: "The best answers come from teams bouncing ideas off each other.",
    },
    {
      title: "Accountability",
      body: "Discipline, ownership and a strong work ethic — on every task.",
    },
    {
      title: "Growth mindset",
      body: "Always looking for the next challenge to learn from.",
    },
  ],
  now: [
    { label: "Currently", value: "Full-Stack Developer Cohort", sub: "Asah led by Dicoding" },
    { label: "Studying", value: "Computer Engineering", sub: "Universitas Brawijaya" },
    { label: "Focus", value: "Back-end · JavaScript · AI", sub: "Top skills" },
    { label: "Based in", value: "Malang", sub: "East Java, Indonesia" },
  ],
  stats: [
    { value: "2025", label: "Started Computer Engineering at UB" },
    { value: "05", label: "Certifications completed" },
    { value: "03", label: "Core focus areas" },
    { value: "2028", label: "Expected graduation" },
  ],
} as const;

export type JourneyStatus = "done" | "current" | "upcoming";

export type JourneyItem = {
  period: string;
  title: string;
  role: string;
  location?: string;
  body: string;
  tags: readonly string[];
  status: JourneyStatus;
};

export const journey: readonly JourneyItem[] = [
  {
    period: "2025",
    title: "Universitas Brawijaya",
    role: "Undergraduate — Computer Engineering",
    location: "Malang, East Java",
    body: "Began my Computer Engineering degree — the technical foundation for everything that follows, from how systems work to how software is built on top of them.",
    tags: ["Computer Engineering", "2025 — 2028"],
    status: "done",
  },
  {
    period: "Along the way",
    title: "Five certifications",
    role: "Self-driven learning",
    body: "Went beyond coursework to build practical skills: version control with Git & GitHub, web programming fundamentals, React web apps, programming with JavaScript and Google Cloud basics.",
    tags: ["Git & GitHub", "Web", "React", "JavaScript", "Google Cloud"],
    status: "done",
  },
  {
    period: "Aug 2026 — Present",
    title: "Asah led by Dicoding",
    role: "Full-Stack Developer Cohort",
    location: "Indonesia",
    body: "Training as a full-stack developer — building web applications end to end, from the interface to the back end, alongside a cohort of peers from across Indonesia.",
    tags: ["Full-Stack", "Back-End", "JavaScript"],
    status: "current",
  },
  {
    period: "2028",
    title: "Graduation",
    role: "Computer Engineering — Universitas Brawijaya",
    body: "Expected completion of my undergraduate degree, and the start of the next chapter as an engineer.",
    tags: ["Milestone"],
    status: "upcoming",
  },
];

export const capabilities = [
  {
    key: "backend",
    title: "Back-End Web Development",
    body: "The server-side logic, APIs and data flows that make products work reliably behind the scenes.",
    points: ["APIs & services", "Server logic", "Data handling"],
  },
  {
    key: "javascript",
    title: "JavaScript",
    body: "My primary language — from interactive interfaces in the browser to the services behind them.",
    points: ["Modern JavaScript", "React", "Web platform"],
  },
  {
    key: "ai",
    title: "Artificial Intelligence",
    body: "Exploring how AI can make software smarter, faster and genuinely more useful for people.",
    points: ["Applied AI", "Exploration", "Emerging tech"],
  },
] as const;

export type Certification = {
  title: string;
  english?: string;
  domain: string;
  // Paste a credential URL here to make the row clickable.
  url?: string;
};

export const certifications: readonly Certification[] = [
  {
    title: "Belajar Dasar Git dengan GitHub",
    english: "Git & GitHub Fundamentals",
    domain: "Version control",
  },
  {
    title: "Belajar Dasar Pemrograman Web",
    english: "Web Programming Fundamentals",
    domain: "Web",
  },
  {
    title: "Belajar Fundamental Aplikasi Web dengan React",
    english: "Web App Fundamentals with React",
    domain: "Front-end",
  },
  {
    title: "Introduction to Programming Using JavaScript",
    domain: "Programming",
  },
  {
    title: "Belajar Dasar Google Cloud",
    english: "Google Cloud Fundamentals",
    domain: "Cloud",
  },
];

export const toolbox = ["HTML", "CSS", "JavaScript", "React", "Git", "GitHub", "Google Cloud"] as const;

export const marqueeItems = [
  "Back-End Web Development",
  "JavaScript",
  "Artificial Intelligence",
  "React",
  "Google Cloud",
  "Git & GitHub",
  "Problem-Solving",
  "Collaboration",
] as const;

export type ProjectStatus = "live" | "in-progress" | "coming-soon";

export type Project = {
  index: string;
  title: string;
  category: string;
  description: string;
  stack: readonly string[];
  status: ProjectStatus;
  // Live demo / case-study link and source-code link. Leave empty until ready.
  href?: string;
  repo?: string;
  // Optional cover image placed in /public, e.g. "/projects/my-app.png".
  image?: string;
  // Built-in illustrated cover used for this website itself.
  cover?: "site-mockup";
};

export const projects: readonly Project[] = [
  {
    index: "01",
    title: "Personal Portfolio",
    category: "Web — Design & Engineering",
    description:
      "The site you're on. Designed and built from scratch: an editorial, grid-driven interface with motion, responsive layouts and accessible markup.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Motion"],
    status: "live",
    href: "#top",
    cover: "site-mockup",
  },
  {
    index: "02",
    title: "Project 02",
    category: "Full-stack web application",
    description: "Reserved for an upcoming project. Case study coming soon.",
    stack: ["TBA"],
    status: "coming-soon",
  },
  {
    index: "03",
    title: "Project 03",
    category: "Back-end & APIs",
    description: "Reserved for an upcoming project. Case study coming soon.",
    stack: ["TBA"],
    status: "coming-soon",
  },
  {
    index: "04",
    title: "Project 04",
    category: "AI experiment",
    description: "Reserved for an upcoming project. Case study coming soon.",
    stack: ["TBA"],
    status: "coming-soon",
  },
];

/* ───────────────────────── Digital Twin (AI chat) ───────────────────────── */

export const digitalTwin = {
  title: "Digital Twin",
  subtitle: "AI · trained on my career",
  intro:
    "Hi! I'm Irwanto's digital twin — an AI that knows my studies, the Asah full-stack cohort, my skills and certifications. Ask me anything about my career, in English or Bahasa Indonesia.",
  suggestions: [
    "What are you working on right now?",
    "What's your tech stack?",
    "Tell me about your education",
    "Which certifications do you have?",
    "How can I get in touch?",
  ],
  /**
   * Extra facts the twin may use when answering — anything not shown on the site
   * (interests, goals, availability, languages spoken…). One fact per line.
   */
  extraKnowledge: [] as string[],
};
