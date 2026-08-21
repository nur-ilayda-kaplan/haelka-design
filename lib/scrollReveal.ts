"use client";

import { useMemo } from "react";
import { useReducedMotion, type Variants } from "framer-motion";

const REVEAL_Y = 32;
const REVEAL_DURATION = 1.1;
const REVEAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
const REVEAL_STAGGER = 0.16;
const REVEAL_BLUR = 6;

// Scroll-reveal variants shared by every section/card on the site. Framer
// Motion doesn't auto-respect prefers-reduced-motion, so useReveal() swaps
// in a motion-free (opacity-only, no stagger) set of variants when the OS
// setting is on.
export function useReveal() {
  const prefersReducedMotion = useReducedMotion();

  return useMemo(() => {
    const container: Variants = {
      hidden: {},
      visible: {
        transition: prefersReducedMotion
          ? {}
          : { staggerChildren: REVEAL_STAGGER, delayChildren: 0.1 },
      },
    };

    const item: Variants = prefersReducedMotion
      ? {
          hidden: { opacity: 0 },
          visible: { opacity: 1, transition: { duration: 0.2 } },
        }
      : {
          hidden: {
            opacity: 0,
            y: REVEAL_Y,
            filter: `blur(${REVEAL_BLUR}px)`,
          },
          visible: {
            opacity: 1,
            y: 0,
            filter: "blur(0px)",
            transition: {
              duration: REVEAL_DURATION,
              ease: REVEAL_EASE,
              filter: { duration: REVEAL_DURATION * 0.85 },
            },
          },
        };

    return { container, item };
  }, [prefersReducedMotion]);
}
