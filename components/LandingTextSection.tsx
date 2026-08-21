"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { useReveal } from "@/lib/scrollReveal";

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

  const textColumn = (
    <div>
      <motion.h2 className={headingClassName} variants={item}>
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
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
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
