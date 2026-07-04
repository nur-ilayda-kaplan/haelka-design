type SlideshowNavButtonProps = {
  direction: "left" | "right";
  ariaLabel: string;
  onClick: () => void;
};

export default function SlideshowNavButton({
  direction,
  ariaLabel,
  onClick,
}: SlideshowNavButtonProps) {
  const wrapperClass =
    direction === "left"
      ? "pointer-events-none absolute inset-y-0 left-4 z-20 flex items-center md:left-6 lg:left-8"
      : "pointer-events-none absolute inset-y-0 right-4 z-20 flex items-center md:right-6 lg:right-8";

  return (
    <div className={wrapperClass}>
      <button
        type="button"
        onClick={onClick}
        aria-label={ariaLabel}
        className="pointer-events-auto inline-flex h-11 w-11 items-center justify-center rounded-full border border-(--color-hero-control-border) bg-(--haelka-white-beige) text-(--color-hero-control-text) shadow-[0_8px_18px_var(--color-hero-control-shadow)] transition-all duration-300 hover:scale-105 hover:bg-(--haelka-chalk-beige) focus:outline-none focus-visible:ring-2 focus-visible:ring-(--color-hero-control-ring)"
      >
        <svg
          viewBox="0 0 24 24"
          className="h-5 w-5"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          {direction === "left" ? (
            <path d="m15 18-6-6 6-6" />
          ) : (
            <path d="m9 6 6 6-6 6" />
          )}
        </svg>
      </button>
    </div>
  );
}
