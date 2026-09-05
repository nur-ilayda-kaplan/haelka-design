export type Language = "tr" | "en";

export type NavKey =
  | "hakkimda"
  | "markaHikayesi"
  | "urunler"
  | "basinda"
  | "bulten"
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
    };
    newsletter: {
      title: string;
      paragraphs: string[];
      nameLabel: string;
      namePlaceholder: string;
      emailLabel: string;
      emailPlaceholder: string;
      emailSuggestionTemplate: string;
      emailSuggestionApplyLabel: string;
      emailSuggestionDismissAriaLabel: string;
      consentTextBeforeLink: string;
      consentLinkText: string;
      consentTextAfterLink: string;
      submitLabel: string;
      submitPendingLabel: string;
      successMessage: string;
      invalidEmailError: string;
      invalidNameError: string;
      consentRequiredError: string;
      rateLimitedError: string;
      genericError: string;
    };
  };
  backToTop: {
    ariaLabel: string;
  };
  productModal: {
    closeAriaLabel: string;
    galleryAriaLabel: string;
    thumbnailAriaLabelTemplate: string;
  };
  productCard: {
    photoCounterTemplate: string;
    previousPhotoAriaLabel: string;
    nextPhotoAriaLabel: string;
  };
  footer: {
    copyrightText: string;
    legalLinksLabel: string;
    legalLinks: {
      kvkk: string;
      privacy: string;
      cookies: string;
    };
  };
  legalPage: {
    backToHome: string;
  };
};
