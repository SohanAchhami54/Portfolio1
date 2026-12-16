import type { ComponentProps } from "react";

import { FIELD_CLASSES } from "@/components/ui/input";
import { cn } from "@/lib/utils/classnames";

export type TextareaProps = ComponentProps<"textarea">;

export function Textarea({ className, ...props }: TextareaProps) {
  return <textarea data-slot="textarea" className={cn(FIELD_CLASSES, "resize-none", className)} {...props} />;
}
