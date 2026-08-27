export const typography = {
  // No CSS transition/transform-gpu classes here on purpose: this heading is
  // rendered as a motion.h2 driven by useReveal()'s shared item variant
  // (opacity/y/filter). A CSS `transition` on the same element fights the
  // Framer Motion-driven style writes frame-by-frame, producing a harsher,
  // out-of-sync entrance than its sibling content. The hover micro-
  // interaction lives in LandingTextSection's whileHover instead.
  sectionHeading: "mb-4 text-4xl font-serif text-(--haelka-ink) md:text-5xl",
  sectionBody: "space-y-5 text-lg leading-relaxed text-(--haelka-ink-soft)",
  contactBody: "space-y-6 text-lg leading-relaxed text-(--haelka-ink-soft)",
  // Shared by the desktop header nav and the mobile drawer nav so both
  // render the same link hierarchy instead of drifting independently.
  navLink:
    "text-base font-bold tracking-[0.02em] sm:text-[1.05rem] xl:text-[1.15rem]",
  // Eyebrow/badge label used above card titles (product category, press
  // publication tag).
  eyebrow: "text-xs font-semibold uppercase tracking-[0.12em]",
  // Shared by the hero body lines ("Seni hatırlatır...") and the
  // "Hakkımda" paragraphs so both read at the same size/line-height at
  // every breakpoint.
  heroBody:
    "space-y-1.5 text-[0.92rem] leading-[1.4] sm:text-[1.15rem] md:text-[1.35rem] md:leading-[1.35]",
} as const;
