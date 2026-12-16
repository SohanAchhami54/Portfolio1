"use client";

import type { ComponentProps, MouseEvent } from "react";

import type { SectionId } from "@/content/sections";
import { scrollToSection } from "@/lib/utils/scroll";

export type SectionLinkProps = Omit<ComponentProps<"a">, "href"> & {
  /** The section to scroll to. */
  to: SectionId;
};

/**
 * A link to a page section that scrolls there and keeps the URL clean (no `#about`). It still has a
 * real `href`, so it works without JavaScript, and modified clicks (open in a new tab) behave normally.
 */
export default function SectionLink({ to, onClick, ...props }: SectionLinkProps) {
  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event);
    const isModified = event.metaKey || event.ctrlKey || event.shiftKey || event.altKey;
    if (event.defaultPrevented || event.button !== 0 || isModified) return;
    event.preventDefault();
    scrollToSection(to);
  };

  return <a href={`#${to}`} onClick={handleClick} {...props} />;
}
