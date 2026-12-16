import type { ComponentProps } from "react";

import { cn } from "@/lib/utils/classnames";

export type LabelProps = ComponentProps<"label">;

export function Label({ className, ...props }: LabelProps) {
  return <label data-slot="label" className={cn("text-sm font-bold text-fg-muted", className)} {...props} />;
}
