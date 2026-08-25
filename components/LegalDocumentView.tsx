"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { useReveal } from "@/lib/scrollReveal";
import type { LegalDocument } from "@/types/legal";

type LegalDocumentViewProps = {
  document: LegalDocument;
  backLabel: string;
};

export default function LegalDocumentView({
  document,
  backLabel,
}: LegalDocumentViewProps) {
  const { container, item } = useReveal();

  return (
    <main className="bg-(--haelka-white-beige) py-16 lg:py-24">
      <motion.div
        className="mx-auto w-full max-w-3xl px-4"
        variants={container}
        initial="hidden"
        animate="visible"
      >
        <motion.div variants={item}>
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-(--haelka-ink-soft) transition-colors duration-300 hover:text-(--haelka-ink) focus:outline-none focus-visible:ring-2 focus-visible:ring-(--haelka-peanut)"
          >
            <svg
              viewBox="0 0 24 24"
              className="h-4 w-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="m15 18-6-6 6-6" />
            </svg>
            {backLabel}
          </Link>
        </motion.div>

        <motion.h1
          variants={item}
          className="mt-6 font-serif text-4xl text-(--haelka-ink) md:text-5xl"
        >
          {document.title}
        </motion.h1>

        <motion.p
          variants={item}
          className="mt-3 text-sm text-(--haelka-ink-soft)"
        >
          {document.lastUpdatedLabel}
        </motion.p>

        {document.notice ? (
          <motion.div
            variants={item}
            className="mt-6 rounded-2xl border border-[rgba(92,76,66,0.16)] bg-[rgba(255,255,255,0.55)] px-5 py-4 text-base leading-relaxed text-(--haelka-ink-soft)"
          >
            {document.notice}
          </motion.div>
        ) : null}

        {document.intro ? (
          <motion.div
            variants={item}
            className="mt-8 space-y-4 text-lg leading-relaxed text-(--haelka-ink-soft)"
          >
            {document.intro.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </motion.div>
        ) : null}

        <div className="mt-10 space-y-10">
          {document.sections.map((section) => (
            <motion.section key={section.heading} variants={item}>
              <h2 className="font-serif text-2xl text-(--haelka-ink) md:text-3xl">
                {section.heading}
              </h2>
              {section.paragraphs ? (
                <div className="mt-3 space-y-4 text-lg leading-relaxed text-(--haelka-ink-soft)">
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              ) : null}
              {section.listItems ? (
                <ul className="mt-3 list-disc space-y-2 pl-5 text-lg leading-relaxed text-(--haelka-ink-soft)">
                  {section.listItems.map((listItem) => (
                    <li key={listItem}>{listItem}</li>
                  ))}
                </ul>
              ) : null}
            </motion.section>
          ))}
        </div>
      </motion.div>
    </main>
  );
}
