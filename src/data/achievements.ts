// Awards, certificates, competitions, talks and coding profiles.

export type AchievementType = "award" | "certificate" | "competition" | "talk" | "publication";
export const achievementTypeLabel: Record<AchievementType, string> = {
  award: "Award",
  certificate: "Certificate",
  competition: "Competition",
  talk: "Talk",
  publication: "Publication",
};

export const achievementStats = [
  { value: 5, label: "Certifications" },
  { value: 3, label: "Developer internships" },
  { value: 10, suffix: "k+", label: "API requests served a day" },
  { value: 80, label: "pytest tests across AI projects" },
];

// Awards, competitions, talks and publications. Add yours here; the section is hidden while the list is empty.
export const achievements: { title: string; type: AchievementType; issuer: string; year: string; text: string; href?: string }[] = [];

export const codingProfiles = [
  { label: "GitHub", stat: "3 GenAI projects", detail: "FinBot, AI agent, Multi-PDF chatbot", href: "https://github.com/Navinrajput2712" },
  { label: "LinkedIn", stat: "Open to work", detail: "AI & backend roles", href: "https://www.linkedin.com/in/navin-rajput-036894235" },
];
