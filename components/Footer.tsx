"use client";

import { useLanguage } from "@/components/LanguageProvider";

export default function Footer() {
  const { messages } = useLanguage();

  return (
    <footer className="bg-(--haelka-peanut) py-4 text-center text-base text-(--haelka-white-beige)">
      &copy; {new Date().getFullYear()} {messages.footer.copyrightText}
    </footer>
  );
}
