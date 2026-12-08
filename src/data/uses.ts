// The tools you use, shown on /uses as photo cards.
// `logo` is a name from src/lib/tech.tsx (leave it out for a small monogram).
export type UseItem = { name: string; note: string; logo?: string; href?: string };
export type UseGroup = { key: string; group: string; image: string; items: UseItem[] };

export const usesMeta = { name: "navin-toolkit", version: "2026.12.0", description: "What I use to build backends and AI apps.", license: "MIT" };

export const uses: UseGroup[] = [
  {
    key: "backend",
    group: "Backend",
    image: "/images/desk-setup.jpg",
    items: [
      { name: "Django + DRF", note: "REST APIs, JWT auth, role-based access", logo: "django" },
      { name: "FastAPI", note: "serving AI apps and agents", logo: "fastapi" },
      { name: "Pydantic", note: "request and response validation", logo: "pydantic" },
      { name: "PostgreSQL", note: "main database, tuned queries", logo: "postgresql" },
    ],
  },
  {
    key: "ai",
    group: "AI stack",
    image: "/images/hero-galaxy.jpg",
    items: [
      { name: "LangChain", note: "RAG pipelines and ReAct agents", logo: "langchain" },
      { name: "ChromaDB & FAISS", note: "vector search", logo: "faiss" },
      { name: "NVIDIA NIM & Groq", note: "fast Llama 3 / 3.1 / 3.3 inference", logo: "nvidia" },
      { name: "Sentence Transformers", note: "BGE and MiniLM embeddings", logo: "sentence transformers" },
    ],
  },
  {
    key: "testing",
    group: "Testing & delivery",
    image: "/images/laptop-notes.jpg",
    items: [
      { name: "pytest", note: "unit and API tests", logo: "pytest" },
      { name: "Postman", note: "API testing and docs", logo: "postman" },
      { name: "Docker Compose", note: "one-command local stacks", logo: "docker compose" },
      { name: "Git & GitHub", note: "branching and releases", logo: "github" },
    ],
  },
  {
    key: "prototyping",
    group: "Prototyping & data",
    image: "/images/desk.jpg",
    items: [
      { name: "Streamlit", note: "quick UIs for AI apps", logo: "streamlit" },
      { name: "Pandas & NumPy", note: "data cleaning and analysis", logo: "pandas" },
      { name: "scikit-learn", note: "classic ML and metrics", logo: "scikit-learn" },
      { name: "SQLite", note: "chat history and small apps", logo: "sqlite" },
    ],
  },
];
