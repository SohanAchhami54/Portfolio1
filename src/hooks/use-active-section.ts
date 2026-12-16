"use client";

import { useEffect, useState } from "react";

import { SECTIONS } from "@/content/sections";
import type { SectionId } from "@/content/sections";

// A section counts as current once its top passes this line from the top of the viewport.
const REFERENCE_LINE = 160;
const BOTTOM_TOLERANCE = 2;

/**
 * The id of the page section the reader is in. Recomputed from geometry on every scroll tick, so
 * it stays right however tall a section is. At the very bottom the lowest section wins, because a
 * short last section can never scroll up to the line.
 */
export default function useActiveSection(): SectionId {
  const [active, setActive] = useState<SectionId>("top");

  useEffect(() => {
    const sections = SECTIONS.map(({ id }) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null,
    );

    const update = () => {
      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - BOTTOM_TOLERANCE;
      let currentTop = -Infinity;
      let current: SectionId | null = null;
      for (const section of sections) {
        const top = section.getBoundingClientRect().top;
        const match = SECTIONS.find(({ id }) => id === section.id);
        if (match && (atBottom || top <= REFERENCE_LINE) && top > currentTop) {
          current = match.id;
          currentTop = top;
        }
      }
      if (current) setActive(current);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    // Resizes and late layout shifts move sections without a scroll event.
    const resizeObserver = new ResizeObserver(update);
    resizeObserver.observe(document.body);
    return () => {
      window.removeEventListener("scroll", update);
      resizeObserver.disconnect();
    };
  }, []);

  return active;
}
