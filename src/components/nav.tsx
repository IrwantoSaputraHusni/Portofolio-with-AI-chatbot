"use client";

import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { useEffect, useState } from "react";
import { navItems, profile } from "@/data/profile";
import { ArrowUpRight } from "./icons";

const EASE = [0.16, 1, 0.3, 1] as const;

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string>("");
  const [open, setOpen] = useState(false);

  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 16));

  // Highlight the section currently in the middle of the viewport.
  useEffect(() => {
    const sections = navItems
      .map((n) => document.getElementById(n.id))
      .filter((el): el is HTMLElement => el !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((s) => observer.observe(s));

    const top = document.getElementById("top");
    const topObserver = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) setActive("");
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    if (top) topObserver.observe(top);

    return () => {
      observer.disconnect();
      topObserver.disconnect();
    };
  }, []);

  // Lock page scroll + close on Escape while the mobile menu is open.
  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    const prev = root.style.overflow;
    root.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      root.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const solid = scrolled || open;

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color,backdrop-filter] duration-500 ${
          solid ? "border-line bg-bg/70 backdrop-blur-xl" : "border-transparent bg-transparent"
        }`}
      >
        <nav aria-label="Primary" className="shell flex h-16 items-center justify-between gap-6">
          <a
            href="#top"
            onClick={() => setOpen(false)}
            className="group flex items-center gap-3"
            aria-label={`${profile.name} — back to top`}
          >
            <span className="relative grid size-8 place-items-center overflow-hidden bg-accent font-mono text-[11px] font-bold text-accent-ink">
              <span className="transition-transform duration-500 ease-expo group-hover:-translate-y-8">
                {profile.initials}
              </span>
              <span className="absolute translate-y-8 transition-transform duration-500 ease-expo group-hover:translate-y-0">
                ↑
              </span>
            </span>
            <span className="hidden text-[13px] font-medium tracking-tight sm:block md:hidden lg:block">
              {profile.name}
            </span>
          </a>

          <ul className="hidden items-center border border-line bg-elev/60 p-1 backdrop-blur md:flex">
            {navItems.map((item, i) => {
              const isActive = active === item.id;
              return (
                <li key={item.id} className="relative">
                  {isActive && (
                    <motion.span
                      layoutId="nav-active"
                      className="absolute inset-0 bg-white/[0.07]"
                      transition={{ duration: 0.5, ease: EASE }}
                    />
                  )}
                  <a
                    href={`#${item.id}`}
                    aria-current={isActive ? "location" : undefined}
                    className={`relative flex items-center gap-2 px-3.5 py-1.5 text-[13px] transition-colors duration-300 ${
                      isActive ? "text-fg" : "text-muted hover:text-fg"
                    }`}
                  >
                    <span className={`font-mono text-[10px] ${isActive ? "text-accent" : "text-subtle"}`}>
                      0{i + 1}
                    </span>
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-2">
            <a
              href="#contact"
              className="group hidden h-9 items-center gap-2 whitespace-nowrap bg-fg px-4 text-[13px] font-medium text-bg transition-colors duration-300 hover:bg-accent hover:text-accent-ink lg:inline-flex"
            >
              Let&apos;s talk
              <ArrowUpRight className="size-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>

            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              className="flex h-9 items-center gap-3 border border-line px-3 font-mono text-[11px] uppercase tracking-[0.14em] md:hidden"
            >
              {open ? "Close" : "Menu"}
              <span aria-hidden className="relative block h-2.5 w-4">
                <span
                  className={`absolute left-0 top-0 h-px w-4 bg-fg transition-transform duration-300 ${
                    open ? "translate-y-[5px] rotate-45" : ""
                  }`}
                />
                <span
                  className={`absolute bottom-0 left-0 h-px w-4 bg-fg transition-transform duration-300 ${
                    open ? "-translate-y-[4px] -rotate-45" : ""
                  }`}
                />
              </span>
            </button>
          </div>
        </nav>
      </header>

      {/* Rendered outside <header>: its backdrop-filter would otherwise become the
          containing block for this fixed overlay and collapse it. */}
      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            key="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-x-0 bottom-0 top-16 z-40 flex flex-col justify-between overflow-y-auto border-t border-line bg-bg/95 backdrop-blur-xl md:hidden"
          >
            <ul className="shell pt-8">
              {navItems.map((item, i) => (
                <motion.li
                  key={item.id}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.05 + i * 0.05, ease: EASE }}
                  className="border-b border-line"
                >
                  <a
                    href={`#${item.id}`}
                    onClick={() => setOpen(false)}
                    className="flex items-baseline justify-between py-5"
                  >
                    <span className="text-4xl font-semibold tracking-[-0.04em]">{item.label}</span>
                    <span className="font-mono text-xs text-subtle">0{i + 1}</span>
                  </a>
                </motion.li>
              ))}
            </ul>
            <div className="shell pb-10 pt-12">
              <p className="label">Say hello</p>
              <a
                href={`mailto:${profile.email}`}
                className="mt-3 block text-lg text-fg underline-offset-4 hover:underline"
              >
                {profile.email}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
