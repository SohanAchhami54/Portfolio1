"use client";

import { motion } from "motion/react";

import { scaleIn } from "@/lib/motion/variants";
import type { TechItem } from "@/types/content";

export type TechChipProps = TechItem;

/** One technology or tool: its icon and name, lifting slightly on hover. */
export default function TechChip({ name, icon: Icon }: TechChipProps) {
  return (
    <motion.li
      variants={scaleIn}
      whileHover={{ y: -4, scale: 1.04 }}
      className="group flex items-center gap-3 rounded-xl border border-border bg-surface px-5 py-3 transition-colors duration-300 hover:border-accent/60"
    >
      <Icon aria-hidden="true" className="h-5 w-5 shrink-0 text-accent" />
      <span className="font-bold text-fg">{name}</span>
    </motion.li>
  );
}
