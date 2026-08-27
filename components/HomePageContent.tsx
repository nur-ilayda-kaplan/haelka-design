"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import BackToTopButton from "@/components/BackToTopButton";
import FloatingInstagramButton from "@/components/FloatingInstagramButton";
import HeroSlideshow from "@/components/HeroSlideshow";
import LandingTextSection from "@/components/LandingTextSection";
import NewsletterForm from "@/components/NewsletterForm";
import PressCard from "@/components/PressCard";
import ProductCard from "@/components/ProductCard";
import ProductModal from "@/components/ProductModal";
import TestimonialCard from "@/components/TestimonialCard";
import { useLanguage } from "@/components/LanguageProvider";
import { site } from "@/data/site";
import { testimonials } from "@/data/testimonials";
import { typography } from "@/styles/typography";
import { useReveal } from "@/lib/scrollReveal";
import type { Product } from "@/types/product";

const SECTION_HEADING_CLASS = typography.sectionHeading;

const SECTION_BODY_CLASS = typography.sectionBody;

// Desktop-only (lg:) centered variants for every section except Hakkımda
// (left-aligned image+text layout, left untouched) and Bülten (not part of
// this centering request). `lg:[&>p]:text-center` targets only the direct
// <p> paragraph children of the body block — never the card/button grids
// also rendered inside it — so centering the copy can't bleed into and
// break a grid's own internal (left-aligned) layout.
const SECTION_HEADING_CENTERED_CLASS = `${SECTION_HEADING_CLASS} lg:text-center`;
const SECTION_BODY_CENTERED_CLASS = `${SECTION_BODY_CLASS} lg:[&>p]:text-center`;
const CONTACT_BODY_CENTERED_CLASS = `${typography.contactBody} lg:[&>p]:text-center`;

// "Hakkımda" paragraphs are matched to the hero body text's size/line-height
// scale (see styles/typography.ts) instead of the other sections' body
// style; max-w-2xl keeps its longer paragraphs from stretching too wide.
const HAKKIMDA_BODY_CLASS = `max-w-2xl text-(--haelka-ink-soft) ${typography.heroBody}`;

const LANDING_SECTION_CLASS =
  "py-20 lg:min-h-screen lg:py-24 lg:flex lg:items-center";

const CONTACT_SECTION_CLASS =
  "py-20 lg:min-h-[50vh] lg:py-20 lg:flex lg:items-center";

type HomePageContentProps = {
  products: Product[];
};

