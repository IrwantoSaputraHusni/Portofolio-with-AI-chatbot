"use client";

import { useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import { CheckIcon, CopyIcon } from "./icons";

/* ───────────────────────── Live local time ───────────────────────── */

const formatters = new Map<string, Intl.DateTimeFormat>();

function formatTime(timeZone: string, seconds: boolean) {
  const key = `${timeZone}-${seconds}`;
  let fmt = formatters.get(key);
  if (!fmt) {
    fmt = new Intl.DateTimeFormat("en-GB", {
      hour: "2-digit",
      minute: "2-digit",
      second: seconds ? "2-digit" : undefined,
      hour12: false,
      timeZone,
    });
    formatters.set(key, fmt);
  }
  return fmt.format(Date.now());
}

function subscribeEverySecond(callback: () => void) {
  const id = window.setInterval(callback, 1000);
  return () => window.clearInterval(id);
}

export function LocalTime({
  timeZone,
  seconds = false,
  className,
}: {
  timeZone: string;
  seconds?: boolean;
  className?: string;
}) {
  const time = useSyncExternalStore(
    subscribeEverySecond,
    () => formatTime(timeZone, seconds),
    () => null,
  );
  return (
    <time className={`tabular-nums ${className ?? ""}`} aria-live="off">
      {time ?? (seconds ? "--:--:--" : "--:--")}
    </time>
  );
}

/* ───────────────────────── Spotlight surface ───────────────────────── */

export function Spotlight({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={`spotlight ${className}`}
      onPointerMove={(e) => {
        const el = e.currentTarget;
        const r = el.getBoundingClientRect();
        el.style.setProperty("--mx", `${e.clientX - r.left}px`);
        el.style.setProperty("--my", `${e.clientY - r.top}px`);
      }}
    >
      {children}
    </div>
  );
}

/* ───────────────────────── Hero backdrop ───────────────────────── */

export function HeroBackdrop() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    const host = el?.parentElement;
    if (!el || !host) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;

    let frame = 0;
    const onMove = (e: PointerEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const r = host.getBoundingClientRect();
        el.style.setProperty("--hx", `${e.clientX - r.left}px`);
        el.style.setProperty("--hy", `${e.clientY - r.top}px`);
        el.style.setProperty("--ho", "1");
      });
    };
    const onLeave = () => el.style.setProperty("--ho", "0");

    host.addEventListener("pointermove", onMove);
    host.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(frame);
      host.removeEventListener("pointermove", onMove);
      host.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden
      className="pointer-events-none absolute inset-0 -z-10"
      style={{ ["--hx" as string]: "75%", ["--hy" as string]: "35%", ["--ho" as string]: "0" }}
    >
      <div className="bg-grid mask-radial absolute inset-0 opacity-70" />
      <div
        className="absolute inset-0 transition-opacity duration-700"
        style={{
          opacity: "var(--ho)",
          backgroundImage:
            "linear-gradient(to right, rgb(198 255 61 / 0.22) 1px, transparent 1px), linear-gradient(to bottom, rgb(198 255 61 / 0.22) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
          backgroundPosition: "-1px -1px",
          maskImage: "radial-gradient(240px circle at var(--hx) var(--hy), #000, transparent 70%)",
          WebkitMaskImage: "radial-gradient(240px circle at var(--hx) var(--hy), #000, transparent 70%)",
        }}
      />
      <div className="absolute -right-48 -top-56 size-[720px] rounded-full bg-accent/[0.09] blur-[160px]" />
      <div className="absolute -left-40 top-1/3 size-[480px] rounded-full bg-white/[0.035] blur-[140px]" />
      <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-bg to-transparent" />
    </div>
  );
}

/* ───────────────────────── Copy email ───────────────────────── */

export function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = email;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
    }
    setCopied(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setCopied(false), 2200);
  }

  return (
    <button
      type="button"
      onClick={copy}
      className={`inline-flex h-12 shrink-0 items-center gap-2 px-4 font-mono text-[11px] uppercase tracking-[0.14em] transition-colors duration-300 ${
        copied ? "bg-accent text-accent-ink" : "bg-fg text-bg hover:bg-accent hover:text-accent-ink"
      }`}
    >
      {copied ? <CheckIcon className="size-4" /> : <CopyIcon className="size-4" />}
      <span>{copied ? "Copied" : "Copy"}</span>
      <span className="sr-only" aria-live="polite">
        {copied ? "Email address copied to clipboard" : ""}
      </span>
    </button>
  );
}
