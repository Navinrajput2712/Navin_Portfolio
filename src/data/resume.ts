// Web résumé on /resume. One résumé, tailored per role:
// each bullet lists the roles it's shown for.
import type { Role } from "./roles";

export type ResumeKey = "general" | "fullstack" | "aiml" | "ai";
export const resumeKeyForRole = (r: Role | "all"): ResumeKey => (r === "all" || r === "software" ? "general" : r);
export const resumeLabels: Record<ResumeKey, string> = {
  general: "Python Backend Developer",
  fullstack: "Full Stack Developer",
  aiml: "AI / ML Developer",
  ai: "Generative AI Engineer",
};

const ALL: ResumeKey[] = ["general", "fullstack", "aiml", "ai"];

export const resume = {
  summary: {
    general: "Python developer with about 2 years of backend experience in Django, FastAPI and PostgreSQL: REST APIs with JWT auth and role-based access, tuned queries and automated workflows.",
    fullstack: "Developer who builds Django and FastAPI backends and the React front ends on top of them, with REST API integrations, bug fixing and performance work.",
    aiml: "Python developer working with NumPy, Pandas and scikit-learn, measuring results with BERTScore, ROUGE and Precision@k, and serving models through FastAPI.",
    ai: "Python developer with about 2 years of backend experience, now building Generative AI apps: RAG chatbots and a tool-calling AI agent with LangChain, ChromaDB, FAISS and Llama models, served through FastAPI.",
  } as Record<ResumeKey, string>,

  skills: {
    general: ["Python (OOP)", "SQL", "Django", "Django REST Framework", "FastAPI", "Pydantic", "JWT / RBAC", "PostgreSQL", "SQLite", "Docker", "pytest", "Postman", "Git"],
    fullstack: ["Python", "JavaScript", "React", "Express.js", "Django", "FastAPI", "REST APIs", "PostgreSQL", "Docker", "Git"],
    aiml: ["Python", "NumPy", "Pandas", "scikit-learn", "Sentence Transformers", "Embeddings", "BERTScore", "ROUGE", "Precision@k", "FastAPI", "Streamlit"],
    ai: ["LLMs", "Prompt Engineering", "RAG", "Embeddings", "Re-ranking", "AI Agents (ReAct, Tool Calling)", "LangChain", "NVIDIA NIM", "Groq", "Gemini API", "ChromaDB", "FAISS", "FastAPI"],
  } as Record<ResumeKey, string[]>,

  experience: [
    {
      role: "Python Developer Intern",
      company: "Enego Startup Advisory Pvt. Ltd.",
      period: "Feb 2026 – Present",
      bullets: [
        { text: "Built Django modules and REST APIs for 3 internal platforms, cutting manual processing work by 30%.", for: ALL },
        { text: "Automated 5+ data processing workflows, saving the advisory team 10+ hours every week.", for: ["general", "aiml", "ai"] as ResumeKey[] },
        { text: "Set up Git branching, testing rules and planned releases, keeping API uptime above 99%.", for: ["general", "fullstack"] as ResumeKey[] },
      ],
    },
    {
      role: "Software Engineer Intern",
      company: "AdvikElectrotech",
      period: "Apr 2025 – Jun 2025",
      bullets: [
        { text: "Built React components and REST API integrations for FreshDrop; fixed 15+ production bugs, cutting user-reported issues by 40%.", for: ALL },
        { text: "Made pages load 20% faster by refactoring components and removing duplicate API calls.", for: ["fullstack", "general"] as ResumeKey[] },
      ],
    },
    {
      role: "Python Django Developer Intern",
      company: "InfoLabz",
      period: "Jun 2022 – May 2023",
      bullets: [
        { text: "Built and deployed REST APIs serving 10,000+ requests a day at 99.8% uptime, with JWT login and role-based access for multi-user systems.", for: ALL },
        { text: "Tuned PostgreSQL queries and Django ORM code, cutting API response time by 40% and peak server load by 25%.", for: ["general", "fullstack", "ai"] as ResumeKey[] },
        { text: "Shipped 3 features with the frontend team and wrote the Postman API docs the team used as its integration reference.", for: ["general", "fullstack"] as ResumeKey[] },
      ],
    },
  ],

  projects: [
    { name: "FinBot: AI Financial Assistant (RAG)", text: "RAG over 71,437 chunks with BGE embeddings, ChromaDB and a cross-encoder re-ranker; Llama 3.1 on NVIDIA NIM; 20 of 20 test questions answered at about 2 s each.", for: ["ai", "aiml", "general"] as ResumeKey[] },
    { name: "AI Agent with Tool Calling", text: "ReAct agent with 6 tools on Groq's Llama 3, served through FastAPI with session memory; 55 pytest tests; Docker Compose.", for: ["ai", "general"] as ResumeKey[] },
    { name: "Multi-PDF Q&A Chatbot", text: "LangChain, FAISS and local MiniLM embeddings over several PDFs; Llama 3.3 70B on Groq; chat memory and 25 pytest tests.", for: ["ai", "aiml"] as ResumeKey[] },
    { name: "FreshDrop Web Platform", text: "React components and Express.js API integrations; 15+ production bugs fixed and pages 20% faster.", for: ["fullstack"] as ResumeKey[] },
  ],

  education: "MCA, L.J. Institute of Engineering & Technology, 2023 – 2025 · BCA, Gujarat University, 2020 – 2023",
  certifications: "Generative AI: Introduction and Applications (IBM) · Claude Code in Action (Anthropic) · Python for Data Science (IBM)",
};
