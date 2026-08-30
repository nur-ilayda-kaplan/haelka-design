"use client";

import Image from "next/image";

type ProductThumbnailGalleryProps = {
  images: string[];
  alt: string;
  activeIndex: number;
  onSelect: (index: number) => void;
  ariaLabel: string;
  thumbnailAriaLabelTemplate: string;
};

// Bulk strip view of every photo in the series, synced with the main
// slider above it (click a thumbnail to jump the slider to it, and the
// currently shown photo is highlighted here). A single horizontally
// scrolling row (native touch/trackpad panning) at every breakpoint, kept
// as its own block separate from ProductImageSlider — so a 30+ photo
// series never turns the modal itself into a long page.
export default function ProductThumbnailGallery({
  images,
  alt,
  activeIndex,
  onSelect,
  ariaLabel,
  thumbnailAriaLabelTemplate,
}: ProductThumbnailGalleryProps) {
  if (images.length <= 1) {
    return null;
  }

  return (
    <div
      role="group"
      aria-label={ariaLabel}
      className="mt-3 shrink-0 overflow-x-auto pb-2"
    >
      <div className="flex gap-2 lg:gap-2.5">
        {images.map((src, index) => {
          const isActive = index === activeIndex;
          return (
            <button
              key={src}
              type="button"
              onClick={() => onSelect(index)}
              aria-label={thumbnailAriaLabelTemplate.replace(
                "{index}",
                String(index + 1),
              )}
              aria-current={isActive}
              className={`relative h-16 w-16 shrink-0 overflow-hidden rounded-lg border-2 transition-all duration-200 lg:h-20 lg:w-20 ${
                isActive
                  ? "border-(--haelka-peanut) opacity-100"
                  : "border-transparent opacity-75 shadow-[0_2px_8px_rgba(92,76,66,0.12)] hover:opacity-100"
              }`}
            >
              <Image
                src={src}
                alt={alt}
                fill
                loading="lazy"
                quality={35}
                sizes="(min-width: 1024px) 80px, 64px"
                className="object-cover object-center"
              />
            </button>
          );
        })}
      </div>
    </div>
  );
}
