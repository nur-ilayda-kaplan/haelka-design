import type { NavKey } from "@/locales/types";

export const navigationLabels = {
  tr: {
    hakkimda: "HAKKIMDA",
    markaHikayesi: "MARKA HİKAYESİ",
    urunler: "ÜRÜNLER",
    sizdenGelenler: "SİZDEN GELENLER",
    basinda: "BASINDA",
    iletisim: "İLETİŞİM",
  },
  en: {
    hakkimda: "ABOUT",
    markaHikayesi: "BRAND STORY",
    urunler: "PRODUCTS",
    sizdenGelenler: "TESTIMONIALS",
    basinda: "PRESS",
    iletisim: "CONTACT",
  },
} as const satisfies {
  tr: Record<NavKey, string>;
  en: Record<NavKey, string>;
};
