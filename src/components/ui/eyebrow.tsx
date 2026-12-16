import { cva } from "class-variance-authority";
import type { VariantProps } from "class-variance-authority";
import type { ComponentProps } from "react";

import { EYEBROW } from "@/lib/styles/typography";
import { cn } from "@/lib/utils/classnames";

export const eyebrowVariants = cva(EYEBROW, {
  variants: { tone: { accent: "text-accent", muted: "text-fg-muted" } },
  defaultVariants: { tone: "accent" },
});

export type EyebrowProps = ComponentProps<"p"> & VariantProps<typeof eyebrowVariants>;

export function Eyebrow({ className, tone, ...props }: EyebrowProps) {
  return <p data-slot="eyebrow" className={cn(eyebrowVariants({ tone }), className)} {...props} />;
}
