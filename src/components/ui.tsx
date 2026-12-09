import type { ReactNode } from "react";

/** Small "+" registration marks pinned to the corners of a relative parent. */
export function Corners({ className = "" }: { className?: string }) {
  const mark = (pos: string) => (
    <svg
      aria-hidden
      viewBox="0 0 11 11"
      className={`pointer-events-none absolute size-[11px] text-line-strong ${pos}`}
    >
      <path d="M5.5 0v11M0 5.5h11" stroke="currentColor" strokeWidth="1" />
    </svg>
  );
  return (
    <span aria-hidden className={className}>
      {mark("-left-[6px] -top-[6px]")}
      {mark("-right-[6px] -top-[6px]")}
      {mark("-left-[6px] -bottom-[6px]")}
      {mark("-right-[6px] -bottom-[6px]")}
    </span>
  );
}

/** Mono section label, e.g. "01 / About". */
export function SectionLabel({ index, children }: { index: string; children: ReactNode }) {
  return (
    <p className="label flex items-center gap-3">
      <span aria-hidden className="inline-block size-1.5 bg-accent" />
      <span className="text-fg">{index}</span>
      <span aria-hidden className="h-px w-6 bg-line-strong" />
      <span>{children}</span>
    </p>
  );
}

/** Serif-italic emphasis inside display headings. */
export function Em({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <em className={`font-serif font-normal italic tracking-[-0.01em] text-accent ${className}`}>
      {children}
    </em>
  );
}

export function StatusDot({ tone = "accent" }: { tone?: "accent" | "muted" }) {
  const color = tone === "accent" ? "bg-accent" : "bg-subtle";
  return (
    <span aria-hidden className="relative inline-flex size-2">
      {tone === "accent" && <span className={`anim-pulse-ring absolute inset-0 rounded-full ${color}`} />}
      <span className={`relative inline-flex size-2 rounded-full ${color}`} />
    </span>
  );
}
