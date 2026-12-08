// ─────────────────────────────────────────────────────────────
//  YOUR PROFILE. Edit this file to change the details shown across the site.
//  Search the project for "TODO: replace" to find the photos still to swap.
// ─────────────────────────────────────────────────────────────
import type { Role } from "./roles";

export type FileKind = "tsx" | "md" | "json" | "dir" | "ipynb" | "pdf" | "sh" | "git" | "txt";

export const site = {
  name: "Navin Rajput",
  firstName: "Navin",
  initials: "NR",
  handle: "navinrajput",
  url: "https://navin-portfolio-2crx.vercel.app", // your live domain (used by SEO, sitemap and OG images)
  email: "navinrajput.dev@gmail.com",
  location: "Ahmedabad, Gujarat, India",
  locationShort: "Ahmedabad · IST",
  remote: "Open to remote work",
  timezone: "Asia/Kolkata", // IANA name, used by the live clocks
  timezoneShort: "IST",
  timezoneLabel: "IST · UTC+5:30",
  bookingUrl: "", // add a Cal.com / Calendly link to show "Book a call" buttons

  availability: {
    open: true,
    label: "Open to AI & backend roles",
    detail: "Open to Python backend, AI/ML and Generative AI roles, on-site in Ahmedabad or remote.",
  },

  roles: ["Python Backend Developer", "Full Stack Developer", "AI / ML Developer", "Generative AI Engineer"],
  // Hero identity line (keep it short)
  identity: "Python backend developer turned AI engineer. I build Django and FastAPI backends, RAG chatbots and tool-calling AI agents.",
  headline: "Backend engineering and Generative AI, in one Python ecosystem.",
  description:
    "Portfolio of Navin Rajput: Python backend developer and AI engineer in Ahmedabad, building Django/FastAPI APIs, RAG pipelines and AI agents with LangChain.",
  heroStack: ["Python", "Django", "FastAPI", "LangChain", "PostgreSQL", "Docker"],

  // Résumé PDFs per role. Put the files in /public/resume/.
  resumes: {
    general: "/resume/Navin_Rajput_AI_ML_Resume.pdf",
    fullstack: "/resume/Navin_Rajput_AI_ML_Resume.pdf",
    aiml: "/resume/Navin_Rajput_AI_ML_Resume.pdf",
    ai: "/resume/Navin_Rajput_AI_ML_Resume.pdf",
  },

  about: {
    photo: "/images/about-portrait.jpg", // TODO: replace with your own photo in /public
    lead: "Python developer with about 2 years of backend experience in Django, FastAPI and PostgreSQL, now building Generative AI apps: RAG chatbots and tool-calling agents served through FastAPI.",
    // "**bold**" is rendered bold.
    readme: [
      "To me, **backend development is the backbone of every great product**: systems that are fast, reliable and scalable.",
      "I started with **Django REST APIs** serving 10,000+ requests a day, and learned to love debugging slow queries and designing clean APIs that hold up under real traffic.",
      "Python is what connects that work to AI. The same ecosystem lets me ship a production API and an intelligent feature on top of it.",
      "Today I build **RAG pipelines** that ground LLM answers in verified data with **ChromaDB** and **FAISS**, and **AI agents** that use tools to finish multi-step tasks.",
    ],
    facts: [
      ["role", "Python + AI/ML Developer"],
      ["based", "Ahmedabad, India"],
      ["work", "Open to remote"],
      ["experience", "~2 years backend"],
      ["focus", "RAG · AI agents · APIs"],
      ["education", "MCA, L.J. Institute"],
    ] as [string, string][],
    funFacts: [] as string[],
    values: [
      { title: "Backend is the backbone", text: "Fast, reliable, scalable systems come first; everything else is built on them." },
      { title: "Ground AI in real data", text: "Answers should come from verified sources, not from the model's imagination." },
      { title: "Test what you ship", text: "Tools, memory and endpoints all get tests before anything is called done." },
      { title: "Make slow things fast", text: "Profile the query, fix the ORM call, remove the duplicate request." },
    ],
    // Journey on /about
    journey: [
      { year: "2020", title: "BCA begins", text: "Bachelor of Computer Applications at Gujarat University.", role: "software" as Role },
      { year: "2022", title: "Django developer", text: "REST APIs at InfoLabz serving 10,000+ requests a day.", role: "software" as Role },
      { year: "2023", title: "MCA", text: "Master of Computer Applications at L.J. Institute of Engineering & Technology.", role: "aiml" as Role },
      { year: "2025", title: "Full stack", text: "React components and API integrations for FreshDrop at AdvikElectrotech.", role: "fullstack" as Role },
      { year: "2026", title: "Generative AI", text: "Python developer at Enego; RAG chatbots and tool-calling agents.", role: "ai" as Role },
    ],
    whatIDo: [
      { role: "software" as Role, text: "Django and FastAPI backends with REST APIs, JWT auth, role-based access and tuned PostgreSQL queries." },
      { role: "fullstack" as Role, text: "React components wired to REST APIs, with fewer bugs and faster pages." },
      { role: "aiml" as Role, text: "Data work with NumPy, Pandas and scikit-learn, measured with BERTScore, ROUGE and Precision@k." },
      { role: "ai" as Role, text: "RAG pipelines, re-ranking and ReAct agents with LangChain, served through FastAPI." },
    ],
    beyond: [
      "Debugging complex systems and optimising slow queries",
      "Building systems that turn data into real value",
      "NLP that makes search and conversation feel natural",
      "Agents that automate multi-step, multi-tool workflows",
    ],
  },

  stats: [
    { value: 2, suffix: "+", label: "years building backends" },
    { value: 3, suffix: "", label: "developer internships" },
    { value: 10, suffix: "k+", label: "API requests served daily" },
    { value: 55, suffix: "", label: "pytest tests on one AI agent" },
  ],

  // Leave href empty ("") or "#" to hide a profile
  socials: [
    { label: "GitHub", href: "https://github.com/Navinrajput2712", handle: "@Navinrajput2712" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/navin-rajput-036894235", handle: "in/navin-rajput" },
    { label: "X", href: "", handle: "" },
    { label: "Kaggle", href: "", handle: "" },
    { label: "Hugging Face", href: "", handle: "" },
    { label: "LeetCode", href: "", handle: "" },
  ],

  contactFaq: [
    { q: "What kind of roles are you looking for?", a: "Python backend, AI/ML and Generative AI engineering roles, where I can build APIs and the AI features that run on them." },
    { q: "Are you open to remote work?", a: "Yes. I'm based in Ahmedabad (IST) and open to remote teams as well as on-site roles." },
    { q: "What do you work with day to day?", a: "Python, Django, FastAPI and PostgreSQL for backends; LangChain, ChromaDB, FAISS and Llama models for AI features." },
  ],

  lastUpdated: "2026-12-08", // résumé + /now "last updated"
};

// A link is shown only when it's set and not a placeholder
export const realHref = (href?: string) => (href && href !== "#" ? href : undefined);
export const socials = () => site.socials.filter((s) => realHref(s.href));

export type NavItem = { href: string; file: string; kind: FileKind; label: string; text: string };

// Editor tabs in the navbar (desktop) and the full-screen menu (mobile)
export const tabs: NavItem[] = [
  { href: "/", file: "home.tsx", kind: "tsx", label: "Home", text: "Start here" },
  { href: "/about", file: "about.md", kind: "md", label: "About me", text: "Story and journey" },
  { href: "/skills", file: "skills.json", kind: "json", label: "Skills", text: "Languages and tools" },
  { href: "/projects", file: "projects/", kind: "dir", label: "Projects", text: "Case studies" },
  { href: "/ai-lab", file: "ai-lab.ipynb", kind: "ipynb", label: "AI Lab", text: "Live demos" },
  { href: "/blog", file: "blog/", kind: "dir", label: "Writing", text: "Articles" },
  { href: "/resume", file: "resume.pdf", kind: "pdf", label: "Résumé", text: "Per role, with PDF" },
  { href: "/contact", file: "contact.sh", kind: "sh", label: "Contact", text: "Say hello" },
];

// Behind the "…" tab
export const moreTabs: NavItem[] = [
  { href: "/experience", file: "git log", kind: "git", label: "Experience", text: "Work history" },
  { href: "/achievements", file: "achievements.md", kind: "md", label: "Achievements", text: "Awards and certificates" },
  { href: "/services", file: "services.yml", kind: "txt", label: "Services", text: "Freelance work" },
  { href: "/uses", file: "package.json", kind: "json", label: "Uses", text: "My setup" },
  { href: "/now", file: "now.md", kind: "md", label: "Now", text: "This month" },
];

export const allPages = [...tabs, ...moreTabs];
