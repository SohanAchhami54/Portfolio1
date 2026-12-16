"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";

import { Eyebrow } from "@/components/ui/eyebrow";
import { fadeUp, revealOnScroll, stagger } from "@/lib/motion/variants";
import { SECTION_DESCRIPTION, SECTION_TITLE } from "@/lib/styles/typography";
import { cn } from "@/lib/utils/classnames";

export type SectionHeadingProps = {
  eyebrow: ReactNode;
  title: ReactNode;
  description?: ReactNode;
  className?: string;
};

/** Centered section intro: eyebrow, `h2` and an optional description, revealed on scroll. */
export default function SectionHeading({ eyebrow, title, description, className }: SectionHeadingProps) {
  return (
    <motion.div {...revealOnScroll} variants={stagger(0.1)} className={cn("mb-14 text-center", className)}>
      <motion.div variants={fadeUp}>
        <Eyebrow className="mb-3">{eyebrow}</Eyebrow>
      </motion.div>
      <motion.h2 variants={fadeUp} className={cn(SECTION_TITLE, description && "mb-4")}>
        {title}
      </motion.h2>
      {description && (
        <motion.p variants={fadeUp} className={SECTION_DESCRIPTION}>
          {description}
        </motion.p>
      )}
    </motion.div>
  );
}
