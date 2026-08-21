export type Language = "tr" | "en";

export type NavKey =
  | "hakkimda"
  | "markaHikayesi"
  | "urunler"
  | "basinda"
  | "iletisim";

export type PressCardMessage = {
  publicationLabel: string;
  publication: string;
  title: string;
  description: string;
  url: string;
  date?: string;
  cta: string;
};

export type InstagramAccountMessage = {
  title: string;
  description: string;
  url: string;
};

export type Messages = {
  header: {
    logoAlt: string;
    searchAriaLabel: string;
    navigationLabel: string;
    openMenu: string;
    closeMenu: string;
    menuSrOnly: string;
    languageLabel: string;
    nav: Record<NavKey, string>;
    instagram: {
      buttonAriaLabel: string;
      menuAriaLabel: string;
      menuTitle: string;
      accounts: InstagramAccountMessage[];
    };
  };
  languageSwitcher: {
    tr: string;
    en: string;
  };
  hero: {
    slogan: string;
    imageAlt: string;
    slideAriaLabel: string;
    title: string;
    bodyLines: string[];
    ctaLabel: string;
  };
  home: {
    hakkimda: {
      title: string;
      paragraphs: string[];
      imageAlt: string;
    };
    markaHikayesi: {
      title: string;
      paragraphs: string[];
    };
    urunler: {
      title: string;
      paragraphs: string[];
    };
    basinda: {
      title: string;
      intro: string;
      cards: PressCardMessage[];
    };
    iletisim: {
      title: string;
      address: string;
      note: string;
    };
  };
  backToTop: {
    ariaLabel: string;
  };
  productModal: {
    closeAriaLabel: string;
  };
  footer: {
    copyrightText: string;
  };
};
