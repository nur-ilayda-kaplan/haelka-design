"use client";

import BackToTopButton from "@/components/BackToTopButton";
import HomeProductCategoryCard from "@/components/HomeProductCategoryCard";
import HeroSlideshow from "@/components/HeroSlideshow";
import LandingTextSection from "@/components/LandingTextSection";
import PressCard from "@/components/PressCard";
import { useLanguage } from "@/components/LanguageProvider";
import { site } from "@/data/site";
import { typography } from "@/styles/typography";

const SECTION_HEADING_CLASS = typography.sectionHeading;

const SECTION_BODY_CLASS = typography.sectionBody;

const LANDING_SECTION_CLASS =
  "py-20 lg:min-h-screen lg:py-24 lg:flex lg:items-center";

const CONTACT_SECTION_CLASS =
  "py-20 lg:min-h-[50vh] lg:py-20 lg:flex lg:items-center";

const HOME_PRODUCT_CATEGORIES = site.assets.homeCategories;

export default function HomePageContent() {
  const { messages } = useLanguage();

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
      >
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8">
          {HOME_PRODUCT_CATEGORIES.map((category) => (
            <HomeProductCategoryCard
              key={category.title}
              title={category.title}
              imageSrc={category.imageSrc}
            />
          ))}
        </div>
      </LandingTextSection>

      <section
        id="basinda"
        className={`bg-(--haelka-neutral) ${LANDING_SECTION_CLASS}`}
      >
        <div className="mx-auto w-full max-w-4xl px-4">
          <h2 className={SECTION_HEADING_CLASS}>
            {messages.home.basinda.title}
          </h2>
          <div className={SECTION_BODY_CLASS}>
            <p>{messages.home.basinda.intro}</p>
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 md:gap-6">
              {messages.home.basinda.cards.map((card) => (
                <PressCard
                  key={`${card.publication}-${card.title}`}
                  card={card}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      <section
        id="iletisim"
        className={`bg-(--haelka-cream) ${CONTACT_SECTION_CLASS}`}
      >
        <div className="mx-auto w-full max-w-4xl px-4">
          <h2 className={SECTION_HEADING_CLASS}>
            {messages.home.iletisim.title}
          </h2>
          <div className={typography.contactBody}>
            <p className="leading-relaxed">{messages.home.iletisim.address}</p>
            <p>{messages.home.iletisim.note}</p>
          </div>
        </div>
      </section>

      <BackToTopButton />
    </main>
  );
}
