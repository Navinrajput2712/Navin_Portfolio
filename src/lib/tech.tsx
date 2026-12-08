// Logo registry: technology name → real brand logo (react-icons / Simple Icons) + brand colour.
// Logos come unchanged from the icon libraries. Names without a library logo fall back to a
// neutral monogram tile (see TechLogo), never a hand-drawn copy.
import type { IconType } from "react-icons";
import {
  SiPython, SiJavascript, SiTypescript, SiCplusplus, SiGo, SiReact, SiNextdotjs, SiTailwindcss, SiRedux, SiHtml5,
  SiNodedotjs, SiExpress, SiNestjs, SiFastapi, SiDjango, SiGraphql, SiPostgresql, SiMongodb, SiRedis, SiMysql, SiSupabase,
  SiDocker, SiKubernetes, SiGooglecloud, SiVercel, SiGithubactions, SiLinux, SiGit, SiPytorch, SiTensorflow, SiScikitlearn,
  SiNumpy, SiPandas, SiOpencv, SiJupyter, SiHuggingface, SiMlflow, SiAnthropic, SiLangchain, SiPrisma, SiStripe, SiOnnx,
  SiCursor, SiNeovim, SiFigma, SiPostman, SiWeightsandbiases, SiLinear, SiNotion, SiGithub, SiX, SiKaggle, SiLeetcode,
  SiObsidian, SiRaycast, SiApple, SiNvidia, SiOpentelemetry, SiTerraform, SiFirebase, SiApacheairflow, SiRust, SiOllama,
  SiSocketdotio, SiGhostty, SiGnubash, SiCoursera, SiSqlite, SiStreamlit, SiPytest, SiPydantic, SiGooglegemini,
  SiJsonwebtokens, SiMeta,
} from "react-icons/si";
import { FaAws, FaJava, FaCss3, FaLinkedin } from "react-icons/fa6";
import {
  TbBrandOpenai, TbBrandVscode, TbSql, TbVector, TbDatabaseSearch, TbPrompt, TbVectorTriangle, TbArrowsSort, TbRobot,
  TbShieldLock, TbChartBar, TbBolt, TbDatabase, TbApi,
} from "react-icons/tb";

export type TechInfo = { Icon?: IconType; color: string };

// "fg" = the brand's logo is black/white: use the current text colour so it shows in both themes.
const FG = "var(--color-text)";

