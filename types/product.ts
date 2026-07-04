export type Product = {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  desktopImage: string;
  mobileImage: string;
  alt: string;
  featured: boolean;
  price?: string;
};
