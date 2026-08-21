import { typography } from "@/styles/typography";
import type { PressCardMessage } from "@/locales/types";

export default function PressCard({ card }: { card: PressCardMessage }) {
  return (
    <article className="w-full overflow-hidden rounded-3xl border border-[rgba(92,76,66,0.12)] bg-[rgba(248,245,238,0.78)] p-6 shadow-[0_16px_38px_rgba(92,76,66,0.12)] backdrop-blur-sm transition-all duration-300 hover:shadow-[0_22px_46px_rgba(92,76,66,0.16)] md:p-8">
      <div className="mb-4 flex items-start justify-between gap-4">
        <div
          className={`inline-flex items-center gap-2 rounded-full border border-[rgba(92,76,66,0.14)] bg-[rgba(255,255,255,0.42)] px-3 py-1 text-(--haelka-ink-soft) ${typography.eyebrow}`}
        >
          <svg
            viewBox="0 0 24 24"
            className="h-4 w-4"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            aria-hidden="true"
          >
            <rect x="3.5" y="4.5" width="17" height="15" rx="2.5" />
            <path d="M7.5 9h9M7.5 12h9M7.5 15h6" strokeLinecap="round" />
          </svg>
          <span>
            {card.publicationLabel}: {card.publication}
          </span>
        </div>

        {card.date ? (
          <p className="text-sm font-medium text-(--haelka-ink-soft)">
            {card.date}
          </p>
        ) : null}
      </div>

      <h3 className="text-2xl font-serif leading-tight text-(--haelka-ink) md:text-3xl">
        {card.title}
      </h3>

      <p className="mt-4 text-lg leading-relaxed text-(--haelka-ink-soft)">
        {card.description}
      </p>

      <a
        href={card.url}
        target="_blank"
        rel="noopener noreferrer"
        className="group mt-6 inline-flex items-center gap-2 rounded-xl border border-[rgba(92,76,66,0.16)] bg-[rgba(255,255,255,0.5)] px-5 py-2.5 text-base font-semibold text-(--haelka-ink) transition-all duration-300 hover:bg-(--haelka-white-beige) hover:text-(--haelka-ink-soft) hover:shadow-[0_12px_28px_rgba(92,76,66,0.12)] md:hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-(--haelka-peanut) focus-visible:ring-offset-2"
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
