"use client";

import { motion, useReducedMotion } from "motion/react";

import { HERO } from "@/content/hero";
import { SITE } from "@/content/site";
import { STACK_ITEMS } from "@/content/tech-stack";

const ORBIT_SECONDS = 36;
const SPIN_FULL_TURN = 360;

/** Position of item `index` of `count` on a ring, as percentages of the square, starting at the top. */
function ringPosition(index: number, count: number) {
  const angle = (index / count) * 2 * Math.PI - Math.PI / 2;
  return {
    left: `${(50 + 46 * Math.cos(angle)).toFixed(2)}%`,
    top: `${(50 + 46 * Math.sin(angle)).toFixed(2)}%`,
  };
}

/**
 * The hero visual: a dark disc with the initials, ringed by the tech stack icons. The ring turns
 * slowly forever and each icon turns the other way, so the icons stay upright. Static under
 * reduced motion.
 */
export default function HeroPortrait() {
  const shouldReduceMotion = useReducedMotion();
  const spin = (degrees: number) =>
    shouldReduceMotion
      ? undefined
      : {
          animate: { rotate: degrees },
          transition: { duration: ORBIT_SECONDS, repeat: Infinity, ease: "linear" as const },
        };

  return (
    <div
      role="img"
      aria-label={HERO.portraitLabel}
      className="relative mx-auto aspect-square w-full max-w-md"
    >
      <div aria-hidden="true" className="absolute inset-0 rounded-full bg-accent/10 blur-3xl" />

      <div
        aria-hidden="true"
        className="absolute inset-[9%] flex items-center justify-center rounded-full border border-border bg-surface"
      >
        <motion.span
          animate={shouldReduceMotion ? undefined : { scale: [1, 1.04, 1] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          className="text-7xl font-black tracking-tight text-accent sm:text-8xl"
        >
          {SITE.initials}
        </motion.span>
      </div>

      <motion.div aria-hidden="true" className="absolute inset-0" {...spin(SPIN_FULL_TURN)}>
        {STACK_ITEMS.map(({ name, icon: Icon }, index) => (
          <div
            key={name}
            className="absolute -translate-x-1/2 -translate-y-1/2"
            style={ringPosition(index, STACK_ITEMS.length)}
          >
            <motion.div
              {...spin(-SPIN_FULL_TURN)}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-border bg-bg text-accent shadow-lg shadow-black/40 sm:h-12 sm:w-12"
            >
              <Icon className="h-5 w-5" />
            </motion.div>
          </div>
        ))}
      </motion.div>
    </div>
  );
}
