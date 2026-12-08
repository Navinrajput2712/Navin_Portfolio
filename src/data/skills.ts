// Skills from the résumé, grouped the same way. Levels are a self-assessment: edit freely.
//  icon        → key in src/lib/tech.tsx (react-icons). Unknown keys show a monogram.
//  brandColor  → logo colour and glow. "var(--color-text)" for black/white logos.
//  note        → one line on where or how you used it.
//  related projects come from each project's `stack`, plus `extra` slugs for concepts (RAG, agents…).
import type { Role } from "./roles";
import { projects } from "./projects";

export type Level = "advanced" | "proficient" | "familiar";
export type SkillCategory = "Languages" | "Generative AI" | "LLMs & Vector DBs" | "Machine Learning" | "Backend" | "Frontend" | "Databases & Tools";

export type Skill = {
  name: string;
  icon: string;
  brandColor: string;
  category: SkillCategory;
  roles: Role[];
  level: Level;
  note: string;
  relatedProjects: string[]; // project slugs
};

/** Filled segments out of 5 on the skill meter */
export const levelSteps: Record<Level, number> = { advanced: 5, proficient: 4, familiar: 2 };
export const levelRank: Record<Level, number> = { advanced: 0, proficient: 1, familiar: 2 };
export const levelLabel: Record<Level, string> = { advanced: "Advanced", proficient: "Proficient", familiar: "Familiar" };

const FG = "var(--color-text)";
const usedIn = (name: string, extra: string[]) => {
  const k = name.toLowerCase();
  const fromStack = projects.filter((p) => p.stack.some((t) => t.toLowerCase() === k)).map((p) => p.slug);
  return Array.from(new Set([...fromStack, ...extra]));
};
const sk = (name: string, brandColor: string, category: SkillCategory, roles: Role[], level: Level, note: string, extra: string[] = []): Skill => ({
  name,
  icon: name.toLowerCase(),
  brandColor,
  category,
  roles,
  level,
  note,
  relatedProjects: usedIn(name, extra),
});