const registry: Record<string, TechInfo> = {
  python: { Icon: SiPython, color: "#3776AB" },
  javascript: { Icon: SiJavascript, color: "#F7DF1E" },
  typescript: { Icon: SiTypescript, color: "#3178C6" },
  java: { Icon: FaJava, color: "#F89820" },
  "c++": { Icon: SiCplusplus, color: "#00599C" },
  sql: { Icon: TbSql, color: "#4479A1" },
  go: { Icon: SiGo, color: "#00ADD8" },
  rust: { Icon: SiRust, color: "#DEA584" },
  bash: { Icon: SiGnubash, color: "#4EAA25" },
  react: { Icon: SiReact, color: "#61DAFB" },
  "next.js": { Icon: SiNextdotjs, color: FG },
  "tailwind css": { Icon: SiTailwindcss, color: "#06B6D4" },
  redux: { Icon: SiRedux, color: "#764ABC" },
  html5: { Icon: SiHtml5, color: "#E34F26" },
  css3: { Icon: FaCss3, color: "#1572B6" },
  "node.js": { Icon: SiNodedotjs, color: "#5FA04E" },
  express: { Icon: SiExpress, color: FG },
  nestjs: { Icon: SiNestjs, color: "#E0234E" },
  fastapi: { Icon: SiFastapi, color: "#009688" },
  django: { Icon: SiDjango, color: "#44B78B" },
  graphql: { Icon: SiGraphql, color: "#E10098" },
  postgresql: { Icon: SiPostgresql, color: "#4169E1" },
  mongodb: { Icon: SiMongodb, color: "#47A248" },
  redis: { Icon: SiRedis, color: "#FF4438" },
  mysql: { Icon: SiMysql, color: "#4479A1" },
  supabase: { Icon: SiSupabase, color: "#3FCF8E" },
  prisma: { Icon: SiPrisma, color: FG },
  docker: { Icon: SiDocker, color: "#2496ED" },
  kubernetes: { Icon: SiKubernetes, color: "#326CE5" },
  aws: { Icon: FaAws, color: "#FF9900" },
  gcp: { Icon: SiGooglecloud, color: "#4285F4" },
  vercel: { Icon: SiVercel, color: FG },
  "github actions": { Icon: SiGithubactions, color: "#2088FF" },
  linux: { Icon: SiLinux, color: "#FCC624" },
  git: { Icon: SiGit, color: "#F05032" },
  terraform: { Icon: SiTerraform, color: "#844FBA" },
  opentelemetry: { Icon: SiOpentelemetry, color: "#F5A800" },
  firebase: { Icon: SiFirebase, color: "#DD2C00" },
  airflow: { Icon: SiApacheairflow, color: "#017CEE" },
  stripe: { Icon: SiStripe, color: "#635BFF" },
  websockets: { Icon: SiSocketdotio, color: FG },
  pytorch: { Icon: SiPytorch, color: "#EE4C2C" },
  tensorflow: { Icon: SiTensorflow, color: "#FF6F00" },
  "scikit-learn": { Icon: SiScikitlearn, color: "#F7931E" },
  numpy: { Icon: SiNumpy, color: "#4DABCF" },
  pandas: { Icon: SiPandas, color: "#E70488" },
  opencv: { Icon: SiOpencv, color: "#5C3EE8" },
  jupyter: { Icon: SiJupyter, color: "#F37626" },
  "hugging face": { Icon: SiHuggingface, color: "#FFD21E" },
  mlflow: { Icon: SiMlflow, color: "#0194E2" },
  onnx: { Icon: SiOnnx, color: "#005CED" },
  "weights & biases": { Icon: SiWeightsandbiases, color: "#FFBE00" },
  openai: { Icon: TbBrandOpenai, color: FG },
  anthropic: { Icon: SiAnthropic, color: FG },
  langchain: { Icon: SiLangchain, color: FG },
  ollama: { Icon: SiOllama, color: FG },
  pgvector: { Icon: TbVector, color: "#4169E1" },
  cuda: { Icon: SiNvidia, color: "#76B900" },
  "vs code": { Icon: TbBrandVscode, color: "#007ACC" },
  cursor: { Icon: SiCursor, color: FG },
  neovim: { Icon: SiNeovim, color: "#57A143" },
  figma: { Icon: SiFigma, color: "#F24E1E" },
  postman: { Icon: SiPostman, color: "#FF6C37" },
  linear: { Icon: SiLinear, color: "#5E6AD2" },
  notion: { Icon: SiNotion, color: FG },
  obsidian: { Icon: SiObsidian, color: "#7C3AED" },
  raycast: { Icon: SiRaycast, color: "#FF6363" },
  ghostty: { Icon: SiGhostty, color: "#3551F3" },
  apple: { Icon: SiApple, color: FG },
  nvidia: { Icon: SiNvidia, color: "#76B900" },
  github: { Icon: SiGithub, color: FG },
  linkedin: { Icon: FaLinkedin, color: "#0A66C2" },
  x: { Icon: SiX, color: FG },
  kaggle: { Icon: SiKaggle, color: "#20BEFF" },
  leetcode: { Icon: SiLeetcode, color: "#FFA116" },
  coursera: { Icon: SiCoursera, color: "#0056D2" },
  "google cloud": { Icon: SiGooglecloud, color: "#4285F4" },
  "amazon web services": { Icon: FaAws, color: "#FF9900" },
  sqlite: { Icon: SiSqlite, color: "#0F80CC" },
  streamlit: { Icon: SiStreamlit, color: "#FF4B4B" },
  pytest: { Icon: SiPytest, color: "#0A9EDC" },
  pydantic: { Icon: SiPydantic, color: "#E92063" },
  "gemini api": { Icon: SiGooglegemini, color: "#8E75B2" },
  jwt: { Icon: SiJsonwebtokens, color: FG },
  faiss: { Icon: SiMeta, color: "#0866FF" },
  "nvidia nim": { Icon: SiNvidia, color: "#76B900" },
  "django rest framework": { Icon: SiDjango, color: "#A30000" },
  "docker compose": { Icon: SiDocker, color: "#2496ED" },
  "sentence transformers": { Icon: SiHuggingface, color: "#FFD21E" },
  // Concepts and tools without a brand logo: plain Tabler glyphs
  rag: { Icon: TbDatabaseSearch, color: "#22D3EE" },
  "prompt engineering": { Icon: TbPrompt, color: "#A78BFA" },
  embeddings: { Icon: TbVectorTriangle, color: "#F472B6" },
  "re-ranking": { Icon: TbArrowsSort, color: "#FBBF24" },
  "ai agents": { Icon: TbRobot, color: "#34D399" },
  rbac: { Icon: TbShieldLock, color: "#F87171" },
  "llm evaluation": { Icon: TbChartBar, color: "#60A5FA" },
  groq: { Icon: TbBolt, color: "#F55036" },
  chromadb: { Icon: TbDatabase, color: "#FF6446" },
  "rest apis": { Icon: TbApi, color: "#2DD4BF" },
};

const alias: Record<string, string> = {
  ts: "typescript", js: "javascript", nextjs: "next.js", next: "next.js", node: "node.js", nodejs: "node.js", tailwind: "tailwind css",
  postgres: "postgresql", k8s: "kubernetes", "google cloud platform": "gcp", "sklearn": "scikit-learn", "huggingface": "hugging face",
  "onnx runtime": "onnx", "vscode": "vs code", "vs code / cursor": "vs code", "html": "html5", "css": "css3", "golang": "go",
  "apache airflow": "airflow", "w&b": "weights & biases", "jupyter + weights & biases": "jupyter", "ghostty + zsh": "ghostty",
  "chat with pdf": "", "socket.io": "websockets", "gemini": "gemini api", "drf": "django rest framework", "jwt authentication": "jwt", "nim": "nvidia nim", "chroma": "chromadb", "agents": "ai agents", "rest api": "rest apis", "github": "github", "twitter": "x", "hf": "hugging face", "dspy": "",
};

export function tech(name: string): TechInfo & { name: string } {
  const k = name.trim().toLowerCase();
  const key = alias[k] ?? k;
  return { name, ...(registry[key] ?? { color: FG }) };
}

export const initials = (name: string) =>
  name
    .replace(/[^A-Za-z0-9+ ]/g, " ")
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join("");
