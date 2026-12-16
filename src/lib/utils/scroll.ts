/**
 * Scrolls a page section into view without touching the URL. The section's `scroll-mt` keeps it
 * clear of the fixed navbar. Smooth unless the visitor asked for reduced motion.
 */
export function scrollToSection(id: string) {
  const shouldReduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.getElementById(id)?.scrollIntoView({ behavior: shouldReduceMotion ? "auto" : "smooth" });
}
