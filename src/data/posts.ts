// Blog posts. Drafts written from résumé facts: edit them in your own words before publishing.
// Each paragraph is a string. Special prefixes:
//   "## "      heading (added to the table of contents)
//   "```lang\n" code block (end the string with ```)
//   "> note: " / "> tip: " / "> warn: " callout

import type { Role } from "./roles";

export type PostCategory = "Web Dev" | "Backend" | "ML" | "LLM/AI" | "Career";
export const postCategories: PostCategory[] = ["Web Dev", "Backend", "ML", "LLM/AI", "Career"];
// Which role tint each category uses (social images, accents). null = site accent.
export const categoryRole: Record<PostCategory, Role | null> = { "Web Dev": "fullstack", Backend: "software", ML: "aiml", "LLM/AI": "ai", Career: null };

export type Post = {
  category: PostCategory;
  featured?: boolean;
  slug: string;
  cover: string; // TODO: replace
  title: string;
  date: string; // YYYY-MM-DD
  readTime: string;
  tags: string[];
  excerpt: string;
  content: string[];
};

export const posts: Post[] = [
  {
    slug: "finbot-reranking",
    cover: "/images/blog-kindle.jpg",
    category: "LLM/AI",
    featured: true,
    title: "How re-ranking got FinBot to 20 out of 20",
    date: "2026-11-20",
    readTime: "5 min read",
    tags: ["RAG", "LangChain", "ChromaDB"],
    excerpt: "FinBot searches 71,437 chunks of financial documents. Plain similarity search wasn't enough; a re-ranking step was.",
    content: [
      "FinBot answers questions about financial documents and cites where each answer came from. Behind it sits a ChromaDB index of 71,437 chunks, served through FastAPI with NVIDIA NIM models.",
      "## The problem with top-k",
      "Similarity search finds chunks that look like the question. In finance, many chunks look alike: the same terms, the same tables, different years. The right chunk was often in the results, just not near the top.",
      "## Retrieve wide, then re-rank",
      "The fix was two stages. First retrieve a wider set of candidates, then score each one against the question again and keep only the best few for the prompt.",
      "```python\ncandidates = retriever.invoke(question)          # wide net\nranked = reranker.rank(question, candidates)     # second, stricter pass\ncontext = ranked[:5]\n```",
      "> tip: Measure retrieval on its own. Precision@k told me whether the right chunks reached the prompt, before I ever looked at the answers.",
      "## Measuring it",
      "I wrote 20 test questions with known answers and scored the output with BERTScore and ROUGE. With re-ranking, FinBot answered all 20 correctly, in about 2 seconds each.",
    ],
  },
  {
    slug: "tool-calling-agent",
    cover: "/images/blog-skyline.jpg",
    category: "LLM/AI",
    title: "Building an AI agent that knows when to stop",
    date: "2026-10-02",
    readTime: "5 min read",
    tags: ["Agents", "LangChain", "FastAPI"],
    excerpt: "A ReAct agent with six tools, an eight-step limit and 55 tests: what I learned making tool calling reliable.",
    content: [
      "A language model on its own can't search the web, do exact maths or look something up in a document. Give it tools and it can, but it can also loop forever.",
      "## Six small tools",
      "The agent picks from six tools: web search, calculator, document lookup, date and time, unit converter and word counter. Each one has a Pydantic schema, so the model's arguments are checked before anything runs.",
      "## A hard step limit",
      "Agents sometimes keep calling tools without ever answering. A limit of 8 reasoning steps means every request ends, with an answer or a clear message.",
      "```python\nagent = AgentExecutor(agent=react_agent, tools=tools, max_iterations=8)\n```",
      "## Tests for the plumbing",
      "55 pytest tests cover the tools, the session memory and the FastAPI endpoints. The model's answers vary; the plumbing around it shouldn't.",
      "> note: The whole stack starts with one Docker Compose command, so anyone can run it locally.",
    ],
  },
  {
    slug: "chunking-pdfs-faiss",
    cover: "/images/blog-laptop.jpg",
    category: "ML",
    title: "Chunking PDFs for a Q&A chatbot",
    date: "2026-08-14",
    readTime: "4 min read",
    tags: ["RAG", "FAISS", "Embeddings"],
    excerpt: "Chunk size decides what your chatbot can find. Notes from building a multi-PDF chatbot with FAISS and Sentence Transformers.",
    content: [
      "The multi-PDF chatbot lets you upload several documents and ask questions across all of them. Most of the work happens before the model sees anything: splitting the text into chunks.",
      "## Why 1,000 characters",
      "Small chunks match questions precisely but lose context. Large chunks keep context but dilute the match. Around 1,000 characters was the balance that worked for these documents.",
      "```python\nsplitter = RecursiveCharacterTextSplitter(chunk_size=1000)\nchunks = splitter.split_documents(pages)\n```",
      "## Embed locally, search fast",
      "Sentence Transformers creates the embeddings and FAISS finds the top 5 matches for each question. Groq's fast inference writes the answer from those five chunks.",
      "> tip: Keep the page number in each chunk's metadata. Answers that say where they came from are answers people trust.",
      "25 pytest tests check the loading, splitting and search steps.",
    ],
  },
  {
    slug: "django-api-faster",
    cover: "/images/blog-typewriter.jpg",
    category: "Backend",
    title: "Making a Django REST API 40% faster",
    date: "2026-06-10",
    readTime: "4 min read",
    tags: ["Django", "PostgreSQL", "Performance"],
    excerpt: "What I changed in a multi-user Django REST Framework API serving 10k+ requests a day.",
    content: [
      "At InfoLabz I worked on REST APIs for a multi-user platform handling more than 10,000 requests a day. At peak hours, some endpoints got slow.",
      "## Find the real cost",
      "Profiling the ORM calls showed most of the time went to the database, not to Python.",
      "## Fewer, better queries",
      "Tightening the queries, such as fetching related data together instead of one row at a time, removed most of that cost.",
      "```python\n# fetch related rows in one query instead of one per row\nqueryset = Model.objects.select_related(\"user\")\n```",
      "## The result",
      "Response times dropped by about 40% and peak server load by 25%, without new hardware.",
      "> note: JWT auth and role-based access stayed exactly as they were. Speed work shouldn't change who can see what.",
    ],
  },
  {
    slug: "backend-to-ai",
    cover: "/images/blog-workspace.jpg",
    category: "Career",
    title: "From Django APIs to AI agents",
    date: "2026-04-22",
    readTime: "3 min read",
    tags: ["Career", "Python"],
    excerpt: "Why backend experience turned out to be the best start for building with LLMs.",
    content: [
      "I started with Django REST APIs during my BCA, then worked on React and automation, and now build RAG chatbots and AI agents. The common thread is Python.",
      "## Backend habits carry over",
      "An AI feature is still an API. It needs validation, auth, tests, logging and a way to deploy. The model is one part of the system, not the whole thing.",
      "## Measure, don't guess",
      "Backend work taught me to profile before optimising. AI work is the same: test sets, Precision@k and BERTScore show what actually improved.",
      "> tip: If you're a backend developer curious about AI, build one small RAG project end to end. You already know most of what it needs.",
    ],
  },
];

export const getPost = (slug: string) => posts.find((p) => p.slug === slug);

export const formatDate = (d: string) =>
  new Date(d + "T12:00:00").toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
