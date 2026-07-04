"use client";

import Link from "next/link";
import { useLanguage } from "@/components/LanguageProvider";
import type { Language, NavKey } from "@/locales/types";

const NAV_ITEMS = [
  { href: "/#hakkimda", key: "hakkimda" },
  { href: "/#marka-hikayesi", key: "markaHikayesi" },
  { href: "/#urunler", key: "urunler" },
  { href: "/#basinda", key: "basinda" },
  { href: "/#iletisim", key: "iletisim" },
] as const satisfies ReadonlyArray<{ href: string; key: NavKey }>;

const LANGUAGE_ITEMS = [
  { value: "tr", labelKey: "tr" },
  { value: "en", labelKey: "en" },
] as const satisfies ReadonlyArray<{
  value: Language;
  labelKey: "tr" | "en";
}>;

export default function SiteHeader() {
  const { language, setLanguage, messages } = useLanguage();

  return (
    <header className="sticky top-0 z-50 border-b border-black/5 bg-(--color-site-header-bg) backdrop-blur">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-3">
        <Link
          href="/"
          className="text-2xl font-serif text-neutral-900 hover:opacity-80"
        >
          {messages.footer.copyrightText}
        </Link>

        <nav
          aria-label={messages.header.navigationLabel}
          className="hidden sm:flex items-center gap-4 text-base text-neutral-700"
        >
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="hover:text-neutral-900"
            >
              {messages.header.nav[item.key]}
            </Link>
          ))}
        </nav>

        <div
          aria-label={messages.header.languageLabel}
          className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.08em] text-neutral-700"
        >
          {LANGUAGE_ITEMS.map((item, index) => (
            <div key={item.value} className="inline-flex items-center gap-2">
              <button
                type="button"
                onClick={() => setLanguage(item.value)}
                aria-pressed={language === item.value}
                className={`rounded-full px-2 py-1 transition-colors duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-(--haelka-peanut) ${
                  language === item.value
                    ? "bg-[rgba(201,178,162,0.28)] text-neutral-900"
                    : "hover:text-neutral-900"
                }`}
              >
                {messages.languageSwitcher[item.labelKey]}
              </button>
              {index < LANGUAGE_ITEMS.length - 1 ? <span>|</span> : null}
            </div>
          ))}
        </div>
      </div>
    </header>
  );
}
