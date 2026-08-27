"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { useLanguage } from "@/components/LanguageProvider";

const PANEL_ID = "floating-instagram-panel";

export default function FloatingInstagramButton() {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const { messages } = useLanguage();

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const onPointerDown = (event: MouseEvent | TouchEvent) => {
      const target = event.target as Node | null;

      if (!containerRef.current || !target) {
        return;
      }

      if (!containerRef.current.contains(target)) {
        setIsOpen(false);
      }
    };

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("touchstart", onPointerDown, { passive: true });
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("touchstart", onPointerDown);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen]);

  return (
    // Stacks directly above BackToTopButton (bottom-8/right-6 at h-12 w-12,
    // md:bottom-20/md:right-20 at md:h-15 md:w-15): same right offset so the
    // two form one vertical column, bottom offset = BackToTopButton's own
    // bottom + its height + a visible gap (16px mobile / 20px desktop).
    <div
      ref={containerRef}
      className="fixed bottom-24 right-6 z-50 md:bottom-40 md:right-20"
    >
      <AnimatePresence>
        {isOpen ? (
          <motion.div
            id={PANEL_ID}
            role="menu"
            aria-label={messages.header.instagram.menuAriaLabel}
            initial={{ opacity: 0, y: 14, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.96 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="absolute bottom-full right-0 mb-3 w-70 origin-bottom-right rounded-2xl border border-[rgba(92,76,66,0.12)] bg-[rgba(255,252,248,0.98)] p-2 shadow-[0_18px_45px_rgba(92,76,66,0.16)] backdrop-blur-sm"
          >
            <p className="px-3 pb-1 pt-2 text-xs font-semibold uppercase tracking-[0.08em] text-(--haelka-ink-soft)">
              {messages.header.instagram.menuTitle}
            </p>

            {messages.header.instagram.accounts.map((account) => (
              <a
                key={account.url}
                href={account.url}
                target="_blank"
                rel="noopener noreferrer"
                role="menuitem"
                onClick={() => setIsOpen(false)}
                className="block rounded-xl px-3 py-2.5 transition-colors duration-300 hover:bg-[rgba(201,178,162,0.14)] focus:outline-none focus-visible:ring-2 focus-visible:ring-(--haelka-peanut)"
              >
                <p className="text-sm font-semibold tracking-[0.01em] text-(--haelka-ink)">
                  {account.title}
                </p>
                <p className="text-xs text-(--haelka-ink-soft)">
                  {account.description}
                </p>
              </a>
            ))}
          </motion.div>
        ) : null}
      </AnimatePresence>

      <button
        type="button"
        onClick={() => setIsOpen((open) => !open)}
        aria-haspopup="menu"
        aria-expanded={isOpen}
        aria-controls={PANEL_ID}
        aria-label={messages.header.instagram.buttonAriaLabel}
        className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-[rgba(92,76,66,0.18)] bg-[rgba(248,245,238,0.82)] text-(--haelka-ink) shadow-[0_16px_36px_rgba(92,76,66,0.2)] backdrop-blur-md transition-transform duration-300 hover:scale-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-(--haelka-peanut) md:h-15 md:w-15"
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className="h-6 w-6 md:h-7 md:w-7"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.4" cy="6.6" r="0.9" fill="currentColor" stroke="none" />
        </svg>
      </button>
    </div>
  );
}
