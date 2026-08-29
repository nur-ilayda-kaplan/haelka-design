import { typography } from "@/styles/typography";
import type { PressCardMessage } from "@/locales/types";

export default function PressCard({ card }: { card: PressCardMessage }) {
  return (
    <article className="relative flex h-full w-full flex-col overflow-hidden rounded-3xl border border-[rgba(92,76,66,0.12)] bg-[rgba(248,245,238,0.78)] p-7 shadow-[0_16px_38px_rgba(92,76,66,0.12)] backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_26px_52px_rgba(92,76,66,0.2)] md:p-9">
      <span
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-1.5 bg-(--haelka-peanut)"
      />

      <div className="mb-5 flex items-start justify-between gap-4">
        <div>
          <p className={`text-(--haelka-ink-soft) ${typography.eyebrow}`}>
            {card.publicationLabel}
          </p>
          <p className="mt-1 text-lg font-bold uppercase tracking-[0.03em] text-(--haelka-peanut) md:text-xl">
            {card.publication}
          </p>
        </div>

        {card.date ? (
          <p className="shrink-0 pt-1 text-xs font-medium uppercase tracking-[0.08em] text-(--haelka-ink-soft)">
            {card.date}
          </p>
        ) : null}
      </div>

      <h3 className="text-2xl font-serif leading-tight text-(--haelka-ink) md:text-3xl">
        {card.title}
      </h3>

      <p className="mt-4 flex-1 text-lg leading-relaxed text-(--haelka-ink-soft)">
        {card.description}
      </p>

      <a
        href={card.url}
        target="_blank"
        rel="noopener noreferrer"
        className="group mt-7 inline-flex w-fit items-center gap-2 rounded-full bg-(--haelka-peanut) px-6 py-3 text-sm font-semibold tracking-[0.02em] text-white transition-all duration-300 hover:-translate-y-0.5 hover:opacity-90 hover:shadow-[0_14px_30px_rgba(92,76,66,0.28)] focus:outline-none focus-visible:ring-2 focus-visible:ring-(--haelka-peanut) focus-visible:ring-offset-2"
      >
        {card.cta}
        <svg
          viewBox="0 0 24 24"
          className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          aria-hidden="true"
        >
          <path d="M14 5h5v5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M10 14 19 5" strokeLinecap="round" strokeLinejoin="round" />
          <path
            d="M19 13v5a1 1 0 0 1-1 1h-12a1 1 0 0 1-1-1v-12a1 1 0 0 1 1-1h5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </a>
    </article>
  );
}
