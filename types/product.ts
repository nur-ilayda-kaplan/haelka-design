export type ProductCategoryKey = "featured" | "collection";

export type Product = {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: ProductCategoryKey;
  desktopImage: string;
  mobileImage: string;
  images: string[];
  alt: string;
};
