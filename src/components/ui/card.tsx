import { cva } from "class-variance-authority";
import type { VariantProps } from "class-variance-authority";
import type { ComponentProps } from "react";

import { cn } from "@/lib/utils/classnames";

export const cardVariants = cva("rounded-2xl border border-border bg-surface", {
  variants: {
    padding: { md: "p-5", lg: "p-6 sm:p-8" },
    /** Accent border on hover, for cards that react to the pointer. */
    interactive: {
      true: "transition-colors duration-300 hover:border-accent/50",
      false: "",
    },
  },
  defaultVariants: { padding: "md", interactive: false },
});

export type CardProps = ComponentProps<"div"> & VariantProps<typeof cardVariants>;

export function Card({ className, padding, interactive, ...props }: CardProps) {
  return (
    <div data-slot="card" className={cn(cardVariants({ padding, interactive }), className)} {...props} />
  );
}
