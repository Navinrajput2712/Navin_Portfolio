// AI Lab demos shown on /ai-lab.
//  kind "api"   → the card calls /api/demos/<slug>. Without LLM_API_KEY it answers in demo mode.
//  kind "embed" → the card loads embedUrl in an iframe after "Load demo" (e.g. a Hugging Face Space).
import type { Role } from "./roles";

export type LabDemo = {
  slug: string;
  title: string;
  description: string;
  model: string;
  kind: "api" | "embed";
  role: Role;
  endpoint?: string;
  embedUrl?: string;
  relatedProject?: string;
  /** shown as the Python call in the notebook cell, e.g. sentiment.predict(text=…) */
  call: string;
  arg: string;
  /** optional document shown above the cell (Q&A demos) */
  context?: string;
  placeholder: string;
  system?: string; // instructions for the model (api demos with LLM_API_KEY)
  sampleInputs: string[];
  // Canned answers used in demo mode (no API key). Keyed by sample input; "default" is used otherwise.
  mock: Record<string, string>;
};

export const demos: LabDemo[] = [
  {
    slug: "summarize",
    title: "Text summariser",
    description: "Paste any text and get a three-bullet summary.",
    model: "Claude (hosted) · demo mode without a key",
    kind: "api",
    role: "ai",
    endpoint: "/api/demos/summarize",
    relatedProject: "multi-pdf-chat",
    call: "summarizer.run",
    arg: "text",
    placeholder: "Paste a paragraph to summarise…",
    system: "Summarise the user's text in exactly three short bullet points starting with •. No preamble.",
    sampleInputs: [
      "Retrieval-augmented generation combines a search step with a language model. The system first finds relevant passages, then asks the model to answer using only those passages, which reduces hallucinations and lets the answer cite sources.",
    ],
    mock: {
      default:
        "• RAG adds a search step before the language model answers.\n• The model answers only from the retrieved passages.\n• This cuts hallucinations and makes citations possible.",
    },
  },
  {
    slug: "sentiment",
    title: "Review sentiment",
    description: "Classifies a product review as positive, neutral or negative, with a confidence score.",
    model: "LLM classifier · demo mode without a key",
    kind: "api",
    role: "aiml",
    endpoint: "/api/demos/sentiment",
    call: "sentiment.predict",
    arg: "text",
    placeholder: "Write a short product review…",
    system: "Classify the sentiment of the product review as Positive, Neutral or Negative. Reply on the first line as '<Label> · <confidence 0-1> confidence', then a line 'Key phrases: ' with up to three quoted phrases. Nothing else.",
    sampleInputs: ["The battery lasts two days and setup took a minute. Love it.", "It works, but the app is slow and the manual is useless."],
    mock: {
      "The battery lasts two days and setup took a minute. Love it.": "Positive · 0.97 confidence\nKey phrases: \"lasts two days\", \"love it\"",
      "It works, but the app is slow and the manual is useless.": "Negative · 0.81 confidence\nKey phrases: \"slow\", \"useless\"",
      default: "Neutral · 0.64 confidence",
    },
  },
  {
    slug: "resume-matcher",
    title: "Résumé ↔ job description matcher",
    description: "Scores how well a résumé fits a job description and lists the gaps worth fixing.",
    model: "Embeddings + Claude (hosted) · demo mode without a key",
    kind: "api",
    role: "ai",
    endpoint: "/api/demos/resume-matcher",
    call: "matcher.score",
    arg: "resume_and_jd",
    placeholder: "RESUME:\n…\n\nJOB DESCRIPTION:\n…",
    system:
      "The user pastes a RESUME and a JOB DESCRIPTION. Reply exactly in this format: first line 'Match: <0-100>%'; then 'Strong: ' with up to three comma-separated matching skills; then 'Gaps: ' with up to three missing requirements; then 'Tip: ' one sentence. Nothing else.",
    sampleInputs: [
      "RESUME:\nBackend engineer, 4 years. Python, FastAPI, PostgreSQL, Docker. Built a RAG search for support docs.\n\nJOB DESCRIPTION:\nAI engineer. Python, LLM APIs, vector databases, evaluation of LLM apps, Kubernetes a plus.",
    ],
    mock: {
      default: "Match: 78%\nStrong: Python, RAG search, API design\nGaps: vector database named, LLM evaluation, Kubernetes\nTip: Name the vector store you used and add one line on how you measured answer quality.",
    },
  },
  {
    slug: "doc-qa",
    title: "Document Q&A",
    description: "Asks questions about a short policy document. Answers cite the line they came from.",
    model: "RAG over one document · Claude (hosted) · demo mode without a key",
    kind: "api",
    role: "ai",
    endpoint: "/api/demos/doc-qa",
    relatedProject: "finbot",
    call: "docs.ask",
    arg: "question",
    context:
      "[1] Employees can work remotely up to three days a week.\n[2] Equipment up to $1,500 is reimbursed once every two years.\n[3] Travel must be booked through the company portal at least 14 days ahead.\n[4] Unused vacation days, up to five, carry over to the next year.",
    placeholder: "Ask about the policy…",
    system:
      "Answer the question using only this document. Cite the line number in brackets, like [2]. If the answer isn't in it, say you don't know.\n\n[1] Employees can work remotely up to three days a week.\n[2] Equipment up to $1,500 is reimbursed once every two years.\n[3] Travel must be booked through the company portal at least 14 days ahead.\n[4] Unused vacation days, up to five, carry over to the next year.",
    sampleInputs: ["How many vacation days carry over?", "Can I work from home every day?"],
    mock: {
      "How many vacation days carry over?": "Up to five unused vacation days carry over to the next year [4].",
      "Can I work from home every day?": "No. Remote work is allowed up to three days a week [1].",
      default: "I can only answer from the policy above, and it doesn't cover that.",
    },
  },
];

