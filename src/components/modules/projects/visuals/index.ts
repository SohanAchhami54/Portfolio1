import type { ComponentType } from "react";

import AuthVisual from "@/components/modules/projects/visuals/auth-visual";
import CollegeVisual from "@/components/modules/projects/visuals/college-visual";
import RentalVisual from "@/components/modules/projects/visuals/rental-visual";
import type { ProjectVisualKey } from "@/types/content";

/** The animated drawing for each project, looked up by the `visual` key in content/projects.ts. */
export const PROJECT_VISUALS: Record<ProjectVisualKey, ComponentType> = {
  rental: RentalVisual,
  auth: AuthVisual,
  college: CollegeVisual,
};
