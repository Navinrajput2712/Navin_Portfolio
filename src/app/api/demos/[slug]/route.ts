import { z } from "zod";
import { getDemo } from "@/data/lab";
import { hasLlm, mockStream, streamLlm } from "@/lib/llm";
import { clientIp, rateLimit } from "@/lib/rate-limit";

const Body = z.object({ input: z.string().trim().min(1, "Type something first.").max(2000, "Please keep it under 2,000 characters.") });

// POST /api/demos/<slug> → streams plain text.
// With LLM_API_KEY: a real model call. Without it: canned "demo mode" answers.
export async function POST(req: Request, ctx: { params: Promise<{ slug: string }> }) {
  const { slug } = await ctx.params;
  const demo = getDemo(slug);
  if (!demo || demo.kind !== "api") return Response.json({ error: "Unknown demo." }, { status: 404 });

  const limit = rateLimit(`demo:${clientIp(req)}`, 10);
  if (!limit.ok) return Response.json({ error: "Too many runs. Try again in a minute." }, { status: 429, headers: { "Retry-After": String(limit.retryAfter) } });

  const parsed = Body.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return Response.json({ error: parsed.error.issues[0]?.message ?? "Invalid input." }, { status: 400 });
  const input = parsed.data.input;

  const headers = { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" };
  if (!hasLlm()) {
    const text = demo.mock[input] ?? demo.mock.default ?? "Demo mode: add LLM_API_KEY to run the real model.";
    return new Response(mockStream(text), { headers: { ...headers, "X-Demo-Mode": "1" } });
  }
  try {
    const stream = await streamLlm({ system: demo.system ?? "", messages: [{ role: "user", content: input }], maxTokens: 1024, signal: req.signal });
    return new Response(stream, { headers: { ...headers, "X-Demo-Mode": "0" } });
  } catch (e) {
    console.error("[demo]", e);
    return Response.json({ error: "The model is unavailable right now." }, { status: 502 });
  }
}
