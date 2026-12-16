"use client";

import { motion } from "motion/react";

import ProjectCard from "@/components/modules/projects/project-card";
import Section from "@/components/shared/layout/section";
import SectionHeading from "@/components/shared/section-heading";
import { PROJECTS, PROJECTS_SECTION } from "@/content/projects";
import { revealOnScroll, stagger } from "@/lib/motion/variants";

export default function Projects() {
  return (
    <Section id="projects">
      <SectionHeading
        eyebrow={PROJECTS_SECTION.eyebrow}
        title={PROJECTS_SECTION.title}
        description={PROJECTS_SECTION.description}
      />

      <motion.div
        {...revealOnScroll}
        viewport={{ once: true, amount: 0.1 }}
        variants={stagger(0.15)}
        className="mx-auto flex max-w-6xl flex-col gap-8"
      >
        {PROJECTS.map((project, index) => (
          <ProjectCard key={project.slug} project={project} isReversed={index % 2 === 1} />
        ))}
      </motion.div>
    </Section>
  );
}
