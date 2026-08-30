"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import ProductImageSlider from "@/components/ProductImageSlider";
import ProductThumbnailGallery from "@/components/ProductThumbnailGallery";
import { useLanguage } from "@/components/LanguageProvider";
import { productCategories } from "@/data/products";
import { typography } from "@/styles/typography";
import type { Product } from "@/types/product";

type ProductModalProps = {
  product: Product | null;
  onClose: () => void;
};

export default function ProductModal({ product, onClose }: ProductModalProps) {
  const panelRef = useRef<HTMLDivElement | null>(null);
  const { language, messages } = useLanguage();
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [lastProductId, setLastProductId] = useState(product?.id);

  // Reset to the cover photo whenever a different series is opened. Done
  // during render (not an effect) per React's "adjusting state when a
  // prop changes" pattern, so it can't cause an extra visible render of
  // the previous series' index against the new series' images.
  if (product?.id !== lastProductId) {
    setLastProductId(product?.id);
    setActiveImageIndex(0);
  }

  useEffect(() => {
    if (!product) {
      return;
    }

    const previouslyFocused = document.activeElement as HTMLElement | null;
    panelRef.current?.focus();

    return () => {
      previouslyFocused?.focus();
    };
  }, [product]);

  useEffect(() => {
    if (!product) {
      return;
    }

    const onPointerDown = (event: MouseEvent | TouchEvent) => {
      const target = event.target as Node | null;

      if (!panelRef.current || !target) {
        return;
      }

      if (!panelRef.current.contains(target)) {
        onClose();
      }
    };

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("touchstart", onPointerDown, { passive: true });
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("touchstart", onPointerDown);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [product, onClose]);

  return (
    <AnimatePresence>
      {product ? (
        <motion.div
          className="fixed inset-0 z-70 flex items-center justify-center bg-[rgba(46,36,32,0.45)] p-4 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
        >
          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="product-modal-title"
            tabIndex={-1}
            initial={{ opacity: 0, scale: 0.95, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="relative flex w-full max-w-2xl max-h-[88vh] flex-col overflow-y-auto rounded-3xl border border-[rgba(92,76,66,0.14)] bg-(--haelka-white-beige) shadow-[0_30px_70px_rgba(46,36,32,0.28)] focus:outline-none sm:max-h-[90vh] sm:flex-row sm:overflow-hidden lg:max-w-7xl"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label={messages.productModal.closeAriaLabel}
              className="absolute right-4 top-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-[rgba(255,252,248,0.85)] text-(--haelka-ink) shadow-[0_8px_20px_rgba(92,76,66,0.16)] transition-colors duration-300 hover:text-(--haelka-ink-soft) focus:outline-none focus-visible:ring-2 focus-visible:ring-(--haelka-peanut)"
            >
              <svg
                viewBox="0 0 24 24"
                className="h-5 w-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="M6 6l12 12M18 6 6 18" />
              </svg>
            </button>

            <div className="flex w-full shrink-0 flex-col sm:w-1/2 sm:h-full sm:overflow-y-auto lg:w-[420px] xl:w-[480px]">
              <ProductImageSlider
                key={product.id}
                images={product.images}
                alt={
                  language === "en" ? product.altEn ?? product.alt : product.alt
                }
                activeIndex={activeImageIndex}
                onActiveIndexChange={setActiveImageIndex}
              />
              <ProductThumbnailGallery
                images={product.images}
                alt={
                  language === "en" ? product.altEn ?? product.alt : product.alt
                }
                activeIndex={activeImageIndex}
                onSelect={setActiveImageIndex}
                ariaLabel={messages.productModal.galleryAriaLabel}
                thumbnailAriaLabelTemplate={
                  messages.productModal.thumbnailAriaLabelTemplate
                }
              />
            </div>

            {/* Text column: category, title, description. A future price
                row / "Add to cart" CTA slots in here as another direct
                child, right after the description. */}
            <div className="flex flex-1 flex-col gap-4 p-6 sm:h-full sm:gap-5 sm:overflow-y-auto sm:p-8 lg:gap-6 lg:p-10">
              <span className={`text-(--haelka-ink-soft) ${typography.eyebrow}`}>
                {productCategories[product.category].title[language]}
              </span>
              <h2
                id="product-modal-title"
                className="font-serif text-3xl text-(--haelka-ink) lg:text-4xl"
              >
                {language === "en" ? product.titleEn ?? product.title : product.title}
              </h2>
              <p className="whitespace-pre-line text-base leading-relaxed text-(--haelka-ink-soft) lg:text-lg lg:leading-loose">
                {language === "en"
                  ? product.descriptionEn ?? product.description
                  : product.description}
              </p>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
