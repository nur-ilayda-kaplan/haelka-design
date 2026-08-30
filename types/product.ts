import type { ContentStatus } from "@/lib/contentStatus";

export type ProductCategoryKey = "featured" | "collection";

// Commerce fields (price, stock, variants) aren't modeled yet. When they
// land, add them here as additional optional fields (mirroring how
// titleEn/descriptionEn were added) plus matching nullable columns on
// `products` — the existing Product/AdminProduct split and the
// fallbackProducts-vs-Supabase fallback in lib/products.ts don't need to
// change shape to support that.
export type Product = {
  id: string;
  slug: string;
  title: string;
  description: string;
  // English translations. Optional because Supabase-sourced rows may
  // predate the title_en/description_en columns (see
  // supabase/migrations/002_product_i18n.sql) — renderers fall back to
  // the Turkish text when these are missing.
  titleEn?: string;
  descriptionEn?: string;
  category: ProductCategoryKey;
  desktopImage: string;
  mobileImage: string;
  images: string[];
  alt: string;
  altEn?: string;
};

// Extends the public Product shape with admin-only fields — used by the
// /admin product list and edit pages, never rendered on the public site.
export type AdminProduct = Product & {
  status: ContentStatus;
  scheduledAt: string | null;
};
