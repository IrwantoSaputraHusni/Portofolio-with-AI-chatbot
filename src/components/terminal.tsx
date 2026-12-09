"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { LocalTime } from "./interactive";
import { openTwin } from "./twin/events";
import { Corners } from "./ui";

const REDUCED_QUERY = "(prefers-reduced-motion: reduce)";

function subscribeReducedMotion(callback: () => void) {
  const mql = window.matchMedia(REDUCED_QUERY);
  mql.addEventListener("change", callback);
  return () => mql.removeEventListener("change", callback);
}

/** Hydration-safe reduced-motion preference (false on the server). */
function usePrefersReducedMotion() {
  return useSyncExternalStore(
    subscribeReducedMotion,
    () => window.matchMedia(REDUCED_QUERY).matches,
    () => false,
  );
}

type Line = { kind: "cmd"; text: string } | { kind: "out"; text: string; tone?: "accent" | "muted" | "fg" };

const SCRIPT: Line[] = [
  { kind: "cmd", text: "whoami" },
  { kind: "out", text: "irwanto saputra husni", tone: "fg" },
  { kind: "cmd", text: "cat focus.txt" },
  { kind: "out", text: "back-end  ·  javascript  ·  ai", tone: "muted" },
  { kind: "cmd", text: "status --now" },
  { kind: "out", text: "▸ full-stack developer cohort — asah led by dicoding", tone: "accent" },
  { kind: "out", text: "▸ computer engineering — universitas brawijaya", tone: "fg" },
  { kind: "out", text: "▸ open to collaboration", tone: "muted" },
];

const TYPE_MS = 55;
const LINE_PAUSE_MS = 380;
const START_DELAY_MS = 1100;

export function Terminal({ timeZone }: { timeZone: string }) {
  const reduce = usePrefersReducedMotion();
  // `line` = index of the line currently being written; `chars` = typed chars of a command line
  const [line, setLine] = useState(0);
  const [chars, setChars] = useState(0);

  const done = reduce || line >= SCRIPT.length;

  useEffect(() => {
    if (done) return;
    const current = SCRIPT[line];
    let delay: number;
    let next: () => void;

    if (current.kind === "cmd" && chars < current.text.length) {
      delay = line === 0 && chars === 0 ? START_DELAY_MS : TYPE_MS + Math.random() * 45;
      next = () => setChars((c) => c + 1);
    } else {
      delay = current.kind === "cmd" ? LINE_PAUSE_MS : 120;
      next = () => {
        setLine((l) => l + 1);
        setChars(0);
      };
    }

    const id = window.setTimeout(next, delay);
    return () => window.clearTimeout(id);
  }, [line, chars, done]);

  return (
    <div className="relative">
      <Corners />
      <div className="relative overflow-hidden border border-line-strong bg-elev/85 shadow-[0_50px_140px_-60px_rgb(198_255_61/0.35)] backdrop-blur-md">
        {/* window chrome */}
        <div className="flex items-center justify-between border-b border-line px-4 py-3">
          <div className="flex items-center gap-1.5" aria-hidden>
            <span className="size-2.5 bg-white/15" />
            <span className="size-2.5 bg-white/15" />
            <span className="size-2.5 bg-accent" />
          </div>
          <p className="font-mono text-[11px] text-subtle">irwanto@malang: ~/portfolio</p>
          <p className="font-mono text-[11px] text-subtle" aria-hidden>
            zsh
          </p>
        </div>

        {/* screen-reader summary */}
        <p className="sr-only">
          Irwanto Saputra Husni. Focus: back-end, JavaScript and AI. Currently in the Full-Stack Developer
          Cohort at Asah led by Dicoding, studying Computer Engineering at Universitas Brawijaya, and open to
          collaboration.
        </p>

        {/* body */}
        <div className="px-5 py-5 font-mono text-[12.5px] leading-[1.9] sm:text-[13px]">
          <div aria-hidden>
            {SCRIPT.map((l, i) => {
              const visible = done || i < line || (i === line && l.kind === "cmd");
              const typing = !done && i === line && l.kind === "cmd";
              const text = typing ? l.text.slice(0, chars) : l.text;
              return (
                <div key={i} className={`whitespace-pre-wrap ${visible ? "" : "invisible"}`}>
                  {l.kind === "cmd" ? (
                    <>
                      <span className="text-accent">❯</span> <span className="text-subtle">~</span>{" "}
                      <span className="text-fg">{text}</span>
                      {typing && <Caret />}
                    </>
                  ) : (
                    <span
                      className={
                        l.tone === "accent" ? "text-accent" : l.tone === "fg" ? "text-fg/90" : "text-muted"
                      }
                    >
                      {l.text}
                    </span>
                  )}
                </div>
              );
            })}
          </div>
          {/* Final prompt: an invitation to chat with the Digital Twin */}
          <div className={`flex flex-wrap items-center gap-x-2 ${done ? "" : "invisible"}`}>
            <span aria-hidden>
              <span className="text-accent">❯</span> <span className="text-subtle">~</span>
            </span>
            <button
              type="button"
              onClick={() => openTwin()}
              aria-haspopup="dialog"
              className="group inline-flex items-center text-fg underline decoration-accent/50 decoration-dashed underline-offset-4 transition-colors hover:text-accent hover:decoration-solid"
            >
              ask-twin --chat
              <Caret />
            </button>
            <span aria-hidden className="text-subtle">
              # talk to my AI twin
            </span>
          </div>
        </div>

        {/* status bar */}
        <div className="flex items-center justify-between border-t border-line bg-black/20 px-4 py-2 font-mono text-[10.5px] uppercase tracking-[0.12em] text-subtle">
          <span className="flex items-center gap-2">
            <span className="size-1.5 bg-accent" aria-hidden />
            main
          </span>
          <span className="hidden sm:inline">utf-8 · javascript</span>
          <span>
            <LocalTime timeZone={timeZone} /> WIB
          </span>
        </div>
      </div>
    </div>
  );
}

function Caret() {
  return (
    <span className="anim-blink ml-0.5 inline-block h-[1.05em] w-[0.55em] translate-y-[0.18em] bg-accent" />
  );
}
