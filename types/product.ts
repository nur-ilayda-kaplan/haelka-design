export type ProductCategoryKey = "featured" | "collection";

export type Product = {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: ProductCategoryKey;
  desktopImage: string;
  mobileImage: string;
  alt: string;
  featured: boolean;
  price?: string;
};
