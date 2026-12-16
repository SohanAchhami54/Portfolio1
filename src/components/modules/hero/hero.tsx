"use client";

import { motion } from "motion/react";

import AnimatedCounter from "@/components/modules/hero/animated-counter";
import HeroPortrait from "@/components/modules/hero/hero-portrait";
import SectionLink from "@/components/shared/section-link";
import SocialLinks from "@/components/shared/social-links";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { HERO } from "@/content/hero";
import { fadeUp, stagger } from "@/lib/motion/variants";

export default function Hero() {
  return (
    <section
      id="top"
      className="relative w-full overflow-hidden px-[6%] pt-32 pb-16 sm:px-[8%] lg:px-8 lg:pt-36 lg:pb-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_15%_40%,color-mix(in_srgb,var(--color-accent)_16%,transparent),transparent_50%)]"
      />

      <div className="mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-2">
        <motion.div
          initial="hidden"
          animate="show"
          variants={stagger(0.12)}
          className="flex flex-col items-start"
        >
          <motion.p variants={fadeUp} className="text-lg text-fg-muted">
            {HERO.greeting}
          </motion.p>
          <motion.p variants={fadeUp} className="text-xl font-bold text-fg">
            {HERO.name}
          </motion.p>
          <motion.h1
            variants={fadeUp}
            className="mt-2 mb-6 text-5xl leading-tight font-black tracking-tight text-accent sm:text-6xl"
          >
            {HERO.role}
          </motion.h1>

          <motion.div variants={fadeUp} className="mb-8">
            <SocialLinks />
          </motion.div>

          <motion.div variants={fadeUp} className="mb-10 flex flex-wrap gap-4">
            <Button asChild>
              <SectionLink to="contact">{HERO.primaryCta}</SectionLink>
            </Button>
            <Button asChild variant="outline">
              <SectionLink to="projects">{HERO.secondaryCta}</SectionLink>
            </Button>
          </motion.div>

          <motion.div variants={fadeUp} className="w-full max-w-md">
            <Card padding="md" className="grid grid-cols-3 divide-x divide-border">
              {HERO.stats.map(({ value, suffix, label }) => (
                <div key={label} className="px-3 first:pl-0 last:pr-0 sm:px-5">
                  <p className="text-2xl font-black text-accent">
                    <AnimatedCounter value={value} suffix={suffix} />
                  </p>
                  <p className="text-xs leading-snug font-bold text-fg sm:text-sm">{label}</p>
                </div>
              ))}
            </Card>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <HeroPortrait />
        </motion.div>
      </div>
    </section>
  );
}
