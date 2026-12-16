"use client";

import { motion, useReducedMotion } from "motion/react";

// Client, API and database in a row with request packets looping between them, and a bike riding
// along a road underneath: a booking going through the rental app, abstracted.
const NODES = [
  { x: 12, label: "Client" },
  { x: 76, label: "API" },
  { x: 140, label: "MongoDB" },
] as const;

const NODE_WIDTH = 48;
const NODE_Y = 24;
const NODE_HEIGHT = 34;
const PACKET_Y = NODE_Y + NODE_HEIGHT / 2;
const LOOP_SECONDS = 3.4;
const RIDE_SECONDS = 6;

export default function RentalVisual() {
  const shouldReduceMotion = useReducedMotion();
  const loop = (delay = 0) => ({
    duration: LOOP_SECONDS,
    repeat: shouldReduceMotion ? 0 : Infinity,
    delay,
    ease: "easeInOut" as const,
  });

  return (
    <>
      {/* Links between the nodes */}
      <line x1="60" y1={PACKET_Y} x2="76" y2={PACKET_Y} stroke="var(--color-border)" strokeWidth="1.4" />
      <line x1="124" y1={PACKET_Y} x2="140" y2={PACKET_Y} stroke="var(--color-border)" strokeWidth="1.4" />

      {/* Nodes */}
      {NODES.map(({ x, label }, index) => (
        <g key={label}>
          <motion.rect
            x={x}
            y={NODE_Y}
            width={NODE_WIDTH}
            height={NODE_HEIGHT}
            rx="6"
            fill="var(--color-surface)"
            stroke="var(--color-accent)"
            strokeWidth="1.4"
            animate={shouldReduceMotion ? undefined : { opacity: [0.55, 1, 0.55] }}
            transition={loop(index * (LOOP_SECONDS / 3))}
          />
          <text
            x={x + NODE_WIDTH / 2}
            y={PACKET_Y + 2.5}
            textAnchor="middle"
            fontSize="7"
            fontWeight="700"
            fill="var(--color-fg)"
          >
            {label}
          </text>
        </g>
      ))}

      {/* Request packet: client, API, database, then fades */}
      <motion.circle
        r="3.2"
        cy={PACKET_Y}
        fill="var(--color-accent)"
        initial={{ cx: 36, opacity: 1 }}
        animate={shouldReduceMotion ? undefined : { cx: [36, 100, 164, 164], opacity: [1, 1, 1, 0] }}
        transition={{ ...loop(), times: [0, 0.4, 0.85, 1] }}
      />

      {/* Road with moving dashes */}
      <line x1="0" y1="122" x2="200" y2="122" stroke="var(--color-border)" strokeWidth="1.4" />
      <motion.line
        x1="0"
        y1="130"
        x2="200"
        y2="130"
        stroke="var(--color-fg-muted)"
        strokeWidth="1.2"
        strokeDasharray="8 10"
        opacity="0.5"
        animate={shouldReduceMotion ? undefined : { strokeDashoffset: [0, -36] }}
        transition={{ duration: 1.4, repeat: Infinity, ease: "linear" }}
      />

      {/* Bike */}
      <motion.g
        initial={{ x: -40 }}
        animate={shouldReduceMotion ? { x: 80 } : { x: [-40, 210] }}
        transition={{ duration: RIDE_SECONDS, repeat: shouldReduceMotion ? 0 : Infinity, ease: "linear" }}
      >
        <circle cx="8" cy="114" r="7" fill="none" stroke="var(--color-accent)" strokeWidth="1.8" />
        <circle cx="32" cy="114" r="7" fill="none" stroke="var(--color-accent)" strokeWidth="1.8" />
        <path
          d="M8 114 L18 98 L28 98 L32 114 M18 98 L22 114 L8 114 M26 98 L24 92 L30 92"
          fill="none"
          stroke="var(--color-accent-2)"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </motion.g>

      {/* Paid badge pulsing at the end of each loop */}
      <motion.g
        animate={shouldReduceMotion ? undefined : { opacity: [0, 0, 1, 1, 0], scale: [0.8, 0.8, 1, 1, 0.8] }}
        transition={{ ...loop(), times: [0, 0.6, 0.72, 0.95, 1] }}
        style={{ transformOrigin: "164px 78px" }}
      >
        <circle cx="164" cy="78" r="9" fill="var(--color-accent)" />
        <path
          d="M159.5 78.5 L162.8 81.8 L168.5 75"
          fill="none"
          stroke="var(--color-accent-fg)"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </motion.g>
    </>
  );
}
