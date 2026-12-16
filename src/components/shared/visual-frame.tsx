import type { ReactNode } from "react";

export type VisualFrameProps = {
  children: ReactNode;
  /** Read by screen readers in place of the drawing. */
  label: string;
};

/**
 * Frame every animated project visual renders inside: a dark panel with a faint grid and an
 * accent glow around a 200x150 SVG, so three different drawings read as one system.
 */
export default function VisualFrame({ children, label }: VisualFrameProps) {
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
      <div aria-hidden="true" className="absolute -inset-8 rounded-full bg-accent/10 blur-3xl" />
      <svg viewBox="0 0 200 150" role="img" aria-label={label} className="relative h-full w-full">
        {children}
      </svg>
    </div>
  );
}
