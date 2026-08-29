"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { en } from "@/locales/en";
import { tr } from "@/locales/tr";
import type { Language, Messages } from "@/locales/types";
import { site } from "@/data/site";

type LanguageContextValue = {
  language: Language;
  setLanguage: (language: Language) => void;
  messages: Messages;
};

const STORAGE_KEY = `${site.brand.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-language`;

const MESSAGES: Record<Language, Messages> = {
  tr,
  en,
};

const LanguageContext = createContext<LanguageContextValue | undefined>(
  undefined,
);

function isLanguage(value: string | null): value is Language {
  return value === "tr" || value === "en";
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  // Always start at "tr" so the client's first render matches the
  // server-rendered HTML (which has no access to localStorage). Reading a
  // stored "en" preference here instead would mismatch the SSR output and
  // break React hydration — Framer Motion's scroll-triggered sections
  // (e.g. Basında) then get stuck at their "hidden" (opacity: 0) initial
  // state instead of ever animating into view. The stored preference is
  // applied a tick later, in the effect below, after hydration completes.
  const [language, setLanguageState] = useState<Language>("tr");

  useEffect(() => {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (isLanguage(stored)) {
      // Intentional one-time sync from localStorage after the SSR-matching
      // mount, not a state derivation — see the comment on `language` above.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setLanguageState(stored);
    }
  }, []);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, language);
    document.documentElement.lang = language;
  }, [language]);

  const value = useMemo(
    () => ({ language, setLanguage: setLanguageState, messages: MESSAGES[language] }),
    [language],
  );

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);

  if (!context) {
    throw new Error("useLanguage must be used within LanguageProvider");
  }

  return context;
}
