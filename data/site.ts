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
    tr: "Hael’ka porselen ve seramik marka tanıtım sitesi",
    en: "Hael'ka porcelain and ceramics brand presentation website",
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
      slides: ["/images/hero/8.jpeg"],
    },
    homeCategories: [
      { title: "Katagori 1", imageSrc: "/images/hero/9.jpeg" },
      { title: "Katagori 2", imageSrc: "/images/hero/10.jpeg" },
    ],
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
    product: {
      notFoundTitleTr: "Ürün bulunamadı",
      backToProductsTr: "Ürünlere dön",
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
      description: "Hael’ka porselen ve seramik marka tanıtım sitesi",
    },
    hakkimda: {
      title: "Hael’ka - Hakkımda",
      description: "Hande ve Hael’ka hakkında öz bilgi",
    },
    basinda: {
      title: "Hael’ka - Basında",
      description: "Hael’ka basında çıkmalı ve yayınlar",
    },
    iletisim: {
      title: "Hael’ka - İletişim",
      description: "Hael’ka ile bize ulaşın",
    },
    markaHikayesi: {
      title: "Hael’ka - Marka Hikâyesi",
      description: "Hael’ka marka hikâyesi ve felsefesi",
    },
    urunler: {
      title: "Hael’ka - Ürünler",
      description: "El yapımı seramik ve porselen ürünler",
    },
  },
} as const satisfies SiteConfig;
