import { z } from "zod";
import { rateLimit, clientIp } from "@/lib/rate-limit";
import { hasLlm, mockStream, streamLlm } from "@/lib/llm";
import { localAnswer, systemPrompt } from "@/lib/knowledge";

// "Ask my AI" endpoint. Streams plain text.
// With LLM_API_KEY: Claude answers from the portfolio facts. Without: local keyword search.
const Body = z.object({
  messages: z
    .array(z.object({ role: z.enum(["user", "assistant"]), content: z.string().trim().min(1).max(1000) }))
    .min(1)
    .max(12)
    .refine((m) => m[m.length - 1].role === "user", "Last message must be from the user.")
    .refine((m) => m.reduce((a, x) => a + x.content.length, 0) <= 6000, "Conversation too long."),
});

const headers = (demo: boolean) => ({ "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store", "X-Chat-Mode": demo ? "local" : "llm" });

export async function POST(req: Request) {
  const rl = rateLimit(`chat:${clientIp(req)}`, 10);
  if (!rl.ok) return Response.json({ error: "rate_limited" }, { status: 429, headers: { "Retry-After": String(rl.retryAfter) } });

  const parsed = Body.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return Response.json({ error: "invalid_request" }, { status: 400 });
  const messages = parsed.data.messages;
  // The API requires the conversation to start with a user turn.
  while (messages.length && messages[0].role !== "user") messages.shift();
  const q = messages[messages.length - 1].content;

  if (!hasLlm()) return new Response(mockStream(localAnswer(q), 14), { headers: headers(true) });

  try {
    const stream = await streamLlm({ system: systemPrompt(), messages, maxTokens: 600, signal: req.signal });
    return new Response(stream, { headers: headers(false) });
  } catch (e) {
    console.error("[chat] LLM error, using local answer:", e instanceof Error ? e.message : e);
    return new Response(mockStream(localAnswer(q), 14), { headers: headers(true) });
  }
}
