"use client";

import { motion } from "motion/react";

import Section from "@/components/shared/layout/section";
import SectionHeading from "@/components/shared/section-heading";
import { Eyebrow } from "@/components/ui/eyebrow";
import { JOURNEY } from "@/content/journey";
import { drawPath, fadeUp, revealOnScroll, stagger } from "@/lib/motion/variants";

export default function Journey() {
  return (
    <Section id="journey" tone="soft">
      <SectionHeading eyebrow={JOURNEY.eyebrow} title={JOURNEY.title} />

      <motion.div {...revealOnScroll} variants={stagger(0.2)} className="relative mx-auto max-w-2xl pl-8">
        <svg aria-hidden="true" className="absolute top-2 bottom-2 left-0 w-8 overflow-visible">
          <motion.line
            x1="4"
            y1="0"
            x2="4"
            y2="100%"
            stroke="var(--color-accent)"
            strokeWidth="2"
            vectorEffect="non-scaling-stroke"
            variants={drawPath}
          />
        </svg>

        <ol className="flex flex-col gap-12">
          {JOURNEY.steps.map((step) => (
            <motion.li key={step.title} variants={fadeUp} className="relative">
              <span
                aria-hidden="true"
                className="absolute top-2 -left-8 h-3 w-3 rounded-full bg-accent ring-4 ring-bg-soft"
              />
              <Eyebrow tone="muted">{step.stage}</Eyebrow>
              <h3 className="mt-1.5 mb-2 text-lg font-bold">{step.title}</h3>
              <p className="text-sm leading-relaxed text-fg-muted">{step.detail}</p>
            </motion.li>
          ))}
        </ol>
      </motion.div>
    </Section>
  );
}
