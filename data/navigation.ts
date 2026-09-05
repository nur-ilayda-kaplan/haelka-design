import type { NavKey } from "@/locales/types";

export const navigationLabels = {
  tr: {
    hakkimda: "HAKKIMDA",
    markaHikayesi: "MARKA HİKAYESİ",
    urunler: "ÜRÜNLER",
    basinda: "BASINDA",
    bulten: "BÜLTEN",
    iletisim: "İLETİŞİM",
  },
  en: {
    hakkimda: "ABOUT",
    markaHikayesi: "BRAND STORY",
    urunler: "PRODUCTS",
    basinda: "PRESS",
    bulten: "NEWSLETTER",
    iletisim: "CONTACT",
  },
} as const satisfies {
  tr: Record<NavKey, string>;
  en: Record<NavKey, string>;
};
