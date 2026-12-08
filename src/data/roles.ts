// The four roles this portfolio covers. Each one has a colour (tint) and a mono "flag" used by the
// terminal filters (--role=ai). Colours must match the --color-role-* tokens in globals.css.

export type Role = "software" | "fullstack" | "aiml" | "ai";
export type RoleOrAll = Role | "all";

export const roleIds: Role[] = ["software", "fullstack", "aiml", "ai"];

export const roleMeta: Record<Role, { label: string; short: string; flag: string; tint: string; blurb: string; logos: string[] }> = {
  software: { label: "Python Backend Developer", short: "Backend", flag: "backend", tint: "#60A5FA", blurb: "Django and FastAPI APIs that stay fast, secure and reliable.", logos: ["Python", "Django", "PostgreSQL"] },
  fullstack: { label: "Full Stack Developer", short: "Full Stack", flag: "fullstack", tint: "#22D3EE", blurb: "React front ends wired to solid REST APIs.", logos: ["React", "JavaScript", "Node.js"] },
  aiml: { label: "AI / ML Developer", short: "AI/ML", flag: "aiml", tint: "#A78BFA", blurb: "Data, models and honest metrics with the Python ML stack.", logos: ["scikit-learn", "Pandas", "NumPy"] },
  ai: { label: "Generative AI Engineer", short: "GenAI", flag: "genai", tint: "#F472B6", blurb: "RAG pipelines and tool-calling agents that answer from real data.", logos: ["LangChain", "FAISS", "NVIDIA NIM"] },
};

export const DEFAULT_TINT = "#A78BFA";

// Photo per role, used on the home role cards. TODO: replace
export const roleImages: Record<Role, string> = {
  software: "/images/towers.jpg",
  fullstack: "/images/desk.jpg",
  aiml: "/images/flatlay.jpg",
  ai: "/images/hero-galaxy.jpg",
};

export const isRole = (v: unknown): v is Role => typeof v === "string" && (roleIds as string[]).includes(v);

export const tintOf = (r?: RoleOrAll | null) => (r && r !== "all" ? roleMeta[r].tint : DEFAULT_TINT);

// CSS variable for a role colour (theme-aware), e.g. var(--color-role-ai)
export const roleVar = (r: Role) => `var(--color-role-${r})`;
