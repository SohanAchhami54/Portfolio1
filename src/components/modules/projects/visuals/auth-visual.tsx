"use client";

import { motion, useReducedMotion } from "motion/react";

// A sign-up form, a one-time code filling in digit by digit, and a lock that opens once the code
// is accepted: the verification flow, abstracted. One 5 second timeline repeats forever.
const LOOP_SECONDS = 5;
const DIGITS = [
  { x: 72, time: 0.25 },
  { x: 90, time: 0.35 },
  { x: 108, time: 0.45 },
  { x: 126, time: 0.55 },
] as const;
const DIGIT_BOX = 14;
const OTP_Y = 56;

export default function AuthVisual() {
  const shouldReduceMotion = useReducedMotion();
  const loop = {
    duration: LOOP_SECONDS,
    repeat: shouldReduceMotion ? 0 : Infinity,
    ease: "easeInOut" as const,
  };

  return (
    <>
      {/* Sign-up form */}
      <rect
        x="10"
        y="36"
        width="44"
        height="64"
        rx="6"
        fill="var(--color-surface)"
        stroke="var(--color-border)"
        strokeWidth="1.4"
      />
      <rect x="16" y="46" width="32" height="6" rx="2" fill="var(--color-fg)" opacity="0.25" />
      <rect x="16" y="58" width="32" height="6" rx="2" fill="var(--color-fg)" opacity="0.25" />
      <motion.rect
        x="16"
        y="82"
        width="32"
        height="10"
        rx="3"
        fill="var(--color-accent)"
        animate={shouldReduceMotion ? undefined : { opacity: [1, 0.4, 1, 1, 1] }}
        transition={{ ...loop, times: [0, 0.1, 0.2, 0.9, 1] }}
      />

      {/* Link from the form to the code */}
      <motion.line
        x1="54"
        y1="68"
        x2="68"
        y2="68"
        stroke="var(--color-accent)"
        strokeWidth="1.6"
        strokeDasharray="3 3"
        animate={shouldReduceMotion ? undefined : { strokeDashoffset: [0, -12] }}
        transition={{ duration: 0.8, repeat: Infinity, ease: "linear" }}
      />

      {/* One-time code */}
      {DIGITS.map(({ x, time }, index) => (
        <g key={x}>
          <rect
            x={x - DIGIT_BOX / 2 + 7}
            y={OTP_Y}
            width={DIGIT_BOX}
            height={DIGIT_BOX + 4}
            rx="3"
            fill="none"
            stroke="var(--color-fg-muted)"
            strokeWidth="1.2"
          />
          <motion.circle
            cx={x + 7}
            cy={OTP_Y + 9}
            r="2.6"
            fill="var(--color-accent)"
            initial={{ opacity: 0 }}
            animate={shouldReduceMotion ? { opacity: 1 } : { opacity: [0, 0, 1, 1, 0] }}
            transition={{ ...loop, times: [0, time, time + 0.05, 0.85, 0.95] }}
          />
          <text x={x + 7} y={OTP_Y + 30} textAnchor="middle" fontSize="5" fill="var(--color-fg-muted)">
            {index + 1}
          </text>
        </g>
      ))}

      {/* Lock: the shackle lifts and a check appears once the code is in */}
      <g transform="translate(152 52)">
        <motion.path
          d="M7 12 V8 a7 7 0 0 1 14 0 V12"
          fill="none"
          stroke="var(--color-accent)"
          strokeWidth="2"
          strokeLinecap="round"
          animate={shouldReduceMotion ? undefined : { y: [0, 0, -5, -5, 0] }}
          transition={{ ...loop, times: [0, 0.6, 0.7, 0.9, 1] }}
        />
        <rect x="2" y="12" width="24" height="18" rx="4" fill="var(--color-accent)" />
        <motion.path
          d="M9 21 L13 25 L20 17"
          fill="none"
          stroke="var(--color-accent-fg)"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ opacity: 0 }}
          animate={shouldReduceMotion ? { opacity: 1 } : { opacity: [0, 0, 1, 1, 0] }}
          transition={{ ...loop, times: [0, 0.62, 0.7, 0.9, 0.97] }}
        />
      </g>

      {/* Token ribbon under the lock */}
      <motion.rect
        x="146"
        y="98"
        width="36"
        height="8"
        rx="4"
        fill="none"
        stroke="var(--color-accent-2)"
        strokeWidth="1.4"
        animate={shouldReduceMotion ? undefined : { opacity: [0.3, 0.3, 1, 1, 0.3] }}
        transition={{ ...loop, times: [0, 0.65, 0.75, 0.9, 1] }}
      />
      <text x="164" y="104.5" textAnchor="middle" fontSize="5" fontWeight="700" fill="var(--color-accent-2)">
        JWT
      </text>
    </>
  );
}
