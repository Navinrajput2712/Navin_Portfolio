// Your projects. Each one gets a case-study page at /projects/<slug>.
// Links that are "" or "#" are hidden automatically.
import type { Role } from "./roles";

export type Lang = { name: string; percent: number; color: string };
export type Metric = { value: number; label: string; prefix?: string; suffix?: string; decimals?: number };
export type ArchNode = { id: string; label: string; note?: string; col: number; row: number };

export type Project = {
  slug: string;
  /** cover photo in /public (TODO: replace with a real screenshot) */
  cover: string;
  title: string;
  roles: Role[]; // first one is the primary role (colour)
  date: string; // YYYY-MM, used for sorting
  year: string;
  status: "live" | "shipped" | "in-progress" | "archived" | "open-source";
  role: string;
  client: string;
  team: string;
  duration: string;
  summary: string;
  audience: string; // who it's for
  problem: string;
  solution: string;
  metrics: Metric[];
  architecture: { nodes: ArchNode[]; edges: [string, string][] };
  features: { title: string; text: string; image?: string }[]; // image: optional screenshot path, e.g. "/shots/finbot-search.png"
  // ML block: classic ML (dataset/model/training/eval) or LLM app (retrieval/eval)
  ml?: {
    kind: "ml" | "llm";
    dataset: string;
    model: string;
    training: string;
    eval: { metric: string; baseline: number; ours: number; unit?: string }[];
  };
  challenges: { title: string; text: string }[];
  impact: string[];
  future: string[];
  stack: string[];
  languages: Lang[]; // the language bar on repo cards (percentages add up to 100)
  preview?: string; // optional short screen recording (e.g. "/previews/finbot.mp4"), plays on card hover
  links: { live?: string; github?: string; video?: string };
  featured?: boolean;
  openSource?: boolean;
  relatedPosts?: string[];
};

// GitHub repo for the personal projects. TODO: replace with each project's own repository URL.
const GH = "https://github.com/Navinrajput2712";

