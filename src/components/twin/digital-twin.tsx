"use client";

import { AnimatePresence, motion } from "motion/react";
import {
  useEffect,
  useEffectEvent,
  useId,
  useRef,
  useState,
  type FormEvent,
  type KeyboardEvent,
  type ReactNode,
} from "react";
import { digitalTwin, profile } from "@/data/profile";
import { ArrowUp, CloseIcon, ResetIcon, SparkIcon, StopIcon } from "../icons";
import { TWIN_OPEN_EVENT, type TwinOpenDetail } from "./events";
import { RichText } from "./rich-text";

type Message = {
  id: string;
  role: "user" | "assistant";
  content: string;
  state?: "streaming" | "error";
  error?: string;
};

const EASE = [0.16, 1, 0.3, 1] as const;
const MAX_INPUT = 1500;
const DEV = process.env.NODE_ENV === "development";

const ERROR_COPY: Record<string, { text: string; devHint?: string }> = {
  rate_limited: { text: "You're sending messages a little fast. Give it a few seconds and try again." },
  upstream_busy: { text: "The free AI models are busy right now. Please try again in a moment." },
  upstream_auth: {
    text: "The digital twin is offline right now.",
    devHint: "OpenRouter rejected the API key — check OPENROUTER_API_KEY in the root .env file.",
  },
  not_configured: {
    text: "The digital twin is offline right now.",
    devHint: "OPENROUTER_API_KEY was not found. Add it to the root .env file and restart `npm run dev`.",
  },
  bad_request: { text: "That message couldn't be sent. Try rephrasing it." },
  network: { text: "Connection lost. Check your network and try again." },
  upstream_error: { text: "Something went wrong on the AI side. Please try again." },
};

class TwinError extends Error {
  constructor(public code: string) {
    super(code);
  }
}

