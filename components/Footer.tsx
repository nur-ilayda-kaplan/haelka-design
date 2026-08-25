"use client";

import Link from "next/link";
import { useLanguage } from "@/components/LanguageProvider";

const LEGAL_LINKS = [
  { href: "/kvkk-aydinlatma-metni", key: "kvkk" },
  { href: "/gizlilik-politikasi", key: "privacy" },
  { href: "/cerez-politikasi", key: "cookies" },
  { href: "/mesafeli-satis-sozlesmesi", key: "distanceSales" },
] as const;

export default function Footer() {
  const { messages } = useLanguage();

  return (
    <footer className="bg-(--haelka-peanut) px-4 py-5 text-center text-(--haelka-white-beige)">
      <nav
        aria-label={messages.footer.legalLinksLabel}
        className="mb-3 flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 text-sm"
      >
        {LEGAL_LINKS.map((link) => (
          <Link
            key={link.key}
            href={link.href}
            className="opacity-85 transition-opacity duration-300 hover:opacity-100 hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-(--haelka-white-beige)"
          >
            {messages.footer.legalLinks[link.key]}
          </Link>
        ))}
      </nav>
      <p className="text-base">
        &copy; {new Date().getFullYear()} {messages.footer.copyrightText}
      </p>
    </footer>
  );
}
