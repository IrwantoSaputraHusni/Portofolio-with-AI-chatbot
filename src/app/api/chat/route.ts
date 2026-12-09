import { buildSystemPrompt } from "@/lib/twin-prompt";

/**
 * Digital Twin chat endpoint.
 * Proxies the conversation to OpenRouter and streams the reply back as plain text.
 * The API key never leaves the server.
 */

const OPENROUTER_URL = "https://openrouter.ai/api/v1/chat/completions";
const MODEL = process.env.OPENROUTER_MODEL?.trim() || "openrouter/free";

const MAX_MESSAGES = 12; // conversation turns forwarded to the model
const MAX_MESSAGE_CHARS = 1500;
const MAX_TOTAL_CHARS = 12_000;
// Free models are picked at random and some "think" for a long time before answering;
// if one is slow to start, abandon it and let the router pick another.
const FIRST_TOKEN_TIMEOUT_MS = 18_000; // per attempt
const MAX_RESPONSE_MS = 120_000; // hard cap for a whole answer
const ATTEMPTS = 3;

type Role = "user" | "assistant";
type ChatMessage = { role: Role; content: string };

export type ChatErrorCode =
  "not_configured" | "bad_request" | "rate_limited" | "upstream_busy" | "upstream_auth" | "upstream_error";

/* ───────────────────────── Rate limiting (per IP, in memory) ───────────────────────── */

const WINDOW_MS = 60_000;
const MAX_REQUESTS_PER_WINDOW = 12;
const hits = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  if (recent.length >= MAX_REQUESTS_PER_WINDOW) {
    hits.set(ip, recent);
    return true;
  }
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5_000) hits.clear(); // keep memory bounded
  return false;
}

/* ───────────────────────── Helpers ───────────────────────── */

function errorResponse(code: ChatErrorCode, status: number, retryAfter?: number) {
  return Response.json(
    { error: code },
    {
      status,
      headers: {
        "Cache-Control": "no-store",
        ...(retryAfter ? { "Retry-After": String(retryAfter) } : {}),
      },
    },
  );
}

function parseMessages(body: unknown): ChatMessage[] | null {
  if (!body || typeof body !== "object") return null;
  const raw = (body as { messages?: unknown }).messages;
  if (!Array.isArray(raw) || raw.length === 0 || raw.length > 50) return null;

  const messages: ChatMessage[] = [];
  for (const m of raw) {
    if (!m || typeof m !== "object") return null;
    const { role, content } = m as { role?: unknown; content?: unknown };
    if ((role !== "user" && role !== "assistant") || typeof content !== "string") return null;
    const text = content.trim();
    if (!text) continue;
    messages.push({ role, content: text.slice(0, MAX_MESSAGE_CHARS) });
  }

  let recent = messages.slice(-MAX_MESSAGES);
  // Drop the oldest turns until the conversation fits the size budget.
  const size = (list: ChatMessage[]) => list.reduce((n, m) => n + m.content.length, 0);
  while (recent.length > 1 && size(recent) > MAX_TOTAL_CHARS) recent = recent.slice(1);
  // The model must see a user turn first and last.
  while (recent.length && recent[0].role !== "user") recent = recent.slice(1);
  if (!recent.length || recent[recent.length - 1].role !== "user") return null;
  return recent;
}

type UpstreamResult =
  | {
      ok: true;
      firstChunk: string;
      reader: ReadableStreamDefaultReader<Uint8Array>;
      buffer: string;
      release: () => void;
    }
  | { ok: false; code: ChatErrorCode; status: number; retryable: boolean };

/** Pulls `delta.content` strings out of complete SSE lines in `buffer`. */
function drainSse(buffer: string): {
  texts: string[];
  rest: string;
  done: boolean;
  error: boolean;
  model?: string;
} {
  const texts: string[] = [];
  let done = false;
  let error = false;
  let model: string | undefined;
  let idx: number;
  while ((idx = buffer.indexOf("\n")) >= 0) {
    const line = buffer.slice(0, idx).trim();
    buffer = buffer.slice(idx + 1);
    if (!line.startsWith("data:")) continue; // comments like ": OPENROUTER PROCESSING"
    const data = line.slice(5).trim();
    if (data === "[DONE]") {
      done = true;
      continue;
    }
    try {
      const json = JSON.parse(data);
      if (typeof json.model === "string") model ??= json.model;
      if (json.error) {
        error = true;
        continue;
      }
      const text = json.choices?.[0]?.delta?.content;
      if (typeof text === "string" && text) texts.push(text);
    } catch {
      // ignore malformed keep-alive fragments
    }
  }
  return { texts, rest: buffer, done, error, model };
}

/** One line per upstream attempt — no message content, no secrets. */
function logAttempt(attempt: number, outcome: string, model: string, startedAt: number) {
  console.info(`[digital-twin] attempt ${attempt} ${outcome} model=${model} ${Date.now() - startedAt}ms`);
}

