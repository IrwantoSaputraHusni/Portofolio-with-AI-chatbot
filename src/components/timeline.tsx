"use client";

import { motion, useScroll, useSpring } from "motion/react";
import { useRef } from "react";
import type { JourneyItem } from "@/data/profile";
import { ArrowRight } from "./icons";
import { Reveal } from "./motion";
import { Spotlight } from "./interactive";

/* Rail sits on the start line of column 4 of a 12-col grid with a 2.5rem gap:
   3 * (W - 11 * 40px) / 12 + 3 * 40px  =  25% + 10px */
const RAIL_X = "left-[7px] lg:left-[calc(25%+10px)]";
const NODE_X = "left-0 lg:left-[calc(25%+3px)]";

export function Timeline({ items }: { items: readonly JourneyItem[] }) {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 55%"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 110, damping: 28, mass: 0.4 });

  return (
    <ol ref={ref} className="relative mt-16 md:mt-24">
      <span
        aria-hidden
        className={`absolute bottom-0 top-0 w-px bg-gradient-to-b from-line-strong via-line-strong to-transparent ${RAIL_X}`}
      />
      <motion.span
        aria-hidden
        style={{ scaleY }}
        className={`absolute bottom-0 top-0 w-px origin-top bg-gradient-to-b from-accent via-accent to-accent/0 ${RAIL_X}`}
      />

      {items.map((item) => (
        <li
          key={item.title}
          className="relative grid gap-4 pb-12 pl-10 last:pb-0 md:pb-16 lg:grid-cols-12 lg:gap-10 lg:pl-0"
        >
          <Node status={item.status} />

          <div className="lg:col-span-3 lg:pt-8">
            <Reveal y={12}>
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-fg">{item.period}</p>
              {item.status === "current" && (
                <p className="mt-3 inline-flex items-center gap-2 border border-accent/40 bg-accent-soft px-2 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-accent">
                  <span className="size-1.5 animate-pulse bg-accent" aria-hidden />
                  Current
                </p>
              )}
              {item.status === "upcoming" && (
                <p className="mt-3 inline-flex items-center gap-2 border border-dashed border-line-strong px-2 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                  Upcoming
                </p>
              )}
            </Reveal>
          </div>

          <Reveal className="lg:col-span-9 lg:pl-14">
            <Spotlight
              className={`group border p-6 transition-colors duration-500 md:p-8 ${
                item.status === "upcoming"
                  ? "border-dashed border-line-strong bg-transparent"
                  : item.status === "current"
                    ? "border-accent/25 bg-elev hover:border-accent/50"
                    : "border-line bg-elev/60 hover:border-line-strong"
              }`}
            >
              <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
                <h3 className="text-2xl font-semibold tracking-[-0.035em] md:text-[2rem]">{item.title}</h3>
                {item.location && <span className="label">{item.location}</span>}
              </div>
              <p className={`mt-2 text-[15px] ${item.status === "current" ? "text-accent" : "text-fg/80"}`}>
                {item.role}
              </p>
              <p className="mt-5 max-w-2xl leading-relaxed text-muted">{item.body}</p>
              <ul className="mt-6 flex flex-wrap gap-2">
                {item.tags.map((t) => (
                  <li
                    key={t}
                    className="border border-line px-2.5 py-1 font-mono text-[10.5px] uppercase tracking-[0.12em] text-muted"
                  >
                    {t}
                  </li>
                ))}
              </ul>
            </Spotlight>
          </Reveal>
        </li>
      ))}

      {/* Open-ended final chapter */}
      <li className="relative grid gap-4 pl-10 lg:grid-cols-12 lg:gap-10 lg:pl-0">
        <span
          aria-hidden
          className={`absolute top-[2px] grid size-[15px] place-items-center lg:top-[calc(2rem+2px)] ${NODE_X}`}
        >
          <span className="size-[15px] border border-dashed border-subtle bg-bg" />
        </span>
        <div className="lg:col-span-3 lg:pt-8">
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-subtle">Next</p>
        </div>
        <Reveal className="lg:col-span-9 lg:pl-14">
          <a
            href="#contact"
            className="bg-hatch group flex flex-col justify-between gap-6 border border-dashed border-line-strong p-6 transition-colors duration-500 hover:border-accent/60 sm:flex-row sm:items-center md:p-8"
          >
            <div>
              <p className="text-2xl font-semibold tracking-[-0.035em] md:text-[2rem]">
                Your team<span className="text-subtle">?</span>
              </p>
              <p className="mt-2 text-muted">The next chapter is unwritten — let&apos;s build it together.</p>
            </div>
            <span className="inline-flex h-11 shrink-0 items-center gap-2 self-start bg-fg px-5 text-sm font-medium text-bg transition-colors duration-300 group-hover:bg-accent group-hover:text-accent-ink sm:self-auto">
              Start a conversation
              <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
            </span>
          </a>
        </Reveal>
      </li>
    </ol>
  );
}

function Node({ status }: { status: JourneyItem["status"] }) {
  return (
    <span
      aria-hidden
      className={`absolute top-[2px] grid size-[15px] place-items-center lg:top-[calc(2rem+2px)] ${NODE_X}`}
    >
      {status === "current" ? (
        <>
          <span className="anim-pulse-ring absolute inset-[3px] bg-accent" />
          <span className="relative size-[15px] border border-accent bg-bg p-[3px]">
            <span className="block size-full bg-accent" />
          </span>
        </>
      ) : status === "upcoming" ? (
        <span className="size-[15px] border border-dashed border-muted bg-bg" />
      ) : (
        <span className="size-[15px] border border-line-strong bg-bg p-[4px]">
          <span className="block size-full bg-fg" />
        </span>
      )}
    </span>
  );
}
