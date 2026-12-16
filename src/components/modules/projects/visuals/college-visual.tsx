"use client";

import { motion, useReducedMotion } from "motion/react";

// A college site: a browser window with program cards lighting up in turn and a notice board
// scrolling, plus a library book passing between the shelf and a student. Abstracted.
const CARDS = [{ x: 22 }, { x: 52 }, { x: 82 }] as const;
const CARD_STEP_SECONDS = 1.2;
const NOTICE_LINES = [0, 1, 2, 3, 4, 5] as const;
const NOTICE_LINE_GAP = 11;
const NOTICE_CLIP_ID = "college-notice-clip";

export default function CollegeVisual() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <>
      {/* Browser window */}
      <rect
        x="10"
        y="10"
        width="180"
        height="92"
        rx="8"
        fill="var(--color-surface)"
        stroke="var(--color-border)"
        strokeWidth="1.4"
      />
      <line x1="10" y1="24" x2="190" y2="24" stroke="var(--color-border)" strokeWidth="1.2" />
      {[18, 25, 32].map((x) => (
        <circle key={x} cx={x} cy="17" r="2" fill="var(--color-fg-muted)" opacity="0.6" />
      ))}

      {/* Hero banner */}
      <rect x="20" y="30" width="108" height="14" rx="3" fill="var(--color-accent)" opacity="0.85" />

      {/* Program cards */}
      {CARDS.map(({ x }, index) => (
        <g key={x}>
          <motion.rect
            x={x}
            y="52"
            width="26"
            height="40"
            rx="4"
            fill="none"
            stroke="var(--color-fg)"
            strokeWidth="1.3"
            initial={{ opacity: 0.3 }}
            animate={
              shouldReduceMotion
                ? { opacity: index === 0 ? 0.9 : 0.3 }
                : { opacity: [0.3, 0.3, 0.95, 0.3, 0.3] }
            }
            transition={{
              duration: CARD_STEP_SECONDS * CARDS.length,
              repeat: shouldReduceMotion ? 0 : Infinity,
              delay: index * CARD_STEP_SECONDS,
              ease: "easeInOut",
            }}
          />
          <line
            x1={x + 5}
            y1="62"
            x2={x + 21}
            y2="62"
            stroke="var(--color-fg)"
            strokeWidth="1.1"
            opacity="0.35"
          />
          <line
            x1={x + 5}
            y1="69"
            x2={x + 17}
            y2="69"
            stroke="var(--color-fg)"
            strokeWidth="1.1"
            opacity="0.35"
          />
        </g>
      ))}

      {/* Notice board: lines scroll upward inside a clip */}
      <clipPath id={NOTICE_CLIP_ID}>
        <rect x="136" y="30" width="46" height="62" rx="4" />
      </clipPath>
      <rect
        x="136"
        y="30"
        width="46"
        height="62"
        rx="4"
        fill="none"
        stroke="var(--color-accent-2)"
        strokeWidth="1.3"
      />
      <g clipPath={`url(#${NOTICE_CLIP_ID})`}>
        <motion.g
          animate={shouldReduceMotion ? undefined : { y: [0, -NOTICE_LINE_GAP * 3] }}
          transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
        >
          {NOTICE_LINES.map((line) => (
            <g key={line}>
              <circle cx="143" cy={38 + line * NOTICE_LINE_GAP} r="1.8" fill="var(--color-accent-2)" />
              <line
                x1="149"
                y1={38 + line * NOTICE_LINE_GAP}
                x2={line % 2 === 0 ? 176 : 170}
                y2={38 + line * NOTICE_LINE_GAP}
                stroke="var(--color-fg)"
                strokeWidth="1.3"
                opacity="0.4"
              />
            </g>
          ))}
        </motion.g>
      </g>

      {/* Library: shelf on the left, student on the right, a book travelling between them */}
      <rect x="14" y="116" width="26" height="4" rx="1" fill="var(--color-fg-muted)" opacity="0.6" />
      <circle cx="176" cy="114" r="5" fill="none" stroke="var(--color-accent)" strokeWidth="1.6" />
      <path
        d="M168 128 a8 8 0 0 1 16 0"
        fill="none"
        stroke="var(--color-accent)"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <motion.rect
        y="108"
        width="9"
        height="12"
        rx="1.5"
        fill="var(--color-accent)"
        initial={{ x: 22 }}
        animate={shouldReduceMotion ? undefined : { x: [22, 22, 150, 150, 22], y: [0, 0, -6, 0, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", times: [0, 0.15, 0.5, 0.65, 1] }}
      />
    </>
  );
}
