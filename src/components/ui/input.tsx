import type { ComponentProps } from "react";

import { cn } from "@/lib/utils/classnames";

/** Shared by Input and Textarea, so every form control looks and focuses the same. */
export const FIELD_CLASSES =
  "w-full rounded-lg border border-border bg-bg px-4 py-3 text-sm text-fg transition outline-none placeholder:text-fg-muted/60 focus:border-accent focus:ring-2 focus:ring-accent/20 aria-invalid:border-danger aria-invalid:focus:ring-danger/20";

export type InputProps = ComponentProps<"input">;

export function Input({ className, ...props }: InputProps) {
  return <input data-slot="input" className={cn(FIELD_CLASSES, className)} {...props} />;
}
