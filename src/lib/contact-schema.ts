import { z } from "zod";

export const purposes = ["Job", "Freelance", "Collaboration", "Other"] as const;
export const budgets = ["Under $5k", "$5k – $15k", "$15k – $50k", "$50k+"] as const;

export const contactSchema = z
  .object({
    purpose: z.enum(purposes),
    name: z.string().trim().min(2, "Please add your name.").max(100),
    email: z.string().trim().email("Please use a valid email address.").max(200),
    company: z.string().trim().max(120).default(""),
    budget: z.string().max(40).default(""),
    message: z.string().trim().min(10, "A few more words, please (10+ characters).").max(4000),
    website: z.string().max(0, "Bot detected.").default(""), // honeypot: must stay empty
  })
  .strict();

export type ContactInput = z.infer<typeof contactSchema>;
