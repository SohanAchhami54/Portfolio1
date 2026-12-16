"use client";

import { motion } from "motion/react";

import ContactForm from "@/components/modules/contact/contact-form";
import Section from "@/components/shared/layout/section";
import SectionHeading from "@/components/shared/section-heading";
import SocialLinks from "@/components/shared/social-links";
import { Card } from "@/components/ui/card";
import { Eyebrow } from "@/components/ui/eyebrow";
import { CONTACT } from "@/content/contact";
import { fadeUp, revealOnScroll, stagger } from "@/lib/motion/variants";

export default function Contact() {
  return (
    <Section id="contact" className="relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_85%_20%,color-mix(in_srgb,var(--color-accent)_14%,transparent),transparent_50%)]"
      />

      <SectionHeading eyebrow={CONTACT.eyebrow} title={CONTACT.title} description={CONTACT.intro} />

      <motion.div {...revealOnScroll} variants={stagger(0.12)} className="mx-auto max-w-3xl">
        <motion.div variants={fadeUp}>
          <Card padding="lg">
            <ContactForm />
          </Card>
        </motion.div>

        <motion.div variants={fadeUp} className="mt-12 flex flex-col items-center gap-4">
          <Eyebrow tone="muted">{CONTACT.socialsLabel}</Eyebrow>
          <SocialLinks />
        </motion.div>
      </motion.div>
    </Section>
  );
}