async function openUpstream(
  apiKey: string,
  messages: ChatMessage[],
  clientSignal: AbortSignal,
  attempt: number,
): Promise<UpstreamResult> {
  const startedAt = Date.now();
  let model = MODEL;
  // Aborted by: the visitor leaving, no first token in time, or the overall response cap.
  const controller = new AbortController();
  const signal = controller.signal;
  const onClientAbort = () => controller.abort();
  clientSignal.addEventListener("abort", onClientAbort, { once: true });
  const firstTokenTimer = setTimeout(() => controller.abort(), FIRST_TOKEN_TIMEOUT_MS);
  const hardCap = setTimeout(() => controller.abort(), MAX_RESPONSE_MS);
  const abortReason = () =>
    clientSignal.aborted ? "cancelled by visitor" : signal.aborted ? "no first token in time" : null;
  const fail = (code: ChatErrorCode, status: number, retryable: boolean, reason: string): UpstreamResult => {
    clearTimeout(firstTokenTimer);
    clearTimeout(hardCap);
    clientSignal.removeEventListener("abort", onClientAbort);
    logAttempt(attempt, `failed (${reason})`, model, startedAt);
    return { ok: false, code, status, retryable: retryable && !clientSignal.aborted };
  };

  let res: Response;
  try {
    res = await fetch(OPENROUTER_URL, {
      method: "POST",
      signal,
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
        "HTTP-Referer": process.env.SITE_URL ?? "http://localhost:3000",
        "X-Title": "Portfolio Digital Twin",
      },
      body: JSON.stringify({
        model: MODEL,
        stream: true,
        temperature: 0.4,
        max_tokens: 1400,
        reasoning: { effort: "low", exclude: true },
        messages: [{ role: "system", content: buildSystemPrompt() }, ...messages],
      }),
    });
  } catch {
    return fail("upstream_error", 502, true, abortReason() ?? "network");
  }

  if (!res.ok || !res.body) {
    res.body?.cancel().catch(() => {});
    const reason = `http ${res.status}`;
    if (res.status === 401 || res.status === 403) return fail("upstream_auth", 502, false, reason);
    if (res.status === 402 || res.status === 429) return fail("upstream_busy", 503, true, reason);
    return fail("upstream_error", 502, res.status >= 500, reason);
  }

  // Wait for the first piece of real content so failures can still be reported (or retried)
  // with a proper status code before any bytes are sent to the browser.
  const reader = res.body.getReader();
  const decoder = new TextDecoder();
  let buffer = "";
  for (;;) {
    let chunk: ReadableStreamReadResult<Uint8Array>;
    try {
      chunk = await reader.read();
    } catch {
      return fail("upstream_error", 502, true, abortReason() ?? "stream");
    }
    if (chunk.done) break;
    buffer += decoder.decode(chunk.value, { stream: true });
    const drained = drainSse(buffer);
    const { texts, rest, done, error } = drained;
    if (drained.model) model = drained.model;
    buffer = rest;
    if (error) {
      reader.cancel().catch(() => {});
      return fail("upstream_busy", 503, true, "provider error");
    }
    if (texts.length) {
      clearTimeout(firstTokenTimer); // streaming has started; only the hard cap applies now
      logAttempt(attempt, "streaming", model, startedAt);
      const release = () => {
        clearTimeout(hardCap);
        clientSignal.removeEventListener("abort", onClientAbort);
      };
      return { ok: true, firstChunk: texts.join(""), reader, buffer, release };
    }
    if (done) break;
  }
  reader.cancel().catch(() => {});
  return fail("upstream_busy", 503, true, "empty answer");
}

/* ───────────────────────── Handler ───────────────────────── */

export async function POST(request: Request) {
  const apiKey = process.env.OPENROUTER_API_KEY?.trim();
  if (!apiKey) return errorResponse("not_configured", 503);

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  if (isRateLimited(ip)) return errorResponse("rate_limited", 429, 30);

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return errorResponse("bad_request", 400);
  }
  const messages = parseMessages(body);
  if (!messages) return errorResponse("bad_request", 400);

  let result: UpstreamResult = { ok: false, code: "upstream_error", status: 502, retryable: true };
  for (let attempt = 0; attempt < ATTEMPTS; attempt++) {
    result = await openUpstream(apiKey, messages, request.signal, attempt + 1);
    if (result.ok || !result.retryable || request.signal.aborted) break;
  }
  if (!result.ok) return errorResponse(result.code, result.status);

  const { reader, firstChunk, release } = result;
  let buffer = result.buffer;
  const encoder = new TextEncoder();
  const decoder = new TextDecoder();

  const finish = (controller: ReadableStreamDefaultController<Uint8Array>) => {
    release();
    reader.cancel().catch(() => {});
    try {
      controller.close();
    } catch {
      // already closed
    }
  };

  const stream = new ReadableStream<Uint8Array>({
    start(controller) {
      controller.enqueue(encoder.encode(firstChunk));
    },
    async pull(controller) {
      // Keep reading until there is text to hand over (or the stream ends): a pull that
      // enqueues nothing would not be called again and the response would stall.
      try {
        for (;;) {
          const { value, done } = await reader.read();
          if (done) return finish(controller);
          buffer += decoder.decode(value, { stream: true });
          const drained = drainSse(buffer);
          buffer = drained.rest;
          if (drained.texts.length) controller.enqueue(encoder.encode(drained.texts.join("")));
          if (drained.done || drained.error) return finish(controller);
          if (drained.texts.length) return;
        }
      } catch {
        finish(controller);
      }
    },
    cancel() {
      release();
      reader.cancel().catch(() => {});
    },
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "no-store, no-transform",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
