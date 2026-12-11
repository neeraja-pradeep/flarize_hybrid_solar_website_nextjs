const SMOOTH_SCROLL_SETTLE_MS = 500;

/** Scrolls a section into view, then moves focus (e.g. to its heading) once scrolling settles. */
export function scrollToSection(sectionId: string, focusId?: string): void {
  const section = document.getElementById(sectionId);
  if (!section) return;
  const isReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  section.scrollIntoView({ behavior: isReducedMotion ? 'auto' : 'smooth', block: 'start' });
  if (!focusId) return;
  window.setTimeout(
    () => document.getElementById(focusId)?.focus({ preventScroll: true }),
    isReducedMotion ? 0 : SMOOTH_SCROLL_SETTLE_MS,
  );
}
