"use client";

import { motion, useReducedMotion } from "motion/react";

import Section from "@/components/shared/layout/section";
import { Eyebrow } from "@/components/ui/eyebrow";
import { JOURNEY } from "@/content/journey";
import { fadeUp, revealOnScroll, stagger } from "@/lib/motion/variants";
import { SECTION_DESCRIPTION, SECTION_TITLE } from "@/lib/styles/typography";
import { cn } from "@/lib/utils/classnames";

// Each step stands taller than the one before it, so the row reads as a staircase going up. Phones
// stack the steps and ignore the heights. Full class names, so Tailwind can see them.
const STEP_HEIGHTS = ["lg:min-h-64", "lg:min-h-72", "lg:min-h-80", "lg:min-h-96"];
const PULSE_STEP_SECONDS = 1.6;

export default function Journey() {
  const shouldReduceMotion = useReducedMotion();
  const lastIndex = JOURNEY.steps.length - 1;

  return (
    <Section id="journey" tone="soft">
      <div className="mx-auto max-w-6xl">
        <motion.div
          {...revealOnScroll}
          variants={stagger(0.1)}
          className="mb-12 grid gap-4 lg:grid-cols-2 lg:items-end lg:gap-12"
        >
          <div>
            <motion.div variants={fadeUp}>
              <Eyebrow className="mb-3">{JOURNEY.eyebrow}</Eyebrow>
            </motion.div>
            <motion.h2 variants={fadeUp} className={SECTION_TITLE}>
              {JOURNEY.title}
            </motion.h2>
          </div>
          <motion.p
            variants={fadeUp}
            className={cn(SECTION_DESCRIPTION, "mx-0 lg:max-w-md lg:justify-self-end")}
          >
            {JOURNEY.description}
          </motion.p>
        </motion.div>

        <motion.ol
          {...revealOnScroll}
          viewport={{ once: true, amount: 0.15 }}
          variants={stagger(0.15)}
          className="grid gap-4 lg:grid-cols-4 lg:items-end"
        >
          {JOURNEY.steps.map((step, index) => {
            const isGoal = index === lastIndex;
            return (
              <motion.li
                key={step.title}
                variants={fadeUp}
                className={cn(
                  "relative flex flex-col justify-between gap-8 overflow-hidden rounded-2xl border p-6",
                  isGoal ? "border-accent bg-accent text-accent-fg" : "border-border bg-surface",
                  STEP_HEIGHTS[index],
                )}
              >
                {/* A soft highlight that walks up the steps, forever. */}
                {!isGoal && (
                  <motion.span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-accent-soft"
                    initial={{ opacity: 0 }}
                    animate={shouldReduceMotion ? undefined : { opacity: [0, 1, 0, 0] }}
                    transition={{
                      duration: PULSE_STEP_SECONDS * JOURNEY.steps.length,
                      repeat: Infinity,
                      delay: index * PULSE_STEP_SECONDS,
                      ease: "easeInOut",
                      times: [0, 0.2, 0.4, 1],
                    }}
                  />
                )}

                <span
                  aria-hidden="true"
                  className={cn(
                    "relative text-6xl leading-none font-black tracking-tighter",
                    isGoal
                      ? "text-accent-fg/30"
                      : "text-transparent [-webkit-text-stroke:1px_var(--color-accent)]",
                  )}
                >
                  {String(index + 1).padStart(2, "0")}
                </span>

                <div className="relative">
                  <Eyebrow
                    tone={isGoal ? "muted" : "accent"}
                    className={cn("mb-2", isGoal && "text-accent-fg/70")}
                  >
                    {step.stage}
                  </Eyebrow>
                  <h3 className="mb-2 text-xl leading-snug font-black">{step.title}</h3>
                  <p
                    className={cn("text-sm leading-relaxed", isGoal ? "text-accent-fg/80" : "text-fg-muted")}
                  >
                    {step.detail}
                  </p>
                </div>
              </motion.li>
            );
          })}
        </motion.ol>
      </div>
    </Section>
  );
}
