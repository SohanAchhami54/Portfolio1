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
      className="relative w-full overflow-hidden px-[6%] pt-24 pb-10 sm:px-[8%] sm:pt-28 sm:pb-14 lg:px-8 lg:pt-36 lg:pb-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_15%_40%,color-mix(in_srgb,var(--color-accent)_16%,transparent),transparent_50%)]"
      />

      <div className="mx-auto grid max-w-6xl items-center gap-8 sm:gap-10 lg:grid-cols-2 lg:gap-14">
        <motion.div
          initial="hidden"
          animate="show"
          variants={stagger(0.12)}
          className="flex flex-col items-center text-center lg:items-start lg:text-left"
        >
          <motion.p variants={fadeUp} className="text-lg text-fg-muted">
            {HERO.greeting}
          </motion.p>
          <motion.p variants={fadeUp} className="text-xl font-bold text-fg">
            {HERO.name}
          </motion.p>
          <motion.h1
            variants={fadeUp}
            className="mt-2 mb-6 text-4xl leading-tight font-black tracking-tight text-accent sm:text-6xl"
          >
            {HERO.role}
          </motion.h1>

          <motion.div variants={fadeUp} className="mb-8">
            <SocialLinks />
          </motion.div>

          <motion.div
            variants={fadeUp}
            className="mb-8 flex w-full max-w-md gap-3 lg:mb-10 lg:w-auto lg:max-w-none lg:gap-4"
          >
            <Button asChild className="flex-1 lg:flex-none">
              <SectionLink to="contact">{HERO.primaryCta}</SectionLink>
            </Button>
            <Button asChild variant="outline" className="flex-1 lg:flex-none">
              <SectionLink to="projects">{HERO.secondaryCta}</SectionLink>
            </Button>
          </motion.div>

          <motion.div variants={fadeUp} className="w-full max-w-md">
            <Card padding="md" className="grid grid-cols-3 divide-x divide-border">
              {HERO.stats.map(({ value, suffix, label }) => (
                <div key={label} className="px-2 lg:px-5 lg:first:pl-0 lg:last:pr-0">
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
          className="order-first lg:order-last"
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
