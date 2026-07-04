import type { NavKey } from "@/locales/types";

export type SiteConfig = {
  brand: {
    name: string;
    metaName: string;
    slogan: { tr: string; en: string };
  };
  person: {
    founderFirstName: string;
    founderFullName: string;
    cityPair: { tr: string; en: string };
    studioLocation: { tr: string; en: string };
  };
  description: {
    tr: string;
    en: string;
    heroTaglineEn: string;
    heroBodyTr: string;
  };
  contact: {
    email: string;
    phone: string;
    address: string;
    instagramHandle: string;
    instagramUrl: string;
    whatsappUrl: string;
    facebookUrl: string;
  };
  assets: {
    logo: { primary: string; secondary: string };
    hero: { main: string; slides: string[] };
    homeCategories: Array<{ title: string; imageSrc: string }>;
  };
  media: {
    pressLinks: { mag: string; milliyet: string };
  };
  social: {
    instagramAccounts: {
      primary: {
        title: string;
        descriptionTr: string;
        descriptionEn: string;
        url: string;
      };
      founder: {
        title: string;
        descriptionTr: string;
        descriptionEn: string;
        url: string;
      };
    };
  };
  navigation: {
    labels: {
      tr: Record<NavKey, string>;
      en: Record<NavKey, string>;
    };
  };
  ui: {
    heroCta: { tr: string; en: string };
    product: { notFoundTitleTr: string; backToProductsTr: string };
    cta: {
      contact: { tr: string; en: string };
      products: { tr: string; en: string };
    };
  };
  seo: {
    global: {
      siteUrl: string;
      canonical: string;
      keywords: string[];
      favicon: string;
      openGraphImage: string;
      twitterCard: "summary" | "summary_large_image";
      twitterSite: string;
    };
    home: { title: string; description: string };
    hakkimda: { title: string; description: string };
    basinda: { title: string; description: string };
    iletisim: { title: string; description: string };
    markaHikayesi: { title: string; description: string };
    urunler: { title: string; description: string };
  };
};