export const skills: Skill[] = [
  // Languages
  sk("Python", "#3776AB", "Languages", ["software", "aiml", "ai"], "advanced", "OOP, APIs, data work and every AI project."),
  sk("SQL", "#4479A1", "Languages", ["software", "fullstack", "aiml"], "proficient", "Query tuning on PostgreSQL behind busy APIs.", ["infolabz-rest-apis"]),
  sk("JavaScript", "#F7DF1E", "Languages", ["fullstack"], "proficient", "React features and Express APIs at AdvikElectrotech."),
  sk("Bash", "#4EAA25", "Languages", ["software"], "familiar", "Scripts for setup, deploys and Docker."),

  // Generative AI
  sk("LangChain", FG, "Generative AI", ["ai"], "advanced", "Chains, retrievers and agents in all three AI projects."),
  sk("RAG", "#22D3EE", "Generative AI", ["ai"], "advanced", "Grounding answers in documents with cited sources.", ["finbot", "multi-pdf-chat"]),
  sk("Prompt engineering", "#A78BFA", "Generative AI", ["ai"], "advanced", "System prompts that keep answers grounded and on format.", ["finbot", "tool-agent", "multi-pdf-chat"]),
  sk("Embeddings", "#F472B6", "Generative AI", ["ai", "aiml"], "proficient", "Chunk, embed and index for semantic search.", ["finbot", "multi-pdf-chat"]),
  sk("Re-ranking", "#FBBF24", "Generative AI", ["ai"], "proficient", "A second pass that puts the best chunks first.", ["finbot"]),
  sk("AI agents", "#34D399", "Generative AI", ["ai"], "proficient", "ReAct agent with 6 tools and an 8-step limit.", ["tool-agent"]),

  // LLMs & vector DBs
  sk("NVIDIA NIM", "#76B900", "LLMs & Vector DBs", ["ai"], "proficient", "Hosted LLM and embedding models for FinBot."),
  sk("Groq", "#F55036", "LLMs & Vector DBs", ["ai"], "proficient", "Fast Llama 3 inference for the agent and PDF chatbot."),
  sk("Gemini API", "#8E75B2", "LLMs & Vector DBs", ["ai"], "familiar", "Google's models for prototypes and comparisons."),
  sk("Sentence Transformers", "#FFD21E", "LLMs & Vector DBs", ["ai", "aiml"], "proficient", "Local embeddings for the PDF chatbot."),
  sk("ChromaDB", "#FF6446", "LLMs & Vector DBs", ["ai"], "proficient", "71,437 chunks indexed for FinBot."),
  sk("FAISS", "#0866FF", "LLMs & Vector DBs", ["ai", "aiml"], "proficient", "Top-5 similarity search over uploaded PDFs."),

  // Machine learning
  sk("NumPy", "#4DABCF", "Machine Learning", ["aiml"], "proficient", "Arrays and maths under the data work."),
  sk("Pandas", "#E70488", "Machine Learning", ["aiml"], "proficient", "Cleaning and exploring tabular data."),
  sk("scikit-learn", "#F7931E", "Machine Learning", ["aiml"], "familiar", "Classic models from the data science courses."),
  sk("LLM evaluation", "#60A5FA", "Machine Learning", ["aiml", "ai"], "proficient", "BERTScore, ROUGE and Precision@k on real test questions.", ["finbot"]),

  // Backend
  sk("Django", "#44B78B", "Backend", ["software", "fullstack"], "advanced", "Multi-user platforms at InfoLabz and Enego."),
  sk("Django REST Framework", "#A30000", "Backend", ["software"], "advanced", "REST APIs serving 10k+ requests a day."),
  sk("FastAPI", "#009688", "Backend", ["software", "ai"], "advanced", "Async APIs in front of the AI projects."),
  sk("Pydantic", "#E92063", "Backend", ["software", "ai"], "proficient", "Typed request and tool schemas."),
  sk("JWT", FG, "Backend", ["software", "fullstack"], "proficient", "Token auth for multi-user APIs."),
  sk("RBAC", "#F87171", "Backend", ["software"], "proficient", "Role-based access for users and admins.", ["infolabz-rest-apis"]),

  // Frontend
  sk("React", "#61DAFB", "Frontend", ["fullstack"], "proficient", "Responsive pages and components for FreshDrop."),
  sk("Node.js", "#5FA04E", "Frontend", ["fullstack"], "familiar", "The runtime behind the FreshDrop APIs."),
  sk("Express", FG, "Frontend", ["fullstack"], "familiar", "REST endpoints for the FreshDrop platform."),
  sk("Streamlit", "#FF4B4B", "Frontend", ["ai", "aiml"], "proficient", "Quick UIs for the RAG chatbots."),

  // Databases & tools
  sk("PostgreSQL", "#4169E1", "Databases & Tools", ["software", "fullstack"], "advanced", "Main database for the Django platforms."),
  sk("SQLite", "#0F80CC", "Databases & Tools", ["software", "ai"], "proficient", "Light storage for chat history and prototypes."),
  sk("Docker", "#2496ED", "Databases & Tools", ["software", "ai", "aiml", "fullstack"], "proficient", "Every AI project ships with a Docker setup."),
  sk("Docker Compose", "#2496ED", "Databases & Tools", ["software", "ai"], "proficient", "API, UI and database started with one command.", ["tool-agent"]),
  sk("pytest", "#0A9EDC", "Databases & Tools", ["software", "ai"], "proficient", "55 tests on the agent, 25 on the PDF chatbot."),
  sk("Git", "#F05032", "Databases & Tools", ["software", "fullstack", "aiml", "ai"], "advanced", "Branching and release rules at Enego."),
  sk("GitHub", FG, "Databases & Tools", ["software", "fullstack", "aiml", "ai"], "advanced", "All personal projects live here.", ["finbot", "tool-agent", "multi-pdf-chat"]),
  sk("Postman", "#FF6C37", "Databases & Tools", ["software", "fullstack"], "proficient", "Testing and documenting every endpoint."),
];

