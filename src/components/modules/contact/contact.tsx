"use client";

import { motion } from "motion/react";
import { FiArrowUpRight, FiCheck } from "react-icons/fi";

import ContactForm from "@/components/modules/contact/contact-form";
import Section from "@/components/shared/layout/section";
import { Card } from "@/components/ui/card";
import { Eyebrow } from "@/components/ui/eyebrow";
import { CONTACT } from "@/content/contact";
import { SOCIAL_LINKS } from "@/content/site";
import { fadeUp, revealOnScroll, stagger } from "@/lib/motion/variants";
import { SECTION_TITLE } from "@/lib/styles/typography";
import { cn } from "@/lib/utils/classnames";

/** The profile name at the end of a link, such as "/SohanAchhami54", shown under the network name. */
function handleOf(href: string) {
  return new URL(href).pathname.replace(/\/$/, "");
}

export default function Contact() {
  return (
    <Section id="contact" className="relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_10%_90%,color-mix(in_srgb,var(--color-accent)_14%,transparent),transparent_50%)]"
      />

      <motion.div
        {...revealOnScroll}
        variants={stagger(0.12)}
        className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-5 lg:gap-14"
      >
        <div className="flex flex-col gap-8 lg:col-span-2">
          <div>
            <motion.div variants={fadeUp}>
              <Eyebrow className="mb-3">{CONTACT.eyebrow}</Eyebrow>
            </motion.div>
            <motion.h2 variants={fadeUp} className={cn(SECTION_TITLE, "mb-4")}>
              {CONTACT.title}
            </motion.h2>
            <motion.p variants={fadeUp} className="leading-relaxed text-fg-muted">
              {CONTACT.intro}
            </motion.p>
          </div>

          <motion.div variants={fadeUp}>
            <Eyebrow tone="muted" className="mb-3">
              {CONTACT.topicsLabel}
            </Eyebrow>
            <ul className="flex flex-col gap-2.5">
              {CONTACT.topics.map((topic) => (
                <li key={topic} className="flex items-center gap-3 text-sm font-bold">
                  <span
                    aria-hidden="true"
                    className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent-soft text-accent"
                  >
                    <FiCheck className="h-3.5 w-3.5" />
                  </span>
                  {topic}
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div variants={fadeUp}>
            <Eyebrow tone="muted" className="mb-3">
              {CONTACT.profilesLabel}
            </Eyebrow>
            <ul className="flex flex-col gap-2">
              {SOCIAL_LINKS.map(({ key, label, href, icon: Icon }) => (
                <li key={key}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-4 rounded-xl border border-border bg-surface px-4 py-3 transition-colors duration-300 hover:border-accent/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                  >
                    <Icon aria-hidden="true" className="h-5 w-5 shrink-0 text-accent" />
                    <span className="flex min-w-0 flex-1 flex-col leading-tight">
                      <span className="font-bold">{label}</span>
                      <span className="truncate font-mono text-xs text-fg-muted">{handleOf(href)}</span>
                    </span>
                    <FiArrowUpRight
                      aria-hidden="true"
                      className="h-4 w-4 shrink-0 text-fg-muted transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        <motion.div variants={fadeUp} className="lg:col-span-3">
          <Card padding="lg" className="border-t-4 border-t-accent">
            <h3 className="mb-6 text-2xl font-black tracking-tight">{CONTACT.formTitle}</h3>
            <ContactForm />
          </Card>
        </motion.div>
      </motion.div>
    </Section>
  );
}
