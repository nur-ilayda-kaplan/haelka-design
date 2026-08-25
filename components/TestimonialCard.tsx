import { typography } from "@/styles/typography";
import type { Testimonial } from "@/types/testimonial";

type TestimonialCardProps = {
  testimonial: Testimonial;
  ratingAriaLabelTemplate: string;
};

export default function TestimonialCard({
  testimonial,
  ratingAriaLabelTemplate,
}: TestimonialCardProps) {
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-3xl border border-[rgba(92,76,66,0.12)] bg-[rgba(248,245,238,0.78)] p-6 shadow-[0_16px_38px_rgba(92,76,66,0.12)] backdrop-blur-sm transition-all duration-300 hover:shadow-[0_22px_46px_rgba(92,76,66,0.16)] md:p-8">
      {testimonial.productName ? (
        <span
          className={`mb-4 inline-flex w-fit items-center rounded-full border border-[rgba(92,76,66,0.14)] bg-[rgba(255,255,255,0.42)] px-3 py-1 text-(--haelka-ink-soft) ${typography.eyebrow}`}
        >
          {testimonial.productName}
        </span>
      ) : null}

      {testimonial.rating ? (
        <StarRating
          rating={testimonial.rating}
          ariaLabel={ratingAriaLabelTemplate.replace(
            "{rating}",
            String(testimonial.rating),
          )}
        />
      ) : null}

      <p className="mt-3 flex-1 text-lg leading-relaxed text-(--haelka-ink-soft)">
        &ldquo;{testimonial.text}&rdquo;
      </p>

      <p className="mt-5 text-right font-serif text-lg text-(--haelka-ink)">
        &mdash; {testimonial.name}
      </p>
    </article>
  );
}

function StarRating({
  rating,
  ariaLabel,
}: {
  rating: number;
  ariaLabel: string;
}) {
  return (
    <div
      role="img"
      aria-label={ariaLabel}
      className="flex items-center gap-1 text-(--haelka-peanut)"
    >
      {Array.from({ length: 5 }).map((_, index) => (
        <svg
          key={index}
          viewBox="0 0 24 24"
          className="h-4 w-4"
          fill={index < rating ? "currentColor" : "none"}
          stroke="currentColor"
          strokeWidth="1.5"
          aria-hidden="true"
        >
          <path
            d="m12 3.5 2.6 5.3 5.8.85-4.2 4.1 1 5.75L12 16.9l-5.2 2.6 1-5.75-4.2-4.1 5.8-.85Z"
            strokeLinejoin="round"
          />
        </svg>
      ))}
    </div>
  );
}
