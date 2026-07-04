import type { Language } from "@/locales/types";

type LanguageSwitcherProps = {
  language: Language;
  setLanguage: (language: Language) => void;
  labels: { tr: string; en: string };
  className?: string;
};

const LANGUAGE_ITEMS: Array<{ value: Language; labelKey: "tr" | "en" }> = [
  { value: "tr", labelKey: "tr" },
  { value: "en", labelKey: "en" },
];

export default function LanguageSwitcher({
  language,
  setLanguage,
  labels,
  className = "",
}: LanguageSwitcherProps) {
  return (
    <div className={className}>
      {LANGUAGE_ITEMS.map((item, index) => (
        <div key={item.value} className="inline-flex items-center">
          <button
            type="button"
            onClick={() => setLanguage(item.value)}
            aria-pressed={language === item.value}
            className={`px-1.5 leading-none transition-colors duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-(--haelka-peanut) ${
              language === item.value
                ? "text-(--haelka-ink)"
                : "hover:text-(--haelka-ink)"
            }`}
          >
            {labels[item.labelKey]}
          </button>
          {index < LANGUAGE_ITEMS.length - 1 ? (
            <span className="px-1.5 text-[rgba(92,76,66,0.42)]">|</span>
          ) : null}
        </div>
      ))}
    </div>
  );
}
