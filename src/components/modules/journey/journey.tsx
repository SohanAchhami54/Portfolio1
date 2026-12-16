"use client";

import { motion, useReducedMotion } from "motion/react";

import Section from "@/components/shared/layout/section";
import { Eyebrow } from "@/components/ui/eyebrow";
import { JOURNEY } from "@/content/journey";
import { fadeUp, revealOnScroll, stagger } from "@/lib/motion/variants";
import { SECTION_DESCRIPTION, SECTION_TITLE } from "@/lib/styles/typography";
import { cn } from "@/lib/utils/classnames";

const PULSE_STEP_SECONDS = 1.6;

export default function Journey() {
  const shouldReduceMotion = useReducedMotion();
  const lastIndex = JOURNEY.steps.length - 1;

  return (
    <Section id="journey" tone="soft" compact>
      <div className="mx-auto max-w-6xl">
        <motion.div
          {...revealOnScroll}
          variants={stagger(0.1)}
          className="mb-8 grid gap-3 lg:mb-10 lg:grid-cols-2 lg:items-end lg:gap-12"
        >
          <div>
            <motion.div variants={fadeUp}>
              <Eyebrow className="mb-2">{JOURNEY.eyebrow}</Eyebrow>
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
          variants={stagger(0.12)}
          className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4 lg:gap-4"
        >
          {JOURNEY.steps.map((step, index) => {
            const isGoal = index === lastIndex;
            return (
              <motion.li
                key={step.title}
                variants={fadeUp}
                className={cn(
                  "relative flex flex-col gap-2 overflow-hidden rounded-xl border p-4",
                  isGoal ? "border-accent bg-accent text-accent-fg" : "border-border bg-surface",
                )}
              >
                {/* A soft highlight that walks across the steps, forever. */}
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

                <div className="relative flex items-center gap-3">
                  <span
                    aria-hidden="true"
                    className={cn(
                      "flex h-7 w-7 shrink-0 items-center justify-center rounded-full font-mono text-xs font-bold",
                      isGoal ? "bg-accent-fg text-accent" : "border border-accent text-accent",
                    )}
                  >
                    {index + 1}
                  </span>
                  <Eyebrow tone="muted" className={cn(isGoal && "text-accent-fg/70")}>
                    {step.stage}
                  </Eyebrow>
                </div>

                <h3 className="relative text-base leading-snug font-black">{step.title}</h3>
                <p
                  className={cn(
                    "relative text-sm leading-relaxed",
                    isGoal ? "text-accent-fg/80" : "text-fg-muted",
                  )}
                >
                  {step.detail}
                </p>
              </motion.li>
            );
          })}
        </motion.ol>
      </div>
    </Section>
  );
}
