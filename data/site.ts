import type { SiteConfig } from "@/types/site";
import { contact } from "@/data/contact";
import { navigationLabels } from "@/data/navigation";
import { social } from "@/data/social";

export const site = {
  brand: {
    name: "Hael'ka",
    metaName: "Hael’ka",
    slogan: {
      tr: "Seni sana anlatır",
      en: "It tells you about yourself",
    },
  },
  person: {
    founderFirstName: "Hande",
    founderFullName: "Hande Kaplan",
    cityPair: {
      tr: "İstanbul ve Antalya",
      en: "Istanbul and Antalya",
    },
    studioLocation: {
      tr: "Antalya Konyaaltı",
      en: "Konyaalti, Antalya",
    },
  },
  description: {
    tr: "Hael’ka el yapımı limoges porselen ve stoneware marka tanıtım sitesi",
    en: "Hael'ka handmade limoges porcelain and stoneware pieces brand presentation website",
    heroTaglineEn: "Handmade Porcelain and Ceramics",
    heroBodyTr:
      "Kusurlu mükemmelliği ilke edinen, elde üretilen porselen ve seramik parçaları.",
  },
  contact,
  assets: {
    logo: {
      primary: "/images/logo/logo3.png",
      secondary: "/images/logo/logo2.png",
    },
    hero: {
      main: "/images/hero/hero.jpeg",
      slides: [
        {
          desktop: "/images/hero/9.png",
          mobile: "/images/hero/Responsive_2.png",
        },
        {
          desktop: "/images/hero/4.png",
          mobile: "/images/hero/Responsive_1.png",
        },
      ],
    },
    about: {
      image: "/images/hero/hakkımda.jpeg",
    },
  },
  media: {
    pressLinks: {
      mag: "https://magdergi.com/roportajlar/catlaklardan-sizan-isik-haelka-design/",
      milliyet:
        "https://www.milliyet.com.tr/pembenar/camurla-tanisti-avukatligi-birakti-40tan-sonra-kariyer-degistirdi-hayat-bazi-isaretler-gonderiyor-7527597",
    },
  },
  social: {
    instagramAccounts: social.instagram.accounts,
  },
  navigation: {
    labels: {
      ...navigationLabels,
    },
  },
  ui: {
    heroCta: {
      tr: "HAELKA HİKAYESİ",
      en: "HAELKA STORY",
    },
    cta: {
      contact: {
        tr: "İletişime Geç",
        en: "Get in Touch",
      },
      products: {
        tr: "Ürünleri Gör",
        en: "View Products",
      },
    },
  },
  seo: {
    global: {
      siteUrl: "https://example.com",
      canonical: "https://example.com",
      keywords: ["porcelain", "ceramics", "design", "handmade"],
      favicon: "/favicon.ico",
      openGraphImage: "/images/hero/hero.jpeg",
      twitterCard: "summary_large_image",
      twitterSite: "@example",
    },
    home: {
      title: "Hael’ka - Anasayfa",
      description: {
        tr: "Hael’ka el yapımı limoges porselen ve stoneware marka tanıtım sitesi",
        en: "Hael'ka handmade limoges porcelain and stoneware brand presentation website",
      },
    },
    legal: {
      kvkk: {
        title: "Hael’ka - KVKK Aydınlatma Metni",
        description:
          "Hael’ka tarafından kişisel verilerin işlenmesine ilişkin KVKK aydınlatma metni.",
      },
      privacy: {
        title: "Hael’ka - Gizlilik Politikası",
        description:
          "Hael’ka web sitesinin kişisel veri işleme yaklaşımını anlatan gizlilik politikası.",
      },
      cookies: {
        title: "Hael’ka - Çerez Politikası",
        description:
          "Hael’ka web sitesinde kullanılan çerezler ve benzer teknolojiler hakkında bilgi.",
      },
    },
  },
} as const satisfies SiteConfig;
