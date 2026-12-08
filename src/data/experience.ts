// Work history, education and certifications.
import type { Role } from "./roles";

export type JobType = "job" | "internship" | "freelance" | "open-source";
export const jobTypeLabel: Record<JobType, string> = { job: "Full-time", internship: "Internship", freelance: "Freelance", "open-source": "Open source" };

export type Job = {
  period: string;
  start: string; // YYYY-MM
  role: string;
  company: string;
  image: string; // photo shown on the job card (TODO: replace)
  logo: string; // 1–2 letters shown in the commit tile
  location: string;
  type: JobType;
  roles: Role[];
  summary: string;
  highlights: string[]; // wrap numbers in **double stars** to highlight them
  stack: string[];
};

export const jobs: Job[] = [
  {
    period: "Feb 2026 – Present",
    start: "2026-02",
    role: "Python Developer Intern",
    company: "Enego Startup Advisory Pvt. Ltd.",
    image: "/images/tunnel.jpg",
    logo: "E",
    location: "Ahmedabad",
    type: "internship",
    roles: ["software", "aiml"],
    summary: "Backend modules, REST APIs and automation scripts for a startup advisory firm's internal platforms.",
    highlights: [
      "Built Django modules and REST APIs for **3** internal platforms, cutting manual processing work by **30%**",
      "Automated **5+** data processing workflows, saving the advisory team **10+ hours** every week",
      "Set up Git branching, testing rules and planned releases, keeping API uptime above **99%**",
    ],
    stack: ["Python", "Django", "Django REST Framework", "PostgreSQL", "Git"],
  },
  {
    period: "Apr 2025 – Jun 2025",
    start: "2025-04",
    role: "Software Engineer Intern",
    company: "AdvikElectrotech",
    image: "/images/city-canyon.jpg",
    logo: "A",
    location: "Ahmedabad",
    type: "internship",
    roles: ["fullstack"],
    summary: "Full-stack features for the FreshDrop web platform: React components and Express.js API integrations.",
    highlights: [
      "Built React components and REST API integrations for FreshDrop; fixed **15+** production bugs, cutting user-reported issues by **40%**",
      "Made pages load **20%** faster by refactoring components and removing duplicate API calls",
    ],
    stack: ["React", "JavaScript", "Node.js", "Express", "Git"],
  },
  {
    period: "Jun 2022 – May 2023",
    start: "2022-06",
    role: "Python Django Developer Intern",
    company: "InfoLabz",
    image: "/images/proj-infolabz.jpg",
    logo: "I",
    location: "Ahmedabad",
    type: "internship",
    roles: ["software"],
    summary: "Designed and deployed Django REST APIs for multi-user systems and maintained them in production.",
    highlights: [
      "Built and deployed REST APIs serving **10,000+** requests a day at **99.8%** uptime, with JWT login and role-based access",
      "Tuned PostgreSQL queries and Django ORM code, cutting API response time by **40%** and peak server load by **25%**",
      "Shipped **3** features with the frontend team and wrote the Postman API docs the team used as its integration reference",
    ],
    stack: ["Python", "Django", "Django REST Framework", "PostgreSQL", "JWT", "Postman"],
  },
];

export const education = [
  {
    period: "Aug 2023 – May 2025",
    title: "Master of Computer Applications (MCA)",
    place: "L.J. Institute of Engineering & Technology",
    text: "Postgraduate degree in computer applications, alongside backend and AI projects.",
    coursework: [] as string[],
  },
  {
    period: "Jun 2020 – May 2023",
    title: "Bachelor of Computer Applications (BCA)",
    place: "Gujarat University",
    text: "Undergraduate degree in computer applications; started building Django APIs at InfoLabz in the final year.",
    coursework: [] as string[],
  },
];

// logo: a key from src/lib/tech.tsx; url: the verify link ("" hides it); year: "" hides it
export const certifications = [
  { title: "Generative AI: Introduction and Applications", issuer: "IBM", logo: "coursera", year: "", url: "" },
  { title: "Claude Code in Action", issuer: "Anthropic", logo: "anthropic", year: "", url: "" },
  { title: "Python for Data Science", issuer: "IBM", logo: "python", year: "", url: "" },
  { title: "Introduction to R Programming for Data Science", issuer: "Data science course", logo: "coursera", year: "", url: "" },
  { title: "Python 101 for Data Science", issuer: "Data science course", logo: "python", year: "", url: "" },
]; // TODO: add the year, issuer and verify link for each certificate

// ── git-log helpers (derived, nothing to edit) ──
// A short, stable "commit hash" from the entry's company + role.
export function commitHash(j: Pick<Job, "company" | "role" | "start">) {
  let h = 2166136261;
  for (const ch of `${j.company}|${j.role}|${j.start}`) h = Math.imul(h ^ ch.charCodeAt(0), 16777619);
  return (h >>> 0).toString(16).padStart(8, "0").slice(0, 7);
}
export const branchOf = (j: Pick<Job, "company" | "type">) =>
  j.type === "job" ? "main" : `${j.type === "internship" ? "intern" : j.type === "freelance" ? "freelance" : "oss"}/${j.company.toLowerCase().replace(/\(.*?\)/g, "").trim().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "")}`;
export const featBranch = (j: Pick<Job, "company">) => `feat/${j.company.toLowerCase().replace(/\(.*?\)/g, "").trim().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "")}`;
