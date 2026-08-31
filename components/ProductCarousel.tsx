"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import ProductCard from "@/components/ProductCard";
import SlideshowNavButton from "@/components/SlideshowNavButton";
import type { Product } from "@/types/product";

type ProductCarouselProps = {
  products: Product[];
  onSelect: (product: Product) => void;
};

const EDGE_THRESHOLD_PX = 4;

// Desktop-only (lg:) horizontal alternative to the wrapping grid used below
// lg — see HomePageContent, where this renders alongside (not instead of)
// that grid, each hidden at the other's breakpoint range.
export default function ProductCarousel({
  products,
  onSelect,
}: ProductCarouselProps) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const updateScrollState = useCallback(() => {
    const el = scrollerRef.current;
    if (!el) {
      return;
    }
    setCanScrollLeft(el.scrollLeft > EDGE_THRESHOLD_PX);
    setCanScrollRight(
      el.scrollLeft + el.clientWidth < el.scrollWidth - EDGE_THRESHOLD_PX,
    );
  }, []);

  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) {
      return;
    }

    updateScrollState();

    el.addEventListener("scroll", updateScrollState, { passive: true });
    window.addEventListener("resize", updateScrollState);
    return () => {
      el.removeEventListener("scroll", updateScrollState);
      window.removeEventListener("resize", updateScrollState);
    };
  }, [updateScrollState, products.length]);

  // Translates a plain vertical mouse-wheel gesture into horizontal scroll
  // (trackpad horizontal swipes already work natively via overflow-x-auto
  // and don't need this). Only intercepts the wheel event when the
  // carousel actually has room to scroll further that way, so the page's
  // own vertical scroll still works normally once an edge is reached.
  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) {
      return;
    }

    const handleWheel = (event: WheelEvent) => {
      const horizontalIntent = Math.abs(event.deltaY) > Math.abs(event.deltaX);
      if (!horizontalIntent) {
        return;
      }

      const atLeftEdge = el.scrollLeft <= 0 && event.deltaY < 0;
      const atRightEdge =
        el.scrollLeft + el.clientWidth >= el.scrollWidth - EDGE_THRESHOLD_PX &&
        event.deltaY > 0;
      if (atLeftEdge || atRightEdge) {
        return;
      }

      event.preventDefault();
      el.scrollLeft += event.deltaY;
    };

    el.addEventListener("wheel", handleWheel, { passive: false });
    return () => el.removeEventListener("wheel", handleWheel);
  }, []);

  const scrollByAmount = (direction: "left" | "right") => {
    const el = scrollerRef.current;
    if (!el) {
      return;
    }
    const amount = el.clientWidth * 0.8;
    el.scrollBy({
      left: direction === "left" ? -amount : amount,
      behavior: "smooth",
    });
  };

  return (
    <div className="hidden lg:mt-10 lg:block">
      {/* Full-bleed breakout: escapes the section's own max-w-6xl container
          to use more of the viewport, independent of the vw math above. */}
      <div className="relative lg:left-1/2 lg:right-1/2 lg:-mx-[50vw] lg:w-screen">
        <div className="relative mx-auto max-w-[1600px] px-8 xl:px-12">
          {canScrollLeft ? (
            <SlideshowNavButton
              direction="left"
              ariaLabel="Önceki ürünler"
              onClick={() => scrollByAmount("left")}
            />
          ) : null}
          {canScrollRight ? (
            <SlideshowNavButton
              direction="right"
              ariaLabel="Sonraki ürünler"
              onClick={() => scrollByAmount("right")}
            />
          ) : null}

          <div
            ref={scrollerRef}
            className="flex gap-8 overflow-x-auto scroll-smooth pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {products.map((product) => (
              <div key={product.id} className="w-72 shrink-0">
                <ProductCard product={product} onSelect={onSelect} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
