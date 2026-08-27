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
        "I'm Hande",
        "I'm the narrator of a story that stretches from law to porcelain, following a voice that kept saying, \"There must be another way.\"",
        "My encounter with porcelain clay slowly grew into a powerful passion. With every piece I created, I discovered not just a new material, but an entirely different way of expressing myself.",
        "I continue to create between Istanbul and Antalya, drawing on what each city gives me. Istanbul's energy, culture, and inspiring diversity, and Antalya's nature, light, and calm, each find their place in different layers of my work.",
        "Today, in my studio in Konyaaltı, Antalya, I make every piece by hand, one at a time. My inspiration comes from many places — sometimes a symbol, sometimes a sentence, sometimes nature, or a small encounter within everyday life.",
        "For me, porcelain is more than an object to use; it's a quiet storyteller that accompanies our lives, holds onto memories, and sometimes reminds us of something we'd forgotten.",
      ],
      imageAlt: `${site.person.founderFirstName} in her studio`,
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
      paragraphs: ["Our handmade limoges porcelain and stoneware pieces."],
    },
    sizdenGelenler: {
      title: "Testimonials",
      paragraphs: [
        "Words shared with us by the customers who've welcomed our pieces into their lives.",
      ],
      ratingAriaLabelTemplate: "{rating} out of 5 stars",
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
    newsletter: {
      title: "Join Our Newsletter",
      paragraphs: [
        "Leave your email to hear about new series and studio news; a note from us, about once a month.",
      ],
      emailLabel: "Email address",
      emailPlaceholder: "you@example.com",
      consentTextBeforeLink: "I have read the ",
      consentLinkText: "KVKK Disclosure Notice",
      consentTextAfterLink:
        " and agree that my email address may be processed for the purpose of sending the newsletter.",
      submitLabel: "Subscribe",
      submitPendingLabel: "Submitting…",
      successMessage: "Thank you, you're now on our list.",
      invalidEmailError: "Please enter a valid email address.",
      consentRequiredError: "You must check the consent box to continue.",
      rateLimitedError: "Too many attempts, please try again in a minute.",
      genericError: "Something went wrong, please try again later.",
    },
  },
  backToTop: {
    ariaLabel: "Back to top",
  },
  productModal: {
    closeAriaLabel: "Close",
  },
  footer: {
    copyrightText: site.brand.name,
    legalLinksLabel: "Legal links",
    legalLinks: {
      kvkk: "KVKK Disclosure Notice",
      privacy: "Privacy Policy",
      cookies: "Cookie Policy",
      distanceSales: "Distance Sales Agreement",
    },
  },
  legalPage: {
    backToHome: "Back to homepage",
  },
};
