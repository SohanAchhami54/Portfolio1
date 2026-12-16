import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils/classnames";
import type { ContactFieldCopy, ContactFieldName } from "@/types/content";

export type ContactFieldProps = {
  name: ContactFieldName;
  copy: ContactFieldCopy;
  type?: "text" | "email";
  isRequired?: boolean;
  /** Renders a textarea instead of an input. */
  isMultiline?: boolean;
  className?: string;
};

/** One labeled contact form control. */
export default function ContactField({
  name,
  copy,
  type = "text",
  isRequired = false,
  isMultiline = false,
  className,
}: ContactFieldProps) {
  const controlProps = { id: name, name, required: isRequired, placeholder: copy.placeholder };

  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <Label htmlFor={name}>{copy.label}</Label>
      {isMultiline ? <Textarea rows={5} {...controlProps} /> : <Input type={type} {...controlProps} />}
    </div>
  );
}
