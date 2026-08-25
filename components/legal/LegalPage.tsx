"use client";

import LegalDocumentView from "@/components/LegalDocumentView";
import { useLanguage } from "@/components/LanguageProvider";
import type { LegalDocument } from "@/types/legal";

type LegalPageProps = {
  tr: LegalDocument;
  en: LegalDocument;
};

export default function LegalPage({ tr, en }: LegalPageProps) {
  const { language, messages } = useLanguage();
  const document = language === "en" ? en : tr;

  return (
    <LegalDocumentView
      document={document}
      backLabel={messages.legalPage.backToHome}
    />
  );
}