export const getDemo = (slug: string) => demos.find((d) => d.slug === slug);

// Models used in my projects
export const models = [
  { name: "Llama 3.1 on NVIDIA NIM", kind: "LLM", where: "FinBot", href: "", note: "answers grounded in retrieved finance documents" },
  { name: "Llama 3 / 3.3 70B on Groq", kind: "LLM", where: "Agent · PDF chatbot", href: "", note: "fast inference for the ReAct agent and Multi-PDF Q&A" },
  { name: "BGE embeddings + cross-encoder", kind: "Retrieval", where: "FinBot", href: "", note: "embed 71,437 chunks, re-rank top 6 to the best 4" },
  { name: "MiniLM (Sentence Transformers)", kind: "Embeddings", where: "PDF chatbot", href: "", note: "local embeddings with top-5 FAISS search" },
];

// Small experiments from my projects
export const experiments = [
  { title: "Re-rank before you answer", result: "A cross-encoder keeps the 4 strongest of the top 6 chunks; FinBot answered 20 of 20 test questions at about 2 seconds each." },
  { title: "Chunk overlap", result: "1,000-character chunks with a 200-character overlap keep sentences that cross a chunk boundary together." },
  { title: "Route live questions", result: "Stock-market questions skip the vector store and go to live yfinance data, so prices are never stale." },
];

// "How I evaluate LLM apps" steps
export const evalSteps = [
  { title: "Write test questions", text: "A fixed set across topics, like FinBot's 20 questions over 5 finance areas." },
  { title: "Score retrieval", text: "Precision@k shows whether the right chunks reached the model." },
  { title: "Score answers", text: "BERTScore and ROUGE compare answers with reference answers." },
  { title: "Test the plumbing", text: "pytest covers tools, memory and endpoints: 55 tests on the agent, 25 on the PDF chatbot." },
  { title: "Watch speed", text: "Track time per answer; FinBot stays around 2 seconds." },
];