export function DigitalTwin() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [pending, setPending] = useState(false);

  const titleId = useId();
  const idCounter = useRef(0);
  const abortRef = useRef<AbortController | null>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const launcherRef = useRef<HTMLButtonElement>(null);
  const stickToBottom = useRef(true);
  const wasOpen = useRef(false);

  const nextId = () => `m${Date.now().toString(36)}${(idCounter.current++).toString(36)}`;

  /* ───────── Conversation ───────── */

  async function run(history: Message[]) {
    const assistantId = nextId();
    setMessages([...history, { id: assistantId, role: "assistant", content: "", state: "streaming" }]);
    setPending(true);
    stickToBottom.current = true;

    const controller = new AbortController();
    abortRef.current = controller;
    const update = (fn: (m: Message) => Message) =>
      setMessages((ms) => ms.map((m) => (m.id === assistantId ? fn(m) : m)));

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: controller.signal,
        body: JSON.stringify({
          messages: history
            .filter((m) => m.state !== "error" && m.content.trim())
            .map(({ role, content }) => ({ role, content })),
        }),
      });
      if (!res.ok || !res.body) {
        const data = (await res.json().catch(() => null)) as { error?: string } | null;
        throw new TwinError(data?.error ?? "upstream_error");
      }

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      for (;;) {
        const { value, done } = await reader.read();
        if (done) break;
        const text = decoder.decode(value, { stream: true });
        if (text) update((m) => ({ ...m, content: m.content + text }));
      }
      update((m) => ({ ...m, state: undefined }));
    } catch (err) {
      if (controller.signal.aborted) {
        // Stopped by the visitor: keep any partial answer, drop an empty bubble.
        setMessages((ms) =>
          ms.flatMap((m) =>
            m.id !== assistantId ? [m] : m.content.trim() ? [{ ...m, state: undefined }] : [],
          ),
        );
      } else {
        const code = err instanceof TwinError ? err.code : "network";
        update((m) => ({ ...m, state: "error", error: code }));
      }
    } finally {
      if (abortRef.current === controller) abortRef.current = null;
      setPending(false);
    }
  }

  function send(raw: string) {
    const text = raw.trim().slice(0, MAX_INPUT);
    if (!text || pending) return;
    setInput("");
    const clean = messages.filter((m) => m.state !== "error");
    void run([...clean, { id: nextId(), role: "user", content: text }]);
  }

  function retry() {
    if (pending) return;
    const clean = messages.filter((m) => m.state !== "error");
    if (clean.at(-1)?.role === "user") void run(clean);
  }

  function stop() {
    abortRef.current?.abort();
  }

  function reset() {
    abortRef.current?.abort();
    setMessages([]);
    setInput("");
    inputRef.current?.focus();
  }

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    send(input);
  }

  function onInputKeyDown(e: KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
      e.preventDefault();
      send(input);
    }
  }

  /* ───────── Effects ───────── */

  // Open requests from anywhere on the page (hero button, terminal, contact section).
  const onOpenRequest = useEffectEvent((detail: TwinOpenDetail | undefined) => {
    setOpen(true);
    if (detail?.prompt) send(detail.prompt);
  });

  useEffect(() => {
    const handler = (e: Event) => onOpenRequest((e as CustomEvent<TwinOpenDetail>).detail);
    window.addEventListener(TWIN_OPEN_EVENT, handler);
    return () => window.removeEventListener(TWIN_OPEN_EVENT, handler);
  }, []);

  // Focus management + Escape + scroll lock on small screens.
  useEffect(() => {
    if (open) {
      const id = window.setTimeout(() => inputRef.current?.focus({ preventScroll: true }), 60);
      const onKey = (e: globalThis.KeyboardEvent) => e.key === "Escape" && setOpen(false);
      window.addEventListener("keydown", onKey);

      const root = document.documentElement;
      const lock = window.matchMedia("(max-width: 639px)").matches;
      const prev = root.style.overflow;
      if (lock) root.style.overflow = "hidden";

      wasOpen.current = true;
      return () => {
        window.clearTimeout(id);
        window.removeEventListener("keydown", onKey);
        if (lock) root.style.overflow = prev;
      };
    }
    if (wasOpen.current) {
      wasOpen.current = false;
      const id = window.setTimeout(() => launcherRef.current?.focus({ preventScroll: true }), 60);
      return () => window.clearTimeout(id);
    }
  }, [open]);

  // Follow the answer while it streams, unless the visitor scrolled up to read.
  useEffect(() => {
    const list = listRef.current;
    if (list && stickToBottom.current) list.scrollTop = list.scrollHeight;
  }, [messages, open]);

  // Stop any in-flight request when the component unmounts.
  useEffect(() => () => abortRef.current?.abort(), []);

  /* ───────── UI ───────── */

  return (
    <>
      <AnimatePresence>
        {!open && (
          <motion.button
            key="twin-launcher"
            ref={launcherRef}
            type="button"
            onClick={() => setOpen(true)}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0, transition: { duration: 0.6, delay: 0.2, ease: EASE } }}
            exit={{ opacity: 0, y: 12, transition: { duration: 0.2 } }}
            aria-haspopup="dialog"
            aria-label={`Open chat with ${profile.firstName}'s digital twin`}
            className="group fixed bottom-4 right-4 z-[55] flex items-center gap-3 border border-line-strong bg-elev/90 p-1.5 shadow-[0_24px_60px_-20px_rgb(0_0_0/0.9)] backdrop-blur-xl transition-colors duration-300 hover:border-accent/60 sm:pr-4 md:bottom-6 md:right-6"
          >
            <span className="relative grid size-10 place-items-center bg-accent text-accent-ink">
              <SparkIcon className="size-[18px] transition-transform duration-500 ease-expo group-hover:rotate-90" />
              <span aria-hidden className="absolute -right-1 -top-1 flex size-2.5">
                <span className="anim-pulse-ring absolute inset-0 rounded-full bg-accent" />
                <span className="relative size-2.5 rounded-full border-2 border-elev bg-accent" />
              </span>
            </span>
            <span className="hidden flex-col items-start leading-tight sm:flex">
              <span className="text-[13px] font-medium">Ask my digital twin</span>
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                AI · career Q&amp;A
              </span>
            </span>
          </motion.button>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {open && (
          <motion.section
            key="twin-panel"
            role="dialog"
            aria-modal="false"
            aria-labelledby={titleId}
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.4, ease: EASE }}
            style={{ transformOrigin: "bottom right" }}
            className="fixed inset-0 z-[56] flex flex-col bg-bg sm:inset-auto sm:bottom-6 sm:right-6 sm:h-[min(660px,calc(100dvh-6rem))] sm:w-[420px] sm:border sm:border-line-strong sm:bg-elev/95 sm:shadow-[0_40px_120px_-30px_rgb(0_0_0/0.95),0_0_0_1px_rgb(198_255_61/0.06)] sm:backdrop-blur-xl"
          >
            {/* Header */}
            <header className="flex items-center justify-between gap-3 border-b border-line px-4 py-3">
              <div className="flex min-w-0 items-center gap-3">
                <span className="grid size-9 shrink-0 place-items-center bg-accent font-mono text-[11px] font-bold text-accent-ink">
                  {profile.initials}
                </span>
                <div className="min-w-0">
                  <p id={titleId} className="truncate text-sm font-medium tracking-tight">
                    {profile.firstName}&apos;s {digitalTwin.title}
                  </p>
                  <p className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                    <span aria-hidden className="size-1.5 rounded-full bg-accent" />
                    {digitalTwin.subtitle}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-1">
                {messages.length > 0 && (
                  <IconButton label="Start a new conversation" onClick={reset}>
                    <ResetIcon className="size-4" />
                  </IconButton>
                )}
                <IconButton label="Close chat" onClick={() => setOpen(false)}>
                  <CloseIcon className="size-4" />
                </IconButton>
              </div>
            </header>

            {/* Messages */}
            <div
              ref={listRef}
              onScroll={(e) => {
                const el = e.currentTarget;
                stickToBottom.current = el.scrollHeight - el.scrollTop - el.clientHeight < 64;
              }}
              role="log"
              aria-live="polite"
              aria-busy={pending}
              className="flex-1 space-y-6 overflow-y-auto overscroll-contain px-4 py-5"
            >
              <AssistantRow>
                <p>{digitalTwin.intro}</p>
              </AssistantRow>

              {messages.length === 0 && (
                <div className="pl-10">
                  <p className="label mb-3">Try asking</p>
                  <ul className="flex flex-col items-start gap-2">
                    {digitalTwin.suggestions.map((s) => (
                      <li key={s}>
                        <button
                          type="button"
                          onClick={() => send(s)}
                          className="group flex items-center gap-2 border border-line bg-white/[0.02] px-3 py-2 text-left text-[13px] text-fg/85 transition-colors duration-300 hover:border-accent/60 hover:text-fg"
                        >
                          <span aria-hidden className="font-mono text-[11px] text-accent">
                            ↳
                          </span>
                          {s}
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {messages.map((m) =>
                m.role === "user" ? (
                  <div key={m.id} className="flex justify-end">
                    <p className="max-w-[85%] whitespace-pre-wrap break-words border border-line bg-white/[0.06] px-3.5 py-2.5 text-[14px] leading-relaxed">
                      {m.content}
                    </p>
                  </div>
                ) : (
                  <AssistantRow key={m.id}>
                    {m.state === "streaming" && !m.content ? (
                      <Thinking />
                    ) : m.content ? (
                      <RichText text={m.content} after={m.state === "streaming" ? <StreamCaret /> : null} />
                    ) : null}
                    {m.state === "error" && (
                      <ErrorNote code={m.error} onRetry={retry} disabled={pending} hasContent={!!m.content} />
                    )}
                  </AssistantRow>
                ),
              )}
            </div>

            {/* Composer */}
            <form onSubmit={onSubmit} className="border-t border-line p-3">
              <div className="flex items-end gap-2 border border-line-strong bg-bg/70 p-1.5 transition-colors duration-300 focus-within:border-accent/60">
                <textarea
                  ref={inputRef}
                  rows={1}
                  value={input}
                  maxLength={MAX_INPUT}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={onInputKeyDown}
                  placeholder="Ask about my career…"
                  aria-label="Message the digital twin"
                  className="field-sizing-content max-h-32 min-h-10 flex-1 resize-none bg-transparent px-2.5 py-2 text-[14px] leading-6 text-fg outline-none placeholder:text-subtle focus-visible:outline-none"
                />
                {pending ? (
                  <button
                    type="button"
                    onClick={stop}
                    aria-label="Stop generating"
                    className="grid size-10 shrink-0 place-items-center border border-line-strong text-fg transition-colors hover:border-fg"
                  >
                    <StopIcon className="size-4" />
                  </button>
                ) : (
                  <button
                    type="submit"
                    disabled={!input.trim()}
                    aria-label="Send message"
                    className="grid size-10 shrink-0 place-items-center bg-accent text-accent-ink transition-colors hover:bg-fg disabled:cursor-not-allowed disabled:bg-white/[0.08] disabled:text-subtle"
                  >
                    <ArrowUp className="size-4" />
                  </button>
                )}
              </div>
              <p className="mt-2 flex items-center justify-between gap-3 px-1 font-mono text-[10px] uppercase tracking-[0.12em] text-subtle">
                <span>AI-generated · may be inaccurate</span>
                <a
                  href={`mailto:${profile.email}`}
                  className="shrink-0 text-muted underline-offset-2 transition-colors hover:text-fg hover:underline"
                >
                  Email the real me
                </a>
              </p>
            </form>
          </motion.section>
        )}
      </AnimatePresence>
    </>
  );
}

/* ───────────────────────── Pieces ───────────────────────── */

function IconButton({
  label,
  onClick,
  children,
}: {
  label: string;
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      title={label}
      className="grid size-9 place-items-center text-muted transition-colors hover:bg-white/[0.06] hover:text-fg"
    >
      {children}
    </button>
  );
}

function AssistantRow({ children }: { children: ReactNode }) {
  return (
    <div className="flex gap-3">
      <span
        aria-hidden
        className="mt-0.5 grid size-7 shrink-0 place-items-center border border-line-strong font-mono text-[9px] font-bold text-accent"
      >
        {profile.initials}
      </span>
      <div className="min-w-0 flex-1 text-[14px] leading-relaxed text-fg/90">{children}</div>
    </div>
  );
}

function Thinking() {
  const [seconds, setSeconds] = useState(0);
  useEffect(() => {
    const id = window.setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <div>
      <p className="flex h-7 items-center gap-3 font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
        <span aria-hidden className="flex gap-1">
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              className="size-1.5 animate-pulse bg-accent"
              style={{ animationDelay: `${i * 180}ms` }}
            />
          ))}
        </span>
        Thinking
        {seconds >= 3 && <span className="tabular-nums text-subtle">· {seconds}s</span>}
      </p>
      {seconds >= 8 && (
        <p className="text-[12px] text-subtle">Free AI models can take a little longer — hang tight.</p>
      )}
    </div>
  );
}

function StreamCaret() {
  return (
    <span
      aria-hidden
      className="anim-blink ml-0.5 inline-block h-[1em] w-[0.5em] translate-y-[0.15em] bg-accent"
    />
  );
}

function ErrorNote({
  code,
  onRetry,
  disabled,
  hasContent,
}: {
  code?: string;
  onRetry: () => void;
  disabled: boolean;
  hasContent: boolean;
}) {
  const copy = ERROR_COPY[code ?? ""] ?? ERROR_COPY.upstream_error;
  return (
    <div className={`${hasContent ? "mt-3" : ""} border border-[#ff8f7a]/30 bg-[#ff8f7a]/[0.06] px-3 py-2.5`}>
      <p className="text-[13px] text-[#ffb3a5]">{copy.text}</p>
      {DEV && copy.devHint && <p className="mt-1 font-mono text-[11px] text-muted">dev: {copy.devHint}</p>}
      <button
        type="button"
        onClick={onRetry}
        disabled={disabled}
        className="mt-2 inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-fg underline-offset-2 hover:underline disabled:opacity-50"
      >
        <ResetIcon className="size-3" /> Try again
      </button>
    </div>
  );
}
