"use client";

import { useInView } from "motion/react";
import { useRef } from "react";
import type { ReactNode } from "react";

// Mount the drawing a little before the frame scrolls in, so it is already moving when it appears.
const MOUNT_MARGIN = "200px 0px";

export type VisualFrameProps = {
  children: ReactNode;
  /** Read by screen readers in place of the drawing. */
  label: string;
};

/**
 * Frame every animated project visual renders inside: a dark panel with a faint grid and an
 * accent glow around a 200x150 SVG, so three different drawings read as one system. The drawing
 * is only mounted while the frame is on screen: its endless animations run in JavaScript every
 * frame, and running them out of view made scrolling stutter on older phones. The glow is a
 * gradient, since a large blur filter is slow to repaint there.
 */
export default function VisualFrame({ children, label }: VisualFrameProps) {
  const ref = useRef<SVGSVGElement>(null);
  const isInView = useInView(ref, { margin: MOUNT_MARGIN });

  return (
    <div className="relative aspect-video overflow-hidden rounded-xl border border-border bg-bg">
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            "linear-gradient(var(--color-fg) 1px, transparent 1px), linear-gradient(90deg, var(--color-fg) 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-radial-[ellipse_farthest-corner] from-accent/10 to-transparent to-70%"
      />
      <svg ref={ref} viewBox="0 0 200 150" role="img" aria-label={label} className="relative h-full w-full">
        {isInView && children}
      </svg>
    </div>
  );
}
