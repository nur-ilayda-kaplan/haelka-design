import type { Product } from "@/types/product";

export const productCategories = {
  featured: {
    key: "featured",
    title: { tr: "Öne Çıkan", en: "Featured" },
  },
  collection: {
    key: "collection",
    title: { tr: "Koleksiyon", en: "Collection" },
  },
} as const;

export const productCategoryOrder = ["featured", "collection"] as const;

export const products: Product[] = [
  {
    id: "turna-kusu",
    slug: "turna-kusu",
    title: "Turna Kuşu",
    category: "featured",
    description:
      "Turna kuşu, yeni başlangıçların, sürece güvenmenin, özgürlüğün ve bereketin simgesidir. ♥️\n" +
      "Gökyüzüyle yeryüzü arasında bir köprü gibi, kalbinden geçen her ne ise sessizce eşlik eder.\n" +
      "Ve usulca fısıldar: “Devam et”",
    desktopImage: "/images/products/turna-kusu.jpg",
    mobileImage: "/images/products/turna-kusu.jpg",
    alt: "Turna Kuşu ürünü",
    featured: true,
  },
  {
    id: "kil-hikayesi",
    slug: "kil-hikayesi",
    title: "Kil Hikâyesi",
    category: "collection",
    description:
      "Elde şekillenen formlar; küçük izler, doğal dokular ve sakin bir ritim. Her parça kendine özgü bir karakter taşır.",
    desktopImage: "/images/products/kil-hikayesi.jpg",
    mobileImage: "/images/products/kil-hikayesi.jpg",
    alt: "Kil Hikâyesi ürünü",
    featured: false,
  },
  {
    id: "sakin-tabak",
    slug: "sakin-tabak",
    title: "Sakin Tabak",
    category: "collection",
    description:
      "Gündelik anlara eşlik eden, sıcak ve nötr tonlarda bir yüzey. Kusurlu mükemmelliğiyle masaya dinginlik katar.",
    desktopImage: "/images/products/sakin-tabak.jpg",
    mobileImage: "/images/products/sakin-tabak.jpg",
    alt: "Sakin Tabak ürünü",
    featured: false,
  },
];

export function getProductBySlug(slug: string) {
  return products.find((product) => product.slug === slug);
}
