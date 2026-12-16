import { SOCIAL_LINKS } from "@/content/site";
import { cn } from "@/lib/utils/classnames";

export type SocialLinksProps = { className?: string };

/** Round icon links to every social profile in `SOCIAL_LINKS`. */
export default function SocialLinks({ className }: SocialLinksProps) {
  return (
    <ul className={cn("flex items-center gap-3", className)}>
      {SOCIAL_LINKS.map(({ key, label, href, icon: Icon }) => (
        <li key={key}>
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={label}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-surface text-fg-muted transition-colors duration-300 hover:border-accent hover:bg-accent hover:text-accent-fg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            <Icon aria-hidden="true" className="h-4 w-4" />
          </a>
        </li>
      ))}
    </ul>
  );
}
