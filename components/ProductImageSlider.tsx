"use client";

import { useEffect } from "react";
import Image from "next/image";

type ProductImageSliderProps = {
  images: string[];
  alt: string;
  activeIndex: number;
  onActiveIndexChange: (index: number) => void;
};

export default function ProductImageSlider({
  images,
  alt,
  activeIndex,
  onActiveIndexChange,
}: ProductImageSliderProps) {
  const hasMultipleImages = images.length > 1;
  const MAX_DOTS = 10;
  const useDotIndicator = images.length <= MAX_DOTS;

  const goToPrevious = () => {
    onActiveIndexChange((activeIndex - 1 + images.length) % images.length);
  };

  const goToNext = () => {
    onActiveIndexChange((activeIndex + 1) % images.length);
  };

  useEffect(() => {
    if (!hasMultipleImages) {
      return;
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowLeft") {
        goToPrevious();
      } else if (event.key === "ArrowRight") {
        goToNext();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hasMultipleImages, activeIndex, images.length]);

  return (
    <div className="relative aspect-3/4 max-h-[90vh] w-full overflow-hidden">
      {images.map((src, index) => (
        <Image
          key={src}
          src={src}
          alt={alt}
          fill
          priority={index === 0}
          loading={index === 0 ? undefined : "lazy"}
          sizes="(max-width: 640px) 100vw, 50vw"
          className={`object-cover object-center transition-opacity duration-500 ease-in-out ${
            activeIndex === index
              ? "opacity-100"
              : "pointer-events-none opacity-0"
          }`}
        />
      ))}

      {hasMultipleImages ? (
        <>
          <p className="sr-only" aria-live="polite">
            {`${activeIndex + 1}. fotoğraf, toplam ${images.length}`}
          </p>

          <ImageNavButton
            direction="left"
            ariaLabel="Önceki fotoğraf"
            onClick={goToPrevious}
          />
          <ImageNavButton
            direction="right"
            ariaLabel="Sonraki fotoğraf"
            onClick={goToNext}
          />

          {useDotIndicator ? (
            <div className="pointer-events-none absolute inset-x-0 bottom-3 z-20 flex items-center justify-center gap-1.5">
              {images.map((src, index) => (
                <button
                  key={src}
                  type="button"
                  onClick={() => onActiveIndexChange(index)}
                  aria-label={`${index + 1}. fotoğrafa git`}
                  aria-current={activeIndex === index}
                  className={`pointer-events-auto h-1.5 rounded-full shadow-[0_0_0_1px_rgba(46,36,32,0.25)] transition-all duration-300 ${
                    activeIndex === index
                      ? "w-5 bg-(--haelka-white-beige)"
                      : "w-1.5 bg-[rgba(255,252,248,0.55)] hover:bg-[rgba(255,252,248,0.85)]"
                  }`}
                />
              ))}
            </div>
          ) : (
            <div
              className="pointer-events-none absolute bottom-3 right-3 z-20 rounded-full bg-[rgba(46,36,32,0.55)] px-2.5 py-1 text-xs font-medium tabular-nums text-(--haelka-white-beige)"
              aria-hidden="true"
            >
              {activeIndex + 1} / {images.length}
            </div>
          )}
        </>
      ) : null}
    </div>
  );
}

type ImageNavButtonProps = {
  direction: "left" | "right";
  ariaLabel: string;
  onClick: () => void;
};

function ImageNavButton({
  direction,
  ariaLabel,
  onClick,
}: ImageNavButtonProps) {
  const wrapperClass =
    direction === "left"
      ? "absolute inset-y-0 left-2 z-20 flex items-center sm:left-3"
      : "absolute inset-y-0 right-2 z-20 flex items-center sm:right-3";

  return (
    <div className={wrapperClass}>
      <button
        type="button"
        onClick={onClick}
        aria-label={ariaLabel}
        className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[rgba(92,76,66,0.14)] bg-[rgba(255,252,248,0.85)] text-(--haelka-ink) shadow-[0_8px_18px_rgba(92,76,66,0.16)] transition-all duration-300 hover:scale-105 hover:bg-(--haelka-white-beige) focus:outline-none focus-visible:ring-2 focus-visible:ring-(--haelka-peanut)"
      >
        <svg
          viewBox="0 0 24 24"
          className="h-4 w-4"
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
