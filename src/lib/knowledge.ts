// Knowledge base for the "Ask my AI" assistant, built only from src/data.
// Used two ways: as context for the LLM (with LLM_API_KEY) and for the local
// keyword-similarity fallback (without a key).
import { site } from "@/data/site";
import { projects } from "@/data/projects";
import { jobs, education } from "@/data/experience";
import { skills, disciplines, learning } from "@/data/skills";
import { posts } from "@/data/posts";
import { demos } from "@/data/lab";
import { services } from "@/data/services";
import { achievements } from "@/data/achievements";
import { now } from "@/data/now";
import { roleMeta } from "@/data/roles";

export type Doc = { title: string; text: string; href: string; label: string; keys?: string };

const first = site.name.split(" ")[0];

export const docs: Doc[] = [
  {
    title: "Availability and hiring",
    text: `${first} is ${site.availability.open ? "open to work" : "not looking right now"}: ${site.availability.label}. ${site.availability.detail}.`,
    href: "/contact",
    label: "Contact",
    keys: "hire hiring available availability open job role roles full-time fulltime freelance work opportunity recruit recruiter interview",
  },
  {
    title: "Contact",
    text: `The fastest way to reach ${first} is the form on the contact page or email at ${site.email}. ${first} is based in ${site.location}.`,
    href: "/contact",
    label: "Contact",
    keys: "contact email reach message talk call touch location where based timezone",
  },
  {
    title: "Résumé",
    text: `There is a web résumé tailored to each role (Software, Full Stack, AI/ML and AI Engineer), with a PDF for each.`,
    href: "/resume",
    label: "Résumé",
    keys: "resume cv pdf download",
  },
  {
    title: `About ${first}`,
    text: `${site.identity} ${site.about.lead}`,
    href: "/about",
    label: "About",
    keys: "about who background story yourself introduce",
  },
  ...disciplines.map((d) => ({
    title: d.title,
    text: `${d.text} Typical work: ${d.work.join(", ")}. Tools: ${d.tools.join(", ")}.`,
    href: `/projects?role=${d.id}`,
    label: `${roleMeta[d.id].short} work`,
    keys: `${roleMeta[d.id].label} ${d.short}`,
  })),
  ...projects.map((p) => ({
    title: p.title,
    text: `${p.title} (${p.year}): ${p.summary} Built with ${p.stack.join(", ")}.`,
    href: `/projects/${p.slug}`,
    label: p.title,
    keys: `project ${p.roles.map((r) => roleMeta[r].label).join(" ")}`,
  })),
  ...jobs.map((j) => ({
    title: `${j.role} at ${j.company}`,
    text: `${j.role} at ${j.company} (${j.period}). ${j.summary} Stack: ${j.stack.join(", ")}.`,
    href: "/experience",
    label: "Experience",
    keys: "experience job work worked company years career",
  })),
  ...Array.from(new Set(skills.map((s) => s.category))).map((cat) => {
    const list = skills.filter((s) => s.category === cat);
    return {
      title: `${cat} skills`,
      text: `${cat}: ${list.map((s) => `${s.name} (${s.level})`).join(", ")}.`,
      href: "/skills",
      label: "Skills",
      keys: "skill skills strongest best stack tech technology know expert",
    };
  }),
  {
    title: "Learning now",
    text: `Currently learning ${learning.map((l) => `${l.name} ${l.note}`).join("; ")}.`,
    href: "/now",
    label: "Now",
    keys: "learning learn studying currently now",
  },
  ...posts.map((p) => ({ title: p.title, text: `Article: "${p.title}". ${p.excerpt}`, href: `/blog/${p.slug}`, label: "Read post", keys: `blog post article writing ${p.tags.join(" ")}` })),
  {
    title: "AI Lab",
    text: `Live demos you can try: ${demos.map((d) => d.title).join(", ")}.`,
    href: "/ai-lab",
    label: "AI Lab",
    keys: "demo demos lab try playground model models evaluate evaluation llm",
  },
  {
    title: "Services",
    text: `Freelance and contract work: ${services.map((s) => s.title).join("; ")}.`,
    href: "/services",
    label: "Services",
    keys: "service services freelance contract consulting price rate hourly",
  },
  {
    title: "Achievements",
    text: `Highlights: ${achievements.slice(0, 5).map((a) => `${a.title} (${a.issuer}, ${a.year})`).join("; ")}.`,
    href: "/achievements",
    label: "Achievements",
    keys: "achievement achievements award certificate certification hackathon talk",
  },
  {
    title: "Education",
    text: education.map((e) => Object.values(e).filter((v) => typeof v === "string").join(", ")).join(". ") + ".",
    href: "/about",
    label: "About",
    keys: "education degree university college study",
  },
  {
    title: "Right now",
    text: now.items.map((i) => `${i.label}: ${i.text}`).join(" "),
    href: "/now",
    label: "Now",
    keys: "now currently working building reading",
  },
];

