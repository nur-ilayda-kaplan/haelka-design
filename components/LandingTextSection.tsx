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
  const textColumn = (
    <div>
      <h2 className={headingClassName}>{title}</h2>
      <div className={bodyClassName}>
        {paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
        {children}
      </div>
    </div>
  );

  return (
    <section id={id} className={`${backgroundClassName} ${sectionClassName}`}>
      <motion.div
        className={`mx-auto w-full px-4 ${containerClassName}`}
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      >
        {media ? (
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-2 lg:gap-14">
            {mediaPosition === "left" ? media : null}
            {textColumn}
            {mediaPosition === "right" ? media : null}
          </div>
        ) : (
          textColumn
        )}
      </motion.div>
    </section>
  );
}
