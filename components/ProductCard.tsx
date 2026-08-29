"use client";

import { useState, type KeyboardEvent, type MouseEvent } from "react";
import Image from "next/image";
import { useLanguage } from "@/components/LanguageProvider";
import type { Product } from "@/types/product";

type ProductCardProps = {
  product: Product;
  onSelect: (product: Product) => void;
};

export default function ProductCard({ product, onSelect }: ProductCardProps) {
  const { language, messages } = useLanguage();
  const title = language === "en" ? product.titleEn ?? product.title : product.title;
  const description =
    language === "en"
      ? product.descriptionEn ?? product.description
      : product.description;
  const alt = language === "en" ? product.altEn ?? product.alt : product.alt;
  const images =
    product.images.length > 0 ? product.images : [product.desktopImage];
  const hasMultipleImages = images.length > 1;
  const [activeIndex, setActiveIndex] = useState(0);

  const goToPrevious = (event: MouseEvent) => {
    event.stopPropagation();
    setActiveIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  const goToNext = (event: MouseEvent) => {
    event.stopPropagation();
    setActiveIndex((prev) => (prev + 1) % images.length);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.target !== event.currentTarget) {
      return;
    }
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      onSelect(product);
    }
  };

  return (
    <div
      role="button"
      tabIndex={0}
      onClick={() => onSelect(product)}
      onKeyDown={handleKeyDown}
      className="group flex h-full w-full cursor-pointer flex-col text-left focus:outline-none"
    >
      <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-[rgba(92,76,66,0.12)] bg-[rgba(248,245,238,0.7)] shadow-[0_16px_38px_rgba(92,76,66,0.12)] transition-all duration-300 group-hover:shadow-[0_22px_46px_rgba(92,76,66,0.16)] group-focus-visible:ring-2 group-focus-visible:ring-(--haelka-peanut)">
        <div className="relative aspect-3/4 overflow-hidden">
          {images.map((src, index) => (
            <Image
              key={src}
              src={src}
              alt={alt}
              fill
              loading={index === 0 ? undefined : "lazy"}
              priority={index === 0}
              className={`object-cover object-center transition-opacity duration-500 ease-in-out group-hover:scale-105 ${
                activeIndex === index
                  ? "opacity-100"
                  : "pointer-events-none opacity-0"
              }`}
              sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 300px"
            />
          ))}

          {hasMultipleImages ? (
            <>
              <p className="sr-only" aria-live="polite">
                {messages.productCard.photoCounterTemplate
                  .replace("{current}", String(activeIndex + 1))
                  .replace("{total}", String(images.length))}
              </p>
              <CardNavButton
                direction="left"
                ariaLabel={messages.productCard.previousPhotoAriaLabel}
                onClick={goToPrevious}
              />
              <CardNavButton
                direction="right"
                ariaLabel={messages.productCard.nextPhotoAriaLabel}
                onClick={goToNext}
              />
            </>
          ) : null}
        </div>
        <div className="flex flex-1 flex-col p-5 lg:p-7">
          <h3 className="font-serif text-xl text-(--haelka-ink) group-hover:opacity-90 lg:text-2xl">
            {title}
          </h3>
          <p className="mt-2 flex-1 text-base text-(--haelka-ink-soft) line-clamp-3 whitespace-pre-line lg:mt-3 lg:line-clamp-4 lg:text-[1.05rem] lg:leading-relaxed">
            {description}
          </p>
        </div>
      </article>
    </div>
  );
}

type CardNavButtonProps = {
  direction: "left" | "right";
  ariaLabel: string;
  onClick: (event: MouseEvent) => void;
};

function CardNavButton({ direction, ariaLabel, onClick }: CardNavButtonProps) {
  const wrapperClass =
    direction === "left"
      ? "absolute inset-y-0 left-2 z-20 flex items-center"
      : "absolute inset-y-0 right-2 z-20 flex items-center";

  return (
    <div className={wrapperClass}>
      <button
        type="button"
        onClick={onClick}
        aria-label={ariaLabel}
        className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[rgba(92,76,66,0.14)] bg-[rgba(255,252,248,0.85)] text-(--haelka-ink) shadow-[0_6px_14px_rgba(92,76,66,0.18)] transition-all duration-300 hover:scale-105 hover:bg-(--haelka-white-beige) focus:outline-none focus-visible:ring-2 focus-visible:ring-(--haelka-peanut)"
      >
        <svg
          viewBox="0 0 24 24"
          className="h-3.5 w-3.5"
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
