"use client";
// When an API route is missing (static hosting, offline), answer in the browser instead.
// The fallback text is streamed word by word so the interface behaves the same.

export function textStream(text: string, delayMs = 18) {
  const enc = new TextEncoder();
  const parts = text.split(/(\s+)/);
  return new ReadableStream<Uint8Array>({
    async start(c) {
      await new Promise((r) => setTimeout(r, 300));
      for (const p of parts) {
        c.enqueue(enc.encode(p));
        if (p.trim()) await new Promise((r) => setTimeout(r, delayMs));
      }
      c.close();
    },
  });
}

/** fetch(), but if the endpoint doesn't exist or can't be reached, stream `fallback()` instead. */
export async function fetchOrLocal(url: string, init: RequestInit, fallback: () => string | Promise<string>, header: [string, string]) {
  try {
    const r = await fetch(url, init);
    // Real answers, rate limits and validation errors come from the server as usual.
    if (r.ok || r.status === 429 || r.status === 400) return r;
  } catch (e) {
    if ((e as Error).name === "AbortError") throw e;
  }
  return new Response(textStream(await fallback()), { headers: { [header[0]]: header[1] } });
}
