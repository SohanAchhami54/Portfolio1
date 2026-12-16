"use client";

import { motion } from "motion/react";

import Section from "@/components/shared/layout/section";
import SectionHeading from "@/components/shared/section-heading";
import { Card } from "@/components/ui/card";
import { ABOUT } from "@/content/about";
import { fadeUp, revealOnScroll, stagger } from "@/lib/motion/variants";

export default function About() {
  return (
    <Section id="about">
      <SectionHeading eyebrow={ABOUT.eyebrow} title={ABOUT.title} />

      <motion.div
        {...revealOnScroll}
        variants={stagger(0.12)}
        className="mx-auto grid max-w-5xl items-start gap-10 lg:grid-cols-[3fr_2fr]"
      >
        <div className="flex flex-col gap-5">
          {ABOUT.paragraphs.map((paragraph) => (
            <motion.p key={paragraph} variants={fadeUp} className="leading-relaxed text-fg-muted">
              {paragraph}
            </motion.p>
          ))}
        </div>

        <motion.div variants={fadeUp}>
          <Card padding="lg">
            <dl className="flex flex-col divide-y divide-border">
              {ABOUT.facts.map(({ label, value }) => (
                <div
                  key={label}
                  className="flex items-baseline justify-between gap-4 py-3 first:pt-0 last:pb-0"
                >
                  <dt className="text-sm text-fg-muted">{label}</dt>
                  <dd className="text-right text-sm font-bold text-fg">{value}</dd>
                </div>
              ))}
            </dl>
          </Card>
        </motion.div>
      </motion.div>
    </Section>
  );
}