export const skillCategories: SkillCategory[] = ["Languages", "Generative AI", "LLMs & Vector DBs", "Backend", "Machine Learning", "Databases & Tools", "Frontend"];

// Short ids and a one-line description for each category section on /skills
export const categoryInfo: Record<SkillCategory, { id: string; text: string }> = {
  Languages: { id: "languages", text: "Python first, with SQL and JavaScript where the job needs them." },
  "Generative AI": { id: "generative-ai", text: "The building blocks of my RAG chatbots and AI agent." },
  "LLMs & Vector DBs": { id: "llms-vector-dbs", text: "Model providers and vector stores I've shipped with." },
  "Machine Learning": { id: "machine-learning", text: "Data handling and honest evaluation of model output." },
  Backend: { id: "backend", text: "Django and FastAPI services with auth, roles and fast queries." },
  Frontend: { id: "frontend", text: "Enough front end to ship a full feature, or a quick AI demo." },
  "Databases & Tools": { id: "databases-tools", text: "Storage, testing and the tools that get code to production." },
};

/** The six skills shown large at the top of /skills and on the home page */
export const coreStack: { name: string; tag: string }[] = [
  { name: "Python", tag: "Core language" },
  { name: "Django", tag: "Backends" },
  { name: "FastAPI", tag: "AI APIs" },
  { name: "LangChain", tag: "RAG & agents" },
  { name: "PostgreSQL", tag: "Data" },
  { name: "Docker", tag: "Shipping" },
];

// One per role (used by the chat knowledge base)
export const disciplines: { id: Role; title: string; short: string; text: string; work: string[]; tools: string[] }[] = [
  { id: "software", title: "Python backend development", short: "APIs, auth, performance", text: "Django and FastAPI backends that stay fast and secure as users grow.", work: ["REST APIs with Django REST Framework", "JWT auth and role-based access", "Query tuning on PostgreSQL"], tools: ["Python", "Django", "FastAPI", "PostgreSQL", "Docker", "Git"] },
  { id: "fullstack", title: "Full stack development", short: "React and APIs", text: "Features from the API to the page, as built during the AdvikElectrotech internship.", work: ["React pages and components", "Express REST endpoints", "Fixing production bugs"], tools: ["React", "JavaScript", "Node.js", "Express"] },
  { id: "aiml", title: "AI and machine learning", short: "Data, embeddings, evaluation", text: "Clean data and honest numbers: every AI project is measured on real test questions.", work: ["Data cleaning with Pandas and NumPy", "Embeddings and similarity search", "BERTScore, ROUGE and Precision@k"], tools: ["NumPy", "Pandas", "scikit-learn", "Sentence Transformers", "FAISS"] },
  { id: "ai", title: "Generative AI engineering", short: "RAG, agents, LLM APIs", text: "RAG pipelines that cite their sources and agents that know when to stop.", work: ["RAG with re-ranking", "ReAct agents with tool calling", "Testing and Docker setups"], tools: ["LangChain", "ChromaDB", "FAISS", "NVIDIA NIM", "Groq"] },
];

// Everyday tools shown on /skills
export const tools = ["VS Code", "Git", "GitHub", "Docker", "Postman", "pytest", "Streamlit", "PostgreSQL", "Jupyter"];

// "Currently learning" on /skills. Progress is a rough self-estimate.
export const learning = [
  { name: "LangGraph", note: "multi-step agents with state", progress: 0.4 },
  { name: "LLM evaluation", note: "automated test sets for RAG", progress: 0.55 },
  { name: "MLOps basics", note: "serving and monitoring models", progress: 0.25 },
];