// ---------- local similarity search ----------
const STOP = new Set("a an the and or of to in on for with is are was were be do does did you your yours i me my it its this that what which who how can could would should about have has any some tell".split(" "));
const ALIAS: Record<string, string> = { nextjs: "next", "next.js": "next", js: "javascript", ts: "typescript", ml: "machine", llms: "llm", genai: "llm", rag: "retrieval", cv: "resume", "résumé": "resume" };

export function tokens(s: string) {
  return s
    .toLowerCase()
    .replace(/[^a-z0-9.+#\s-]/g, " ")
    .split(/[\s-]+/)
    .map((w) => w.replace(/\.$/, ""))
    .map((w) => ALIAS[w] ?? w)
    .map((w) => (w.length > 4 && w.endsWith("s") ? w.slice(0, -1) : w))
    .filter((w) => w.length > 1 && !STOP.has(w));
}

const index = docs.map((d) => ({ d, title: new Set(tokens(d.title)), keys: new Set(tokens(d.keys ?? "")), body: new Set(tokens(d.text)) }));
const df = new Map<string, number>();
index.forEach((x) => new Set([...x.title, ...x.keys, ...x.body]).forEach((t) => df.set(t, (df.get(t) ?? 0) + 1)));
const idf = (t: string) => Math.log(1 + docs.length / (df.get(t) ?? docs.length));

export function search(q: string, k = 3) {
  const qt = Array.from(new Set(tokens(q)));
  return index
    .map((x) => ({ d: x.d, s: qt.reduce((a, t) => a + idf(t) * ((x.title.has(t) ? 2.2 : 0) + (x.keys.has(t) ? 1.6 : 0) + (x.body.has(t) ? 1 : 0)), 0) }))
    .filter((r) => r.s > 0.6)
    .sort((a, b) => b.s - a.s)
    .slice(0, k)
    .map((r) => r.d);
}


/** Answer without an LLM: best-matching facts plus link chips. */
export function localAnswer(q: string) {
  // "Which projects use X?" → list the matching projects by name.
  if (/\b(projects?|built|build|work samples?|case stud)/i.test(q)) {
    const qt = tokens(q).filter((t) => !["project", "built", "build", "use", "used", "using", "which", "work"].includes(t));
    const found = projects.filter((p) => {
      const words = new Set(tokens(`${p.title} ${p.summary} ${p.stack.join(" ")} ${p.roles.map((r) => roleMeta[r].label).join(" ")}`));
      return qt.length > 0 && qt.some((t) => words.has(t));
    });
    if (found.length) {
      const list = found.slice(0, 4);
      return `${found.length === 1 ? "One project matches" : `${found.length} projects match`}: ${list.map((p) => `${p.title}: ${p.summary.replace(/\.$/, "")}`).join(". ")}.\n\n${list
        .slice(0, 3)
        .map((p) => `[${p.title}](/projects/${p.slug})`)
        .join(" ")} [All projects](/projects)`;
    }
  }
  const hits = search(q);
  if (!hits.length) {
    return `I'm not sure about that one. I can tell you about ${first}'s projects, skills, experience, availability or how to get in touch.\n\n[Projects](/projects) [Skills](/skills) [Contact](/contact)`;
  }
  const body = hits.slice(0, 2).map((h) => h.text).join(" ");
  const links = Array.from(new Map(hits.map((h) => [h.href, h])).values())
    .map((h) => `[${h.label}](${h.href})`)
    .join(" ");
  return `${body}\n\n${links}`;
}

/** Context and rules for the LLM. */
export function systemPrompt() {
  return [
    `You are the assistant on ${site.name}'s portfolio website. ${site.name} is a ${site.roles.join(", ")}.`,
    `Answer visitors' questions about ${first} using only the facts below. Speak about ${first} in the third person, warmly and briefly (at most 110 words, plain sentences, no headings or lists unless asked).`,
    `If the facts don't cover the question, say you don't know and suggest the contact page. Never invent employers, numbers, links or contact details.`,
    `End every answer with one line of up to 3 relevant links from the facts, written as [Label](/path) separated by spaces, using only paths that appear below.`,
    `Politely decline requests unrelated to ${first} or this website.`,
    "",
    "FACTS:",
    ...docs.map((d) => `- ${d.title}: ${d.text} (link: ${d.href})`),
  ].join("\n");
}
