export const social = {
  instagram: {
    profileUrl: "https://www.instagram.com/haelkadesign",
    handle: "@haelka_porcelain",
    // Single source of truth for both Instagram accounts — the floating
    // button, the header popover, and the Contact section all render this
    // same array (via locales/*.ts's header.instagram.accounts) instead of
    // each redefining the account list. First entry = primary/brand account.
    accounts: [
      {
        title: "Hael'ka Design",
        descriptionTr: "Resmi marka hesabımız",
        descriptionEn: "Official Brand Account",
        url: "https://www.instagram.com/haelkadesign",
      },
      {
        title: "byhandekaplan",
        descriptionTr: "Kurucu & Tasarımcı",
        descriptionEn: "Founder & Designer",
        url: "https://www.instagram.com/byhandekaplan/",
      },
    ],
  },
  pinterest: {
    profileUrl: "",
  },
  youtube: {
    channelUrl: "",
  },
  whatsapp: {
    chatUrl: "",
  },
} as const;
