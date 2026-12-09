"use client";

import type { ReactNode } from "react";
import { openTwin } from "./events";

/** A button that opens the Digital Twin chat, optionally asking a question straight away. */
export function AskTwinButton({
  prompt,
  className,
  children,
  ariaLabel,
}: {
  prompt?: string;
  className?: string;
  children: ReactNode;
  ariaLabel?: string;
}) {
  return (
    <button
      type="button"
      onClick={() => openTwin(prompt)}
      aria-haspopup="dialog"
      aria-label={ariaLabel}
      className={className}
    >
      {children}
    </button>
  );
}
