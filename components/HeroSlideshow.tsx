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
          <h1 className="max-w-md text-[2.56rem] font-serif leading-[1.14] text-(--color-hero-control-text) sm:text-[3.05rem] md:text-[4.05rem]">
            {messages.hero.title}
          </h1>
          <div className="mt-4 space-y-2 text-[1.3rem] leading-[1.42] text-(--color-hero-body-text) sm:text-[1.55rem] md:mt-[clamp(1rem,4vh,2.25rem)] md:text-[2.05rem] md:leading-[1.52]">
            {messages.hero.bodyLines.map((line) => (
              <p key={line}>{line}</p>
            ))}
          </div>
          <Link
            href="/#marka-hikayesi"
            className="pointer-events-auto mt-[clamp(0.75rem,3.5vh,2rem)] inline-flex w-fit items-center gap-2 rounded-full border-[1.6px] border-(--color-hero-cta-border) bg-(--color-hero-cta-bg) px-5 py-2.5 text-[0.86rem] font-semibold tracking-[0.09em] text-(--color-hero-cta-text) transition-all duration-300 hover:bg-(--color-hero-cta-bg-hover) hover:shadow-[0_8px_20px_var(--color-hero-cta-shadow-hover)] sm:text-[0.94rem] md:gap-3 md:px-8 md:py-3.5 md:text-[1.02rem] lg:mt-[clamp(1rem,4vh,3rem)]"
          >
            {messages.hero.ctaLabel}
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
