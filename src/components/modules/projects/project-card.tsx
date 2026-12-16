"use client";

import { motion } from "motion/react";
import { FiArrowUpRight } from "react-icons/fi";

import { PROJECT_VISUALS } from "@/components/modules/projects/visuals";
import VisualFrame from "@/components/shared/visual-frame";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Eyebrow } from "@/components/ui/eyebrow";
import { PROJECTS_SECTION } from "@/content/projects";
import { fadeUp } from "@/lib/motion/variants";
import { cn } from "@/lib/utils/classnames";
import type { Project } from "@/types/content";

export type ProjectCardProps = {
  project: Project;
  /** Put the visual on the right from `lg` up, so the list alternates sides. */
  isReversed?: boolean;
};

export default function ProjectCard({ project, isReversed = false }: ProjectCardProps) {
  const Visual = PROJECT_VISUALS[project.visual];

  return (
    <motion.article variants={fadeUp}>
      <Card
        padding="lg"
        interactive
        className={cn(
          "grid items-center gap-8 lg:grid-cols-2 lg:gap-12",
          isReversed && "lg:[&>*:first-child]:order-2",
        )}
      >
        <VisualFrame label={project.visualLabel}>
          <Visual />
        </VisualFrame>

        <div className="flex flex-col gap-5">
          <div>
            <h3 className="mb-1 text-2xl font-black tracking-tight">{project.title}</h3>
            <p className="font-bold text-accent">{project.summary}</p>
          </div>

          <p className="text-sm leading-relaxed text-fg-muted">{project.description}</p>

          <ul className="flex flex-col gap-1.5 text-sm text-fg-muted">
            {project.highlights.map((highlight) => (
              <li key={highlight} className="flex gap-2.5 leading-snug">
                <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                {highlight}
              </li>
            ))}
          </ul>

          <div className="flex flex-col gap-3">
            <div>
              <Eyebrow tone="muted" className="mb-2">
                {PROJECTS_SECTION.stackLabel}
              </Eyebrow>
              <ul className="flex flex-wrap gap-2">
                {project.stack.map((item) => (
                  <li key={item}>
                    <Badge variant="accent">{item}</Badge>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <Eyebrow tone="muted" className="mb-2">
                {PROJECTS_SECTION.toolsLabel}
              </Eyebrow>
              <ul className="flex flex-wrap gap-2">
                {project.tools.map((item) => (
                  <li key={item}>
                    <Badge>{item}</Badge>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <Button asChild variant="outline" size="sm" className="self-start">
            <a href={project.link} target="_blank" rel="noopener noreferrer">
              {PROJECTS_SECTION.viewLabel}
              <FiArrowUpRight aria-hidden="true" className="h-4 w-4" />
            </a>
          </Button>
        </div>
      </Card>
    </motion.article>
  );
}
