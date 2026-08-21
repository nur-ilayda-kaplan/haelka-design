"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useLanguage } from "@/components/LanguageProvider";
import SlideshowNavButton from "@/components/SlideshowNavButton";
import { site } from "@/data/site";

const HERO_SLIDES = site.assets.hero.slides;

export default function HeroSlideshow() {
  const [activeSlide, setActiveSlide] = useState(0);
  const { messages } = useLanguage();
  const slideSources = HERO_SLIDES;

  useEffect(() => {
    if (slideSources.length < 2) {
      return;
    }

    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % slideSources.length);
    }, 6000);

    return () => window.clearInterval(timer);
  }, [slideSources.length]);

  const goToPreviousSlide = () => {
    setActiveSlide(
      (prev) => (prev - 1 + slideSources.length) % slideSources.length,
    );
  };

  const goToNextSlide = () => {
    setActiveSlide((prev) => (prev + 1) % slideSources.length);
  };

  return (
    <section className="overflow-hidden bg-(--haelka-white-beige)">
      <div className="relative min-h-[max(26rem,calc(100vh_-_var(--header-height)))]">
        {slideSources.map((slide, index) => (
          <div
            key={slide.desktop}
            className={`absolute inset-0 transition-opacity duration-1500 ease-in-out ${
              activeSlide === index ? "opacity-100" : "opacity-0"
            }`}
          >
            <Image
              src={slide.mobile}
              alt={messages.hero.imageAlt}
              fill
              priority={index === 0}
              sizes="100vw"
              className="pointer-events-none block object-cover object-center lg:hidden"
            />
            <Image
              src={slide.desktop}
              alt={messages.hero.imageAlt}
              fill
              priority={index === 0}
              sizes="100vw"
              className="pointer-events-none hidden object-cover object-[54%_56%] lg:block"
            />
          </div>
        ))}

        <SlideshowNavButton
          direction="left"
          ariaLabel="Önceki görsel"
          onClick={goToPreviousSlide}
        />

        <SlideshowNavButton
          direction="right"
          ariaLabel="Sonraki görsel"
          onClick={goToNextSlide}
        />

        <div className="pointer-events-none absolute inset-x-0 top-0 z-30 mx-auto w-full max-w-480 px-6 pt-[clamp(0.75rem,3vh,1.25rem)] pb-[clamp(1.25rem,5vh,3rem)] sm:px-12 lg:relative lg:px-24 lg:py-[clamp(1.25rem,6vh,5rem)]">
          {" "}
          <h1 className="max-w-md text-[2.2rem] font-serif leading-[1.15] text-(--color-hero-control-text) sm:text-[2.3rem] md:text-[2.5rem] lg:text-[3.2rem]">
            {messages.hero.title}
          </h1>
          <div
            className={`mt-4 space-y-1.5 text-[1.1rem] leading-[1.4] text-(--color-hero-body-text) sm:text-[1.15rem] md:mt-[clamp(0.75rem,3vh,1.5rem)] md:text-[1.35rem] md:leading-[1.35]`}
          >
            {messages.hero.bodyLines.map((line) => (
              <p key={line}>{line}</p>
            ))}
          </div>
          <Link
            href="/#marka-hikayesi"
            className="pointer-events-auto mt-[clamp(0.75rem,3vh,1.5rem)] inline-flex w-fit items-center gap-2 rounded-full border-[1.6px] border-(--color-hero-cta-border) bg-(--color-hero-cta-bg) px-6 py-3 text-[0.85rem] font-semibold tracking-[0.09em] text-(--color-hero-cta-text) transition-all duration-300 hover:bg-(--color-hero-cta-bg-hover) hover:shadow-[0_8px_20px_var(--color-hero-cta-shadow-hover)] sm:text-[0.86rem] md:gap-2.5 md:px-7 md:py-3 md:text-[0.92rem] lg:mt-[clamp(0.75rem,3vh,2rem)]"
          >
            {messages.hero.ctaLabel}
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
