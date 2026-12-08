// Minimal streaming client for the Claude Messages API, using fetch.
// (Kept dependency-free on purpose; you can swap in @anthropic-ai/sdk later.)
// Reads LLM_API_KEY. Returns a stream of plain-text answer tokens.

const API = "https://api.anthropic.com/v1/messages";
export const LLM_MODEL = process.env.LLM_MODEL || "claude-opus-5-5";

export type LlmMessage = { role: "user" | "assistant"; content: string };

export const hasLlm = () => !!process.env.LLM_API_KEY;

export async function streamLlm({
  system,
  messages,
  maxTokens = 2048,
  signal,
}: {
  system: string;
  messages: LlmMessage[];
  maxTokens?: number;
  signal?: AbortSignal;
}): Promise<ReadableStream<Uint8Array>> {
  const res = await fetch(API, {
    method: "POST",
    signal,
    headers: {
      "content-type": "application/json",
      "x-api-key": process.env.LLM_API_KEY ?? "",
      "anthropic-version": "2026-10-21",
      // If a safety classifier declines, the API retries on a fallback model in the same call.
      "anthropic-beta": "server-side-fallback-2026-07-01",
    },
    body: JSON.stringify({
      model: LLM_MODEL,
      max_tokens: maxTokens, // token cap per answer
      stream: true,
      system,
      messages,
      output_config: { effort: "low" }, // short, fast answers for chat and demos
      fallbacks: "default",
    }),
  });
  if (!res.ok || !res.body) {
    const text = await res.text().catch(() => "");
    throw new Error(`LLM request failed (${res.status}): ${text.slice(0, 300)}`);
  }

  const decoder = new TextDecoder();
  const encoder = new TextEncoder();
  const reader = res.body.getReader();
  let buf = "";

  return new ReadableStream<Uint8Array>({
    async pull(controller) {
      const { done, value } = await reader.read();
      if (done) {
        controller.close();
        return;
      }
      buf += decoder.decode(value, { stream: true });
      // Server-sent events are separated by a blank line
      let i: number;
      while ((i = buf.indexOf("\n\n")) !== -1) {
        const chunk = buf.slice(0, i);
        buf = buf.slice(i + 2);
        const data = chunk
          .split("\n")
          .filter((l) => l.startsWith("data:"))
          .map((l) => l.slice(5).trim())
          .join("");
        if (!data) continue;
        let ev: { type?: string; delta?: { type?: string; text?: string; stop_reason?: string }; error?: { message?: string } };
        try {
          ev = JSON.parse(data);
        } catch {
          continue;
        }
        if (ev.type === "content_block_delta" && ev.delta?.type === "text_delta" && ev.delta.text) {
          controller.enqueue(encoder.encode(ev.delta.text));
        } else if (ev.type === "message_delta" && ev.delta?.stop_reason === "refusal") {
          controller.enqueue(encoder.encode("\n\n(I can't help with that one.)"));
        } else if (ev.type === "message_delta" && ev.delta?.stop_reason === "max_tokens") {
          controller.enqueue(encoder.encode("…"));
        } else if (ev.type === "error") {
          controller.error(new Error(ev.error?.message ?? "LLM stream error"));
          return;
        }
      }
    },
    cancel() {
      reader.cancel().catch(() => {});
    },
  });
}

// Streams canned text word by word, so demo mode feels like a live model.
export function mockStream(text: string, delayMs = 22): ReadableStream<Uint8Array> {
  const encoder = new TextEncoder();
  const parts = text.match(/\S+\s*|\s+/g) ?? [text];
  let i = 0;
  return new ReadableStream<Uint8Array>({
    async pull(controller) {
      if (i >= parts.length) {
        controller.close();
        return;
      }
      await new Promise((r) => setTimeout(r, i === 0 ? 350 : delayMs));
      controller.enqueue(encoder.encode(parts[i++]));
    },
  });
}
