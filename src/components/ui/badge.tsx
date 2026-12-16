import { cva } from "class-variance-authority";
import type { VariantProps } from "class-variance-authority";
import type { ComponentProps } from "react";

import { cn } from "@/lib/utils/classnames";

export const badgeVariants = cva("inline-flex items-center rounded-md px-2.5 py-1 font-mono text-[11px]", {
  variants: {
    variant: {
      outline: "border border-border text-fg-muted",
      accent: "bg-accent-soft text-accent",
    },
  },
  defaultVariants: { variant: "outline" },
});

export type BadgeProps = ComponentProps<"span"> & VariantProps<typeof badgeVariants>;

export function Badge({ className, variant, ...props }: BadgeProps) {
  return <span data-slot="badge" className={cn(badgeVariants({ variant }), className)} {...props} />;
}