export const projects: Project[] = [
  {
    slug: "finbot",
    cover: "/images/proj-finbot.jpg",
    title: "FinBot: AI Financial Assistant",
    roles: ["ai", "aiml", "software"],
    date: "2026-06",
    year: "2026",
    status: "open-source",
    role: "Solo developer",
    client: "Personal project",
    team: "Solo",
    duration: "",
    summary: "A RAG assistant for Indian personal finance that answers from 71,437 chunks of finance Q&A and regulations, with live stock data.",
    audience: "People with questions about tax, mutual funds, insurance and investing rules in India.",
    problem:
      "Finance answers have to be correct and grounded in the actual rules from RBI, SEBI, the income tax department, AMFI and IRDAI. A general chatbot guesses, and it cannot know today's stock prices.",
    solution:
      "A retrieval pipeline over 68,912 finance Q&A pairs and 6 regulatory PDFs, embedded with BGE into ChromaDB. A cross-encoder re-ranker keeps the best 4 of the top 6 chunks, and Llama 3.1 on NVIDIA NIM writes the answer. A router sends stock-market questions to live yfinance data instead.",
    metrics: [
      { value: 71437, label: "chunks indexed" },
      { value: 20, suffix: "/20", label: "test questions answered" },
      { value: 2, prefix: "~", suffix: "s", label: "per answer" },
    ],
    architecture: {
      nodes: [
        { id: "docs", label: "Q&A + PDFs", note: "RBI · SEBI · tax · AMFI · IRDAI", col: 0, row: 0 },
        { id: "embed", label: "BGE embeddings", col: 1, row: 0 },
        { id: "store", label: "ChromaDB", note: "71,437 chunks", col: 2, row: 0 },
        { id: "user", label: "User question", note: "Streamlit · API", col: 0, row: 1 },
        { id: "router", label: "Router", note: "stocks → yfinance", col: 1, row: 1 },
        { id: "rerank", label: "Top 6 → re-rank → 4", col: 2, row: 1 },
        { id: "llm", label: "Llama 3.1", note: "NVIDIA NIM", col: 3, row: 1 },
      ],
      edges: [["docs", "embed"], ["embed", "store"], ["user", "router"], ["router", "rerank"], ["store", "rerank"], ["rerank", "llm"]],
    },
    features: [
      { title: "Re-ranked retrieval", text: "A cross-encoder re-ranker narrows the top 6 retrieved chunks to the best 4 for each answer." },
      { title: "Live market data", text: "A router spots stock-market questions and answers them from live yfinance data." },
      { title: "Upload your own documents", text: "The FastAPI backend accepts PDF and DOCX uploads and adds them to the conversation." },
      { title: "Session history", text: "Chats are stored in SQLite so a conversation can continue where it left off." },
    ],
    challenges: [
      { title: "Too much loosely related context", text: "Plain vector search returned chunks that were close but not useful. A cross-encoder re-ranking step keeps only the 4 strongest." },
      { title: "Questions that need today's numbers", text: "Stock prices change by the minute, so those questions skip retrieval and go to yfinance through a router." },
    ],
    impact: ["Answered 20 of 20 test questions across 5 finance topics", "About 2 seconds per answer", "Packaged with Docker for a one-command start"],
    future: ["Show the source passages next to each answer", "Add more regulatory documents as they are updated"],
    stack: ["Python", "FastAPI", "LangChain", "ChromaDB", "NVIDIA NIM", "Streamlit", "SQLite", "Docker"],
    languages: [{ name: "Python", percent: 100, color: "#3776AB" }],
    links: { github: GH },
    featured: true,
    relatedPosts: ["finbot-reranking"],
  },
  {
    slug: "tool-agent",
    cover: "/images/proj-tool-agent.jpg",
    title: "AI Agent with Tool Calling",
    roles: ["ai", "software"],
    date: "2026-04",
    year: "2026",
    status: "open-source",
    role: "Solo developer",
    client: "Personal project",
    team: "Solo",
    duration: "",
    summary: "A ReAct agent that picks from 6 tools to answer multi-step questions, served through FastAPI and covered by 55 tests.",
    audience: "Developers who want an agent service they can call from any app.",
    problem: "An LLM on its own can't search the web, do exact maths or look up a document. It needs tools, and a way to stop before it loops forever.",
    solution:
      "A LangChain ReAct agent on Groq's Llama 3 that chooses between web search, calculator, document lookup, date/time, unit converter and word counter, and stops within 8 reasoning steps. FastAPI endpoints expose queries, the tool list and session memory.",
    metrics: [
      { value: 6, label: "tools to choose from" },
      { value: 8, label: "max reasoning steps" },
      { value: 55, label: "pytest tests" },
    ],
    architecture: {
      nodes: [
        { id: "client", label: "Client", note: "REST call", col: 0, row: 0 },
        { id: "api", label: "FastAPI", note: "Pydantic validation", col: 1, row: 0 },
        { id: "agent", label: "ReAct agent", note: "Llama 3 on Groq", col: 2, row: 0 },
        { id: "memory", label: "Session memory", col: 1, row: 1 },
        { id: "tools", label: "6 tools", note: "search · calc · docs …", col: 3, row: 0 },
      ],
      edges: [["client", "api"], ["api", "agent"], ["agent", "tools"], ["api", "memory"]],
    },
    features: [
      { title: "Six tools", text: "Web search, calculator, document lookup, date/time, unit converter and word counter." },
      { title: "Step limit", text: "The agent stops within 8 reasoning steps, so it can't loop forever." },
      { title: "Reasoning trace", text: "Each response can include the steps and tool calls the agent made." },
      { title: "Tested and containerised", text: "55 pytest unit and API tests; the service ships with Docker Compose." },
    ],
    challenges: [
      { title: "Runaway loops", text: "Agents can keep calling tools without finishing. A hard limit of 8 reasoning steps keeps every run bounded." },
      { title: "Bad input", text: "Pydantic models validate every request before it reaches the agent." },
    ],
    impact: ["55 passing unit and API tests across tools, memory and endpoints", "Runs anywhere with Docker Compose"],
    future: ["More tools, such as a database query tool", "Streaming responses"],
    stack: ["Python", "LangChain", "Groq", "FastAPI", "Pydantic", "pytest", "Docker"],
    languages: [{ name: "Python", percent: 100, color: "#3776AB" }],
    links: { github: GH },
    featured: true,
    relatedPosts: ["tool-calling-agent"],
  },
  {
    slug: "multi-pdf-chat",
    cover: "/images/proj-multi-pdf.jpg",
    title: "Multi-PDF Q&A Chatbot",
    roles: ["ai", "aiml"],
    date: "2025-12",
    year: "2025",
    status: "open-source",
    role: "Solo developer",
    client: "Personal project",
    team: "Solo",
    duration: "",
    summary: "Upload several PDFs and ask questions across all of them; answers stay inside the documents you gave it.",
    audience: "Students and professionals who work with many long PDFs at once.",
    problem: "Finding one answer across several long PDFs is slow, and general chatbots happily answer from outside the documents.",
    solution:
      "Text is extracted from every PDF, split into 1,000-character chunks with 200 overlap, embedded locally with MiniLM and searched with FAISS (top 5). Llama 3.3 70B on Groq answers, with prompt rules that keep it inside the uploaded documents.",
    metrics: [
      { value: 1000, label: "characters per chunk" },
      { value: 5, prefix: "top ", label: "FAISS matches per question" },
      { value: 25, label: "pytest tests" },
    ],
    architecture: {
      nodes: [
        { id: "pdfs", label: "PDF uploads", col: 0, row: 0 },
        { id: "split", label: "Chunk", note: "1,000 chars · 200 overlap", col: 1, row: 0 },
        { id: "embed", label: "MiniLM", note: "local embeddings", col: 2, row: 0 },
        { id: "q", label: "Question", note: "with chat memory", col: 0, row: 1 },
        { id: "faiss", label: "FAISS top-5", col: 2, row: 1 },
        { id: "llm", label: "Llama 3.3 70B", note: "Groq", col: 3, row: 1 },
      ],
      edges: [["pdfs", "split"], ["split", "embed"], ["embed", "faiss"], ["q", "faiss"], ["faiss", "llm"]],
    },
    features: [
      { title: "Many PDFs at once", text: "Ask one question and get an answer drawn from every uploaded document." },
      { title: "Local embeddings", text: "Sentence Transformers' MiniLM runs locally, so embedding costs nothing." },
      { title: "Stays on topic", text: "Prompt rules limit answers to the uploaded documents." },
      { title: "Chat memory", text: "Follow-up questions keep the context of the conversation." },
    ],
    challenges: [
      { title: "Answers cut off mid-thought", text: "A 200-character overlap between chunks keeps sentences that cross a boundary together." },
      { title: "Answers from outside the PDFs", text: "Prompt rules tell the model to answer only from the retrieved text." },
    ],
    impact: ["25 pytest tests", "Runs as a simple Streamlit app"],
    future: ["Show which PDF and page each answer came from"],
    stack: ["Python", "LangChain", "FAISS", "Sentence Transformers", "Groq", "Streamlit", "pytest"],
    languages: [{ name: "Python", percent: 100, color: "#3776AB" }],
    links: { github: GH },
    featured: true,
    relatedPosts: ["chunking-pdfs-faiss"],
  },
  {
    slug: "infolabz-rest-apis",
    cover: "/images/proj-infolabz.jpg",
    title: "Multi-user REST API Platform",
    roles: ["software"],
    date: "2023-05",
    year: "2022–23",
    status: "shipped",
    role: "Python Django Developer Intern",
    client: "InfoLabz",
    team: "Backend + frontend team",
    duration: "1 year",
    summary: "Django REST APIs with JWT login and role-based access, serving 10,000+ requests a day at 99.8% uptime.",
    audience: "Multi-user systems with different roles and permissions.",
    problem: "Several user types needed secure access to the same data, and some endpoints were slowing down under load.",
    solution:
      "Django REST Framework APIs with JWT authentication and role-based access control, on PostgreSQL. Slow endpoints were fixed by tuning queries and Django ORM code.",
    metrics: [
      { value: 10, suffix: "k+", label: "requests a day" },
      { value: 40, suffix: "%", label: "faster API responses" },
      { value: 99.8, decimals: 1, suffix: "%", label: "uptime" },
    ],
    architecture: {
      nodes: [
        { id: "users", label: "Users", note: "several roles", col: 0, row: 0 },
        { id: "auth", label: "JWT + RBAC", col: 1, row: 0 },
        { id: "api", label: "Django REST API", col: 2, row: 0 },
        { id: "db", label: "PostgreSQL", note: "tuned queries", col: 3, row: 0 },
      ],
      edges: [["users", "auth"], ["auth", "api"], ["api", "db"]],
    },
    features: [
      { title: "JWT login", text: "Token-based authentication for every client." },
      { title: "Role-based access", text: "Each user type sees and changes only what it is allowed to." },
      { title: "Query tuning", text: "Optimised PostgreSQL queries and ORM code cut response time by 40% and peak load by 25%." },
      { title: "API documentation", text: "Postman docs that the frontend team used as its integration reference." },
    ],
    challenges: [{ title: "Slow endpoints at peak", text: "Profiling the ORM calls and tightening queries cut response time by 40% and peak server load by 25%." }],
    impact: ["10,000+ requests a day at 99.8% uptime", "Shipped 3 features with the frontend team"],
    future: [],
    stack: ["Python", "Django", "Django REST Framework", "PostgreSQL", "JWT", "Postman"],
    languages: [{ name: "Python", percent: 100, color: "#3776AB" }],
    links: {},
    featured: true,
    relatedPosts: ["django-api-faster"],
  },
  {
    slug: "enego-automation",
    cover: "/images/proj-enego.jpg",
    title: "Internal Platforms & Workflow Automation",
    roles: ["software", "aiml"],
    date: "2026-02",
    year: "2026",
    status: "in-progress",
    role: "Python Developer Intern",
    client: "Enego Startup Advisory",
    team: "Advisory tech team",
    duration: "Feb 2026 – now",
    summary: "Django modules, REST APIs and automation scripts for 3 internal platforms, saving the team 10+ hours a week.",
    audience: "The advisory team's internal business tools.",
    problem: "A lot of the advisory team's work was manual data processing spread across internal tools.",
    solution: "Django modules and REST APIs for 3 internal platforms, plus automated data-processing workflows, with Git branching, testing rules and planned releases.",
    metrics: [
      { value: 30, suffix: "%", label: "less manual processing" },
      { value: 10, suffix: "+ h", label: "saved every week" },
      { value: 99, prefix: ">", suffix: "%", label: "API uptime" },
    ],
    architecture: {
      nodes: [
        { id: "tools", label: "Internal tools", note: "3 platforms", col: 0, row: 0 },
        { id: "api", label: "Django REST APIs", col: 1, row: 0 },
        { id: "jobs", label: "Automated workflows", note: "5+", col: 2, row: 0 },
        { id: "db", label: "PostgreSQL", col: 1, row: 1 },
      ],
      edges: [["tools", "api"], ["api", "jobs"], ["api", "db"]],
    },
    features: [
      { title: "REST APIs for 3 platforms", text: "Backend modules that serve the firm's internal business tools." },
      { title: "5+ automated workflows", text: "Data-processing jobs that used to be done by hand." },
      { title: "Release process", text: "Git branching, testing rules and planned releases keep uptime above 99%." },
    ],
    challenges: [{ title: "Keeping releases safe", text: "A branching strategy and testing rules before each planned release." }],
    impact: ["Manual processing down 30%", "10+ hours saved every week"],
    future: [],
    stack: ["Python", "Django", "Django REST Framework", "PostgreSQL", "Git"],
    languages: [{ name: "Python", percent: 100, color: "#3776AB" }],
    links: {},
  },
  {
    slug: "freshdrop",
    cover: "/images/proj-freshdrop.jpg",
    title: "FreshDrop Web Platform",
    roles: ["fullstack"],
    date: "2025-06",
    year: "2025",
    status: "shipped",
    role: "Software Engineer Intern",
    client: "AdvikElectrotech",
    team: "Product team",
    duration: "3 months",
    summary: "React components and REST API integrations for the FreshDrop web platform, with faster pages and far fewer bugs.",
    audience: "FreshDrop's web users.",
    problem: "Users were reporting bugs, and some pages were slow because of heavy components and repeated API calls.",
    solution: "Built React components and Express.js API integrations, fixed production bugs, and refactored components to remove duplicate API calls.",
    metrics: [
      { value: 15, suffix: "+", label: "production bugs fixed" },
      { value: 40, suffix: "%", label: "fewer user-reported issues" },
      { value: 20, suffix: "%", label: "faster page loads" },
    ],
    architecture: {
      nodes: [
        { id: "ui", label: "React UI", col: 0, row: 0 },
        { id: "api", label: "Express.js APIs", col: 1, row: 0 },
        { id: "data", label: "Database", col: 2, row: 0 },
      ],
      edges: [["ui", "api"], ["api", "data"]],
    },
    features: [
      { title: "Responsive React components", text: "New UI built to work across screen sizes." },
      { title: "API integrations", text: "Front end wired to the platform's Express.js REST APIs." },
      { title: "Fewer requests", text: "Removing duplicate API calls made pages load 20% faster." },
    ],
    challenges: [{ title: "Bugs in production", text: "Fixed 15+ production bugs, cutting user-reported issues by 40%." }],
    impact: ["User-reported issues down 40%", "Pages 20% faster"],
    future: [],
    stack: ["React", "JavaScript", "Node.js", "Express"],
    languages: [{ name: "JavaScript", percent: 100, color: "#F7DF1E" }],
    links: {},
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);

// A link is shown only when it's set and not a placeholder
export const realLink = (href?: string) => (href && href !== "#" ? href : undefined);

export const allTags = Array.from(new Set(projects.flatMap((p) => p.stack))).sort();

export const allStack = allTags;

export const statusLabel: Record<Project["status"], string> = {
  live: "Live",
  shipped: "Shipped",
  "in-progress": "In progress",
  archived: "Archived",
  "open-source": "Open source",
};
