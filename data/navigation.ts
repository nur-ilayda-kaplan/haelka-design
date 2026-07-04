import type { NavKey } from "@/locales/types";

export const navigationLabels = {
  tr: {
    hakkimda: "HAKKIMDA",
    markaHikayesi: "MARKA HİKAYESİ",
    urunler: "ÜRÜNLER",
    basinda: "BASINDA",
    iletisim: "İLETİŞİM",
  },
  en: {
    hakkimda: "ABOUT",
    markaHikayesi: "BRAND STORY",
    urunler: "PRODUCTS",
    basinda: "PRESS",
    iletisim: "CONTACT",
  },
} as const satisfies {
  tr: Record<NavKey, string>;
  en: Record<NavKey, string>;
};

export const navigationItems = [
  { href: "/#hakkimda", key: "hakkimda" },
  { href: "/#marka-hikayesi", key: "markaHikayesi" },
  { href: "/#urunler", key: "urunler" },
  { href: "/#basinda", key: "basinda" },
  { href: "/#iletisim", key: "iletisim" },
] as const satisfies ReadonlyArray<{ href: string; key: NavKey }>;

export const footerLinks = [
  { href: "/hakkimda", key: "hakkimda" },
  { href: "/marka-hikayesi", key: "markaHikayesi" },
  { href: "/urunler", key: "urunler" },
  { href: "/basinda", key: "basinda" },
  { href: "/iletisim", key: "iletisim" },
] as const satisfies ReadonlyArray<{ href: string; key: NavKey }>;
