"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { FiMenu, FiX } from "react-icons/fi";

import Logo from "@/components/shared/logo";
import SectionLink from "@/components/shared/section-link";
import { Button } from "@/components/ui/button";
import { NAVBAR } from "@/content/navbar";
import { SECTIONS } from "@/content/sections";
import useActiveSection from "@/hooks/use-active-section";
import { cn } from "@/lib/utils/classnames";

const SCROLLED_AFTER = 50;

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const active = useActiveSection();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > SCROLLED_AFTER);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 z-50 w-full transition-all duration-300",
        isScrolled || isMenuOpen
          ? "border-b border-border bg-bg/90 backdrop-blur-md backdrop-saturate-150"
          : "bg-transparent",
      )}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-[6%] py-4 sm:px-[8%] lg:px-8">
        <SectionLink to="top" aria-label={NAVBAR.logoLabel}>
          <Logo />
        </SectionLink>

        <nav aria-label={NAVBAR.mainNavLabel} className="hidden lg:block">
          <ul className="flex items-center gap-9">
            {SECTIONS.map(({ id, label }) => (
              <li key={id}>
                <SectionLink
                  to={id}
                  aria-current={active === id ? "true" : undefined}
                  className={cn(
                    "text-sm font-bold transition-colors duration-300",
                    active === id ? "text-accent" : "text-fg-muted hover:text-fg",
                  )}
                >
                  {label}
                </SectionLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <Button asChild size="sm" className="hidden lg:inline-flex">
            <SectionLink to="contact">{NAVBAR.cta}</SectionLink>
          </Button>

          <button
            type="button"
            onClick={() => setIsMenuOpen((isOpen) => !isOpen)}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-menu"
            aria-label={isMenuOpen ? NAVBAR.menuCloseLabel : NAVBAR.menuOpenLabel}
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-md border border-border text-fg transition-colors hover:border-accent hover:text-accent lg:hidden"
          >
            {isMenuOpen ? (
              <FiX aria-hidden="true" className="h-5 w-5" />
            ) : (
              <FiMenu aria-hidden="true" className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isMenuOpen && (
          <motion.nav
            id="mobile-menu"
            aria-label={NAVBAR.mainNavLabel}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden lg:hidden"
          >
            <ul className="flex flex-col gap-1 px-[6%] pt-2 pb-6 sm:px-[8%]">
              {SECTIONS.map(({ id, label }) => (
                <li key={id}>
                  <SectionLink
                    to={id}
                    onClick={() => setIsMenuOpen(false)}
                    aria-current={active === id ? "true" : undefined}
                    className={cn(
                      "block py-2 text-lg font-bold transition-colors",
                      active === id ? "text-accent" : "text-fg-muted hover:text-fg",
                    )}
                  >
                    {label}
                  </SectionLink>
                </li>
              ))}
              <li className="pt-3">
                <Button asChild className="w-full">
                  <SectionLink to="contact" onClick={() => setIsMenuOpen(false)}>
                    {NAVBAR.cta}
                  </SectionLink>
                </Button>
              </li>
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
