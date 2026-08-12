"use client";

import { useState } from "react";
import BackToTopButton from "@/components/BackToTopButton";
import HeroSlideshow from "@/components/HeroSlideshow";
import LandingTextSection from "@/components/LandingTextSection";
import PressCard from "@/components/PressCard";
import ProductCard from "@/components/ProductCard";
import ProductModal from "@/components/ProductModal";
import { useLanguage } from "@/components/LanguageProvider";
import { typography } from "@/styles/typography";
import type { Product } from "@/types/product";

const SECTION_HEADING_CLASS = typography.sectionHeading;

const SECTION_BODY_CLASS = typography.sectionBody;

const LANDING_SECTION_CLASS =
  "py-20 lg:min-h-screen lg:py-24 lg:flex lg:items-center";

const CONTACT_SECTION_CLASS =
  "py-20 lg:min-h-[50vh] lg:py-20 lg:flex lg:items-center";

type HomePageContentProps = {
  products: Product[];
};

export default function HomePageContent({ products }: HomePageContentProps) {
  const { messages } = useLanguage();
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
        bodyClassName={SECTION_BODY_CLASS}
        title={messages.home.hakkimda.title}
        paragraphs={messages.home.hakkimda.paragraphs}
      />

      <LandingTextSection
        id="marka-hikayesi"
        backgroundClassName="bg-(--haelka-chalk-beige)"
        sectionClassName={LANDING_SECTION_CLASS}
        headingClassName={SECTION_HEADING_CLASS}
        bodyClassName={SECTION_BODY_CLASS}
        title={messages.home.markaHikayesi.title}
        paragraphs={messages.home.markaHikayesi.paragraphs}
      />

      <LandingTextSection
        id="urunler"
        backgroundClassName="bg-(--haelka-peach-cream)"
        sectionClassName={LANDING_SECTION_CLASS}
        headingClassName={SECTION_HEADING_CLASS}
        bodyClassName={SECTION_BODY_CLASS}
        title={messages.home.urunler.title}
        paragraphs={messages.home.urunler.paragraphs}
        containerClassName="max-w-4xl lg:max-w-6xl"
      >
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 md:gap-8 lg:grid-cols-4 lg:auto-rows-fr lg:gap-8">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onSelect={setSelectedProduct}
            />
          ))}
        </div>
      </LandingTextSection>

      <LandingTextSection
        id="basinda"
        backgroundClassName="bg-(--haelka-neutral)"
        sectionClassName={LANDING_SECTION_CLASS}
        headingClassName={SECTION_HEADING_CLASS}
        bodyClassName={SECTION_BODY_CLASS}
        title={messages.home.basinda.title}
        paragraphs={[messages.home.basinda.intro]}
      >
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 md:gap-6">
          {messages.home.basinda.cards.map((card) => (
            <PressCard
              key={`${card.publication}-${card.title}`}
              card={card}
            />
          ))}
        </div>
      </LandingTextSection>

      <LandingTextSection
        id="iletisim"
        backgroundClassName="bg-(--haelka-cream)"
        sectionClassName={CONTACT_SECTION_CLASS}
        headingClassName={SECTION_HEADING_CLASS}
        bodyClassName={typography.contactBody}
        title={messages.home.iletisim.title}
        paragraphs={[messages.home.iletisim.address, messages.home.iletisim.note]}
      />

      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />

      <BackToTopButton />
    </main>
  );
}
