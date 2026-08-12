"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";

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
}: LandingTextSectionProps) {
  return (
    <section id={id} className={`${backgroundClassName} ${sectionClassName}`}>
      <motion.div
        className={`mx-auto w-full px-4 ${containerClassName}`}
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      >
        <h2 className={headingClassName}>{title}</h2>
        <div className={bodyClassName}>
          {paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          {children}
        </div>
      </motion.div>
    </section>
  );
}
