// What you offer on /services.
import type { Role } from "./roles";

export type ServiceIcon = "web" | "api" | "ml" | "rag" | "automation";

export const services: { title: string; icon: ServiceIcon; image: string; role: Role; text: string; deliverables: string[]; stack: string[]; relatedProjects: string[] }[] = [
  {
    title: "Django & FastAPI backends",
    icon: "api",
    image: "/images/laptop-notes.jpg",
    role: "software",
    text: "REST APIs that stay fast and secure as usage grows.",
    deliverables: ["API design and implementation", "JWT login and role-based access", "Query tuning and API docs"],
    stack: ["Django", "FastAPI", "PostgreSQL", "Docker"],
    relatedProjects: ["infolabz-rest-apis", "enego-automation"],
  },
  {
    title: "RAG chatbots",
    icon: "rag",
    image: "/images/phone.jpg",
    role: "ai",
    text: "Assistants that answer from your own documents instead of guessing.",
    deliverables: ["Ingestion, chunking and embeddings", "Vector search with re-ranking", "FastAPI backend and a simple UI"],
    stack: ["LangChain", "ChromaDB", "FAISS", "FastAPI"],
    relatedProjects: ["finbot", "multi-pdf-chat"],
  },
  {
    title: "AI agents with tool calling",
    icon: "automation",
    image: "/images/hero-galaxy.jpg",
    role: "ai",
    text: "Agents that use tools like search, calculators and your data to finish multi-step tasks.",
    deliverables: ["ReAct agent with custom tools", "Session memory and step limits", "Tests and a Docker setup"],
    stack: ["LangChain", "Groq", "Pydantic", "pytest"],
    relatedProjects: ["tool-agent"],
  },
  {
    title: "Workflow automation",
    icon: "ml",
    image: "/images/flatlay.jpg",
    role: "aiml",
    text: "Scripts and pipelines that take repetitive data work off your team's plate.",
    deliverables: ["Workflow audit", "Automated data processing", "APIs your other tools can call"],
    stack: ["Python", "Pandas", "Django", "PostgreSQL"],
    relatedProjects: ["enego-automation"],
  },
  {
    title: "React front ends",
    icon: "web",
    image: "/images/desk.jpg",
    role: "fullstack",
    text: "React components wired to your APIs, with fewer bugs and faster pages.",
    deliverables: ["Responsive React components", "REST API integration", "Bug fixing and performance work"],
    stack: ["React", "JavaScript", "Node.js", "Express"],
    relatedProjects: ["freshdrop"],
  },
];

// Delivery pipeline on /services: each stage lights up like a CI job as you scroll.
export const process = [
  { id: "discover", title: "Discover", text: "A 30-minute call to understand the users, the data and what success looks like.", time: "day 1" },
  { id: "propose", title: "Propose", text: "A short written plan with scope, milestones and a fixed price or weekly rate.", time: "day 3" },
  { id: "build", title: "Build", text: "Weekly demos of working software, with code in your repository from day one.", time: "weeks 1–n" },
  { id: "test", title: "Test", text: "Automated tests, evaluation for AI features, and a review with your team.", time: "every PR" },
  { id: "deploy", title: "Deploy", text: "Ship with monitoring, alerts, docs, a handover session and two weeks of fixes.", time: "launch" },
];

export const servicesFaq = [
  { q: "Do you work fixed-price or hourly?", a: "Either. Fixed price for well-defined projects, a weekly rate for ongoing work." },
  { q: "Can you work with our existing team?", a: "Yes. I'm used to working with frontend teams, Git branching rules and planned releases." },
  { q: "Who owns the code?", a: "You do. Everything lives in your repositories from the first commit." },
  { q: "Which LLM providers do you use?", a: "Whichever fits your data and budget. I've built with Llama models on NVIDIA NIM and Groq, and with the Gemini API." },
];
