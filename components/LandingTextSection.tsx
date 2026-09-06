"use client";

import { useEffect, useState } from "react";
import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { REVEAL_SECTION_EVENT, useReveal } from "@/lib/scrollReveal";

type LandingTextSectionProps = {
  id: string;
  backgroundClassName: string;
  sectionClassName: string;
  headingClassName: string;
  bodyClassName: string;
  title: string;
  paragraphs: string[];
  children?: ReactNode;
  containerClassName?: string;
  media?: ReactNode;
  mediaPosition?: "left" | "right";
};

export default function LandingTextSection({
  id,
  backgroundClassName,
  sectionClassName,
  headingClassName,
  bodyClassName,
  title,
  paragraphs,
  children,
  containerClassName = "max-w-4xl",
  media,
  mediaPosition = "right",
}: LandingTextSectionProps) {
  const { container, item } = useReveal();
  const [forceVisible, setForceVisible] = useState(false);

  // Normally this section reveals when Framer Motion's `whileInView`
  // below detects it entering the viewport via IntersectionObserver.
  // That isn't guaranteed to fire for a #hash deep link that lands here
  // without a real user scroll gesture — confirmed in the wild: the DOM
  // position ends up correct, but content stays stuck at its "hidden"
  // (opacity: 0) state until the visitor scrolls manually. HomePageContent
  // dispatches this event right when it jumps here programmatically;
  // flipping `animate` to the same "visible" variant string `whileInView`
  // targets makes Framer Motion apply it immediately, propagating to the
  // heading/body/children below via its normal variant-orchestration
  // (the same mechanism that already drives the staggered scroll-reveal).
  useEffect(() => {
    const handleReveal = (event: Event) => {
      const detail = (event as CustomEvent<{ id: string }>).detail;
      if (detail?.id === id) {
        setForceVisible(true);
      }
    };
    window.addEventListener(REVEAL_SECTION_EVENT, handleReveal);
    return () => window.removeEventListener(REVEAL_SECTION_EVENT, handleReveal);
  }, [id]);

  const textColumn = (
    <div>
      <motion.h2
        className={headingClassName}
        variants={item}
        whileHover={{
          scale: 1.03,
          y: -2,
          transition: { duration: 0.3, ease: [0.22, 1, 0.36, 1] },
        }}
      >
        {title}
      </motion.h2>
      <motion.div className={bodyClassName} variants={item}>
        {paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
        {children}
      </motion.div>
    </div>
  );

  return (
    <section id={id} className={`${backgroundClassName} ${sectionClassName}`}>
      <motion.div
        className={`mx-auto w-full px-4 ${containerClassName}`}
        variants={container}
        initial="hidden"
        animate={forceVisible ? "visible" : undefined}
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        {media ? (
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-2 lg:gap-14">
            {mediaPosition === "left" ? (
              <motion.div variants={item}>{media}</motion.div>
            ) : null}
            {textColumn}
            {mediaPosition === "right" ? (
              <motion.div variants={item}>{media}</motion.div>
            ) : null}
          </div>
        ) : (
          textColumn
        )}
      </motion.div>
    </section>
  );
}
