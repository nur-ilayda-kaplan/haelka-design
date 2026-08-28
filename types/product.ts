import type { ContentStatus } from "@/lib/contentStatus";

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

// Extends the public Product shape with admin-only fields — used by the
// /admin product list and edit pages, never rendered on the public site.
export type AdminProduct = Product & {
  status: ContentStatus;
  scheduledAt: string | null;
};
