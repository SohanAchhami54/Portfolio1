import { SITE } from "@/content/site";

/** The wordmark: an accent badge with the initials, then the name. Used in the navbar and footer. */
export default function Logo() {
  return (
    <span className="flex items-center gap-2.5 text-lg font-black tracking-tight whitespace-nowrap">
      <span
        aria-hidden="true"
        className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent text-sm font-black text-accent-fg"
      >
        {SITE.initials}
      </span>
      <span className="text-fg">
        {SITE.givenName} <span className="text-accent">{SITE.familyName}</span>
      </span>
    </span>
  );
}
