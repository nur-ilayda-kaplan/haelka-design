import type { Messages } from "./types";
import { site } from "@/data/site";

export const en: Messages = {
  header: {
    logoAlt: `${site.brand.name} logo`,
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
      accounts: site.social.instagramAccounts.map((account) => ({
        title: account.title,
        description: account.descriptionEn,
        url: account.url,
      })),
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
      emptyStateTitle: "Coming Soon",
      emptyStateMessage:
        "This corner is quiet for now, but it will soon fill with your stories. You could be the first to leave a word.",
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
    },
    newsletter: {
      title: "Why The Glaze Letter?",
      paragraphs: [
        "The glaze that protects the clay, gives it color, and makes it shine as it transforms in fire truly carries a small secret of its own.",
        "It never stays as it looks in the jar. It meets the heat, changes, deepens — and sometimes comes out in a color entirely different from what you expected. That's why opening the kiln always feels like opening the door to a new world.",
        "Maybe that's what I love most about it: not knowing exactly how the transformation will turn out, yet trusting the process anyway.",
        "Now it's time to send word — for the Glaze.",
        `The Glaze Letter won't just bring you new ${site.brand.name} stories — once a month, it will bring small letters that remind you of yourself, too.`,
        "Maybe a single sentence. Maybe a story. Maybe just a tiny reminder that arrives exactly when you need it.",
        `If you'd like to join us — and be the first to hear about new series and ${site.brand.name} gatherings — leave your email address in the box below. Once a month, the Glaze Letter that reminds you of yourself will find its way to you, too.`,
      ],
      emailLabel: "Email address",
      emailPlaceholder: "you@example.com",
      emailSuggestionTemplate: "Did you mean {suggestion}?",
      emailSuggestionApplyLabel: "Use this",
      emailSuggestionDismissAriaLabel: "Dismiss suggestion",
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
