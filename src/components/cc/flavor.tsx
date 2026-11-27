import * as React from "react";
import { cn } from "@/lib/utils";

/*
 * Hip-hop flavour, used with restraint so it adds feel without adding
 * cognitive load: every piece repeats information that is already in the
 * UI in plain form, so nothing depends on reading a scrawl or a strip of tape.
 */

/** Gaffer-tape label, like the strips stuck on studio gear and flyers. */
export function Tape({
  children,
  tone = "haze",
  className,
}: {
  children: React.ReactNode;
  tone?: "haze" | "live" | "ink";
  className?: string;
}) {
  return (
    <span className={cn("tape", tone === "live" && "tape-live", tone === "ink" && "tape-ink", className)}>
      {children}
    </span>
  );
}

/** Short handwritten note in marker. Decorative: hidden from screen readers. */
export function MarkerNote({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <span className={cn("marker", className)} aria-hidden>
      {children}
    </span>
  );
}

/**
 * Turn progress drawn as bars, literally: a 16-bar verse is 16 segments.
 * Bars already spat are filled, the current bar is red.
 */
export function BarMeter({
  total,
  current,
  size = "md",
  className,
}: {
  total: number;
  current: number;
  size?: "sm" | "md";
  className?: string;
}) {
  return (
    <div
      role="progressbar"
      aria-label="Bars into this turn"
      aria-valuemin={0}
      aria-valuemax={total}
      aria-valuenow={current}
      className={cn("flex items-end gap-[3px]", size === "md" ? "h-6" : "h-3", className)}
    >
      {Array.from({ length: total }, (_, i) => {
        const n = i + 1;
        const done = n < current;
        const now = n === current;
        return (
          <span
            key={i}
            className={cn(
              "flex-1 rounded-[1px] transition-colors duration-300",
              now ? "bg-live" : done ? "bg-whiteout" : "bg-line-strong",
            )}
            // every fourth bar a touch taller, like a bar line in a 4/4 phrase
            style={{ height: n % 4 === 0 ? "100%" : "70%" }}
          />
        );
      })}
    </div>
  );
}

/** Small equaliser, shown next to anything that is playing. */
export function Eq({ className }: { className?: string }) {
  return (
    <span className={cn("eq motion-reduce:hidden", className)} aria-hidden>
      <span />
      <span />
      <span />
    </span>
  );
}

/** Hand-drawn marker stroke, used under the active tab. */
export function MarkerStroke({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 8" className={cn("marker-underline", className)} aria-hidden>
      <path
        d="M2 5.5 C 10 2.5, 22 2, 38 3.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  );
}
