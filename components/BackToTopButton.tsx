"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { useLanguage } from "@/components/LanguageProvider";

export default function BackToTopButton() {
  const [visible, setVisible] = useState(false);
  const { messages } = useLanguage();

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 300);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleClick = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <AnimatePresence>
      {visible ? (
        <motion.button
          type="button"
          aria-label={messages.backToTop.ariaLabel}
          onClick={handleClick}
          initial={{ opacity: 0, y: 14, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 14, scale: 0.96 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="fixed bottom-8 right-6 z-50 inline-flex h-12 w-12 items-center justify-center rounded-full border border-[rgba(92,76,66,0.18)] bg-[rgba(248,245,238,0.82)] text-(--haelka-ink) shadow-[0_16px_36px_rgba(92,76,66,0.2)] backdrop-blur-md transform-gpu transition-all duration-300 hover:bg-(--haelka-white-beige) md:bottom-20 md:right-20 md:h-20 md:w-20 md:hover:scale-[1.05] md:hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-(--haelka-peanut)"
        >
          <svg
            viewBox="0 0 24 24"
            className="h-6 w-6 md:h-10 md:w-10"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            aria-hidden="true"
          >
            <path d="M12 18V6" strokeLinecap="round" strokeLinejoin="round" />
            <path
              d="M6.75 11.25 12 6l5.25 5.25"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </motion.button>
      ) : null}
    </AnimatePresence>
  );
}
