import Logo from "@/components/shared/logo";
import SocialLinks from "@/components/shared/social-links";
import { FOOTER } from "@/content/footer";
import { SECTIONS } from "@/content/sections";
import { SITE } from "@/content/site";

export default function Footer() {
  return (
    <footer className="w-full border-t border-border bg-bg-soft px-[6%] pt-12 pb-8 sm:px-[8%] lg:px-8">
      <div className="mx-auto flex max-w-6xl flex-col gap-8">
        <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
          <div className="flex flex-col gap-2">
            <Logo />
            <p className="font-mono text-xs text-fg-muted">{FOOTER.tagline}</p>
          </div>

          <nav aria-label={FOOTER.navLabel}>
            <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm font-bold text-fg-muted">
              {SECTIONS.map(({ id, label }) => (
                <li key={id}>
                  <a href={`#${id}`} className="transition-colors duration-300 hover:text-accent">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="h-px bg-border" />

        <div className="flex flex-col items-start justify-between gap-6 text-xs text-fg-muted sm:flex-row sm:items-center">
          <div className="flex items-center gap-4">
            <span className="font-mono text-[10px] tracking-[0.18em] uppercase">{FOOTER.connectLabel}</span>
            <SocialLinks />
          </div>

          <div className="flex flex-col gap-1 font-mono sm:items-end">
            <p>
              © {new Date().getFullYear()} {SITE.name}. {FOOTER.rights}
            </p>
            <p>{FOOTER.builtWith}</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
