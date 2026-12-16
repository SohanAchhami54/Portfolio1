"use client";

import { motion } from "motion/react";

import TechChip from "@/components/modules/tech-stack/tech-chip";
import Section from "@/components/shared/layout/section";
import SectionHeading from "@/components/shared/section-heading";
import { Eyebrow } from "@/components/ui/eyebrow";
import { TECH_STACK } from "@/content/tech-stack";
import { fadeUp, revealOnScroll, stagger } from "@/lib/motion/variants";

export default function TechStack() {
  return (
    <Section id="stack" tone="soft">
      <SectionHeading
        eyebrow={TECH_STACK.eyebrow}
        title={TECH_STACK.title}
        description={TECH_STACK.description}
      />

      <div className="mx-auto flex max-w-4xl flex-col gap-10">
        {TECH_STACK.groups.map((group) => (
          <motion.div key={group.key} {...revealOnScroll} variants={stagger(0.06)}>
            <motion.div variants={fadeUp}>
              <Eyebrow tone="muted" className="mb-4">
                {group.label}
              </Eyebrow>
            </motion.div>
            <motion.ul variants={stagger(0.05)} className="flex flex-wrap gap-3">
              {group.items.map((item) => (
                <TechChip key={item.name} {...item} />
              ))}
            </motion.ul>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