export default function HomePageContent({ products }: HomePageContentProps) {
  const { messages } = useLanguage();
  const { container, item } = useReveal();
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(
    null,
  );

  return (
    <main>
      <div id="top" />

      <section id="home" className="bg-(--haelka-white-beige) pb-0 pt-0">
        <div className="mx-auto w-full max-w-640 px-0 sm:px-0 lg:px-0">
          <HeroSlideshow />
        </div>
      </section>

      <LandingTextSection
        id="hakkimda"
        backgroundClassName="bg-(--haelka-white-beige)"
        sectionClassName={LANDING_SECTION_CLASS}
        headingClassName={SECTION_HEADING_CLASS}
        bodyClassName={HAKKIMDA_BODY_CLASS}
        title={messages.home.hakkimda.title}
        paragraphs={messages.home.hakkimda.paragraphs}
        containerClassName="max-w-5xl"
        mediaPosition="left"
        media={
          <div className="relative mx-auto aspect-[941/1491] w-full max-w-sm overflow-hidden rounded-2xl border border-[rgba(92,76,66,0.12)] shadow-[0_16px_38px_rgba(92,76,66,0.12)] lg:max-w-none">
            <Image
              src={site.assets.about.image}
              alt={messages.home.hakkimda.imageAlt}
              fill
              loading="lazy"
              sizes="(max-width: 1024px) 384px, 50vw"
              className="object-cover object-[50%_20%]"
            />
          </div>
        }
      />

      <LandingTextSection
        id="marka-hikayesi"
        backgroundClassName="bg-(--haelka-chalk-beige)"
        sectionClassName={LANDING_SECTION_CLASS}
        headingClassName={SECTION_HEADING_CENTERED_CLASS}
        bodyClassName={SECTION_BODY_CENTERED_CLASS}
        title={messages.home.markaHikayesi.title}
        paragraphs={messages.home.markaHikayesi.paragraphs}
      />

      <LandingTextSection
        id="urunler"
        backgroundClassName="bg-(--haelka-peach-cream)"
        sectionClassName={LANDING_SECTION_CLASS}
        headingClassName={SECTION_HEADING_CENTERED_CLASS}
        bodyClassName={SECTION_BODY_CENTERED_CLASS}
        title={messages.home.urunler.title}
        paragraphs={messages.home.urunler.paragraphs}
        containerClassName="max-w-4xl lg:max-w-6xl"
      >
        <motion.div
          className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 md:gap-8 lg:grid-cols-4 lg:auto-rows-fr lg:gap-8"
          variants={container}
        >
          {products.map((product) => (
            <motion.div key={product.id} variants={item}>
              <ProductCard product={product} onSelect={setSelectedProduct} />
            </motion.div>
          ))}
        </motion.div>
      </LandingTextSection>

      <LandingTextSection
        id="sizden-gelenler"
        backgroundClassName="bg-(--haelka-white-beige)"
        sectionClassName={LANDING_SECTION_CLASS}
        headingClassName={SECTION_HEADING_CENTERED_CLASS}
        bodyClassName={SECTION_BODY_CENTERED_CLASS}
        title={messages.home.sizdenGelenler.title}
        paragraphs={messages.home.sizdenGelenler.paragraphs}
        containerClassName="max-w-4xl lg:max-w-6xl"
      >
        {testimonials.length > 0 ? (
          <motion.div
            className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 md:gap-8 lg:grid-cols-3 lg:auto-rows-fr lg:gap-8"
            variants={container}
          >
            {testimonials.map((testimonial) => (
              <motion.div key={testimonial.id} variants={item}>
                <TestimonialCard
                  testimonial={testimonial}
                  ratingAriaLabelTemplate={
                    messages.home.sizdenGelenler.ratingAriaLabelTemplate
                  }
                />
              </motion.div>
            ))}
          </motion.div>
        ) : (
          <motion.div
            variants={item}
            className="mx-auto mt-10 flex max-w-md flex-col items-center gap-2 rounded-3xl border border-dashed border-[rgba(92,76,66,0.22)] bg-[rgba(248,245,238,0.5)] px-6 py-12 text-center"
          >
            <p className="font-serif text-xl text-(--haelka-ink)">
              {messages.home.sizdenGelenler.emptyStateTitle}
            </p>
            <p className="text-(--haelka-ink-soft)">
              {messages.home.sizdenGelenler.emptyStateMessage}
            </p>
          </motion.div>
        )}
      </LandingTextSection>

      <LandingTextSection
        id="basinda"
        backgroundClassName="bg-(--haelka-neutral)"
        sectionClassName={LANDING_SECTION_CLASS}
        headingClassName={SECTION_HEADING_CENTERED_CLASS}
        bodyClassName={SECTION_BODY_CENTERED_CLASS}
        title={messages.home.basinda.title}
        paragraphs={[messages.home.basinda.intro]}
      >
        <motion.div
          className="grid grid-cols-1 gap-5 md:grid-cols-2 md:gap-6"
          variants={container}
        >
          {messages.home.basinda.cards.map((card) => (
            <motion.div key={`${card.publication}-${card.title}`} variants={item}>
              <PressCard card={card} />
            </motion.div>
          ))}
        </motion.div>
      </LandingTextSection>

      <LandingTextSection
        id="bulten"
        backgroundClassName="bg-(--haelka-chalk-beige)"
        sectionClassName="py-16 lg:py-20"
        headingClassName={SECTION_HEADING_CLASS}
        bodyClassName={SECTION_BODY_CLASS}
        title={messages.home.newsletter.title}
        paragraphs={messages.home.newsletter.paragraphs}
        containerClassName="max-w-2xl"
      >
        <NewsletterForm />
      </LandingTextSection>

      <LandingTextSection
        id="iletisim"
        backgroundClassName="bg-(--haelka-cream)"
        sectionClassName={CONTACT_SECTION_CLASS}
        headingClassName={SECTION_HEADING_CENTERED_CLASS}
        bodyClassName={CONTACT_BODY_CENTERED_CLASS}
        title={messages.home.iletisim.title}
        paragraphs={[messages.home.iletisim.address]}
      >
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {messages.header.instagram.accounts.map((account) => (
            <a
              key={account.url}
              href={account.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 rounded-full border border-[rgba(92,76,66,0.16)] bg-[rgba(255,255,255,0.5)] px-4 py-2.5 transition-all duration-300 hover:bg-(--haelka-white-beige) hover:shadow-[0_12px_28px_rgba(92,76,66,0.12)] focus:outline-none focus-visible:ring-2 focus-visible:ring-(--haelka-peanut) focus-visible:ring-offset-2"
            >
              <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-(--haelka-peanut) text-white">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  className="h-5 w-5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle
                    cx="17.4"
                    cy="6.6"
                    r="0.9"
                    fill="currentColor"
                    stroke="none"
                  />
                </svg>
              </span>
              <span className="min-w-0">
                <span className="block truncate text-sm font-semibold text-(--haelka-ink)">
                  {account.title}
                </span>
                <span className="block truncate text-xs text-(--haelka-ink-soft)">
                  {account.description}
                </span>
              </span>
            </a>
          ))}
        </div>
      </LandingTextSection>

      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />

      <BackToTopButton />
      <FloatingInstagramButton />
    </main>
  );
}
