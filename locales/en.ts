import type { Messages } from "./types";
import { site } from "@/data/site";

export const en: Messages = {
  header: {
    logoAlt: `${site.brand.name} logo`,
    searchAriaLabel: "Search",
    navigationLabel: "Main navigation",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    menuSrOnly: "Main menu",
    languageLabel: "Language switcher",
    nav: {
      ...site.navigation.labels.en,
    },
    instagram: {
      buttonAriaLabel: "Instagram",
      menuAriaLabel: "Instagram accounts",
      menuTitle: "Instagram Accounts",
      accounts: [
        {
          title: site.social.instagramAccounts.primary.title,
          description: site.social.instagramAccounts.primary.descriptionEn,
          url: site.contact.instagramUrl,
        },
        {
          title: site.social.instagramAccounts.founder.title,
          description: site.social.instagramAccounts.founder.descriptionEn,
          url: site.social.instagramAccounts.founder.url,
        },
      ],
    },
  },
  languageSwitcher: {
    tr: "TR",
    en: "EN",
  },
  hero: {
    slogan: site.brand.slogan.en,
    imageAlt: `${site.brand.name} homepage visual`,
    slideAriaLabel: "Go to photo {index}",
    title: "Each porcelain carries a story.",
    bodyLines: [
      "It reminds you of yourself and keeps you company.",
      "It helps you meet yourself again.",
    ],
    ctaLabel: site.ui.heroCta.en,
  },
  home: {
    hakkimda: {
      title: "About",
      paragraphs: [
        `I am ${site.person.founderFirstName}.`,
        "I am the narrator of a journey from law to porcelain, following an inner voice that said: “There must be another way.”",
        "What began as curiosity and a small experiment with clay gradually turned into passion. With that passion, a new path opened in front of me.",
        `I continue my path between ${site.person.cityPair.en}, carrying what both cities have given me. I currently work in my studio in ${site.person.studioLocation.en}.`,
      ],
    },
    markaHikayesi: {
      title: "Brand Story",
      paragraphs: [
        `${site.brand.name} means “generous spirit”; it reminds us of ourselves.`,
        "In a world where everything speeds up, moments are consumed quickly, and flawless forms are glorified, it embraces imperfect perfection.",
        "Each piece is handmade and unique. The traces it carries shape its character and lead it to its owner through its own story.",
        `${site.brand.name} quietly accompanies moments from daily life.`,
        "Each piece reaches you with small personal notes and reflects you back to yourself.",
      ],
    },
    urunler: {
      title: "Products",
      paragraphs: [
        "The crane symbolizes new beginnings, trust in the process, freedom, and abundance. ♥️",
        "Like a bridge between sky and earth, it quietly accompanies whatever your heart carries.",
        "And it gently whispers: “Keep going.”",
      ],
    },
    basinda: {
      title: "Press",
      intro: `Selected interviews and publications about ${site.brand.name}'s design journey.`,
      cards: [
        {
          publicationLabel: "Publication",
          publication: "MAG Magazine",
          title: `Light Through the Cracks – ${site.brand.name} Design`,
          description: `An exclusive interview with ${site.brand.name} Design about the brand's story, design philosophy, inspirations, and creative journey.`,
          url: site.media.pressLinks.mag,
          date: "May 11, 2026",
          cta: "Read the Interview",
        },
        {
          publicationLabel: "Publication",
          publication: "Milliyet PembeNar",
          title: "She met clay and left law: A career change after 40",
          description: `A Milliyet interview about founder ${site.person.founderFullName}'s transition from law to porcelain design and the signals that reshaped her journey.`,
          url: site.media.pressLinks.milliyet,
          cta: "Read the Interview",
        },
      ],
    },
    iletisim: {
      title: "Contact",
      address: site.contact.address,
      note: "Instagram accounts are available from the icon in the top navigation.",
    },
  },
  backToTop: {
    ariaLabel: "Back to top",
  },
  footer: {
    copyrightText: site.brand.name,
  },
};
