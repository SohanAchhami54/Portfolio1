import { FiArrowUp } from "react-icons/fi";

import Logo from "@/components/shared/logo";
import SectionLink from "@/components/shared/section-link";
import { FOOTER } from "@/content/footer";
import { SECTIONS } from "@/content/sections";
import { SITE } from "@/content/site";

const LINK_CLASSES =
  "inline-flex items-center gap-1.5 font-bold text-fg-muted transition-colors duration-300 hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

/** A slim two-row footer: logo with section links, then the copyright line with a way back up. */
export default function Footer() {
  return (
    <footer className="w-full border-t border-border bg-bg-soft px-[6%] py-8 sm:px-[8%] lg:px-8">
      <div className="mx-auto flex max-w-6xl flex-col gap-5">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <SectionLink to="top" aria-label={FOOTER.backToTop}>
            <Logo />
          </SectionLink>

          <nav aria-label={FOOTER.navLabel}>
            <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
              {SECTIONS.map(({ id, label }) => (
                <li key={id}>
                  <SectionLink to={id} className={LINK_CLASSES}>
                    {label}
                  </SectionLink>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="flex flex-col items-start justify-between gap-2 border-t border-border pt-5 text-xs text-fg-muted sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {SITE.name}. {FOOTER.rights} {FOOTER.builtWith}
          </p>
          <SectionLink to="top" className={LINK_CLASSES}>
            {FOOTER.backToTop}
            <FiArrowUp aria-hidden="true" className="h-3.5 w-3.5" />
          </SectionLink>
        </div>
      </div>
    </footer>
  );
}
